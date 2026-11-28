const DonHang = require('../models/DonHang');
const SanPham = require('../models/SanPham');
const KhachHang = require('../models/KhachHang');
const DanhGia = require('../models/DanhGia');

// Dashboard tổng quan - sử dụng Aggregation Pipeline
exports.getDashboard = async (req, res, next) => {
  try {
    const [
      tongSanPham,
      tongKhachHang,
      tongDonHang,
      doanhThuGiaoResult,
      donChoXuLy,
      sanPhamSapHetHang,
      thongKeTrangThai,
      doanhThuTheoThang,
      donHangGanDay,
      topSanPhamBanChay
    ] = await Promise.all([
      // Tổng sản phẩm đang bán
      SanPham.countDocuments({ trang_thai: 'Đang bán' }),

      // Tổng khách hàng
      KhachHang.countDocuments(),

      // Tổng đơn hàng
      DonHang.countDocuments(),

      // Doanh thu từ đơn đã giao
      DonHang.aggregate([
        { $match: { trang_thai: 'Đã giao' } },
        { $group: { _id: null, total: { $sum: '$tong_tien' } } }
      ]),

      // Đơn chờ xử lý
      DonHang.countDocuments({ trang_thai: 'Chờ xác nhận' }),

      // Sản phẩm sắp hết hàng (tồn kho biến thể bất kỳ <= 10)
      SanPham.aggregate([
        { $unwind: '$bien_the' },
        { $match: { 'bien_the.ton_kho': { $lte: 10 }, trang_thai: 'Đang bán' } },
        { $group: { _id: '$_id', ten_sanpham: { $first: '$ten_sanpham' }, min_ton_kho: { $min: '$bien_the.ton_kho' } } },
        { $sort: { min_ton_kho: 1 } },
        { $limit: 5 }
      ]),

      // Thống kê đơn hàng theo trạng thái
      DonHang.aggregate([
        { $group: { _id: '$trang_thai', count: { $sum: 1 }, tong: { $sum: '$tong_tien' } } },
        { $sort: { count: -1 } }
      ]),

      // Doanh thu theo tháng trong năm hiện tại (chỉ đơn đã giao)
      DonHang.aggregate([
        { $match: { trang_thai: 'Đã giao' } },
        {
          $group: {
            _id: {
              nam: { $year: { $toDate: '$ngay_dat' } },
              thang: { $month: { $toDate: '$ngay_dat' } }
            },
            doanh_thu: { $sum: '$tong_tien' },
            so_don: { $sum: 1 }
          }
        },
        { $sort: { '_id.nam': 1, '_id.thang': 1 } },
        { $limit: 24 }
      ]),

      // Đơn hàng gần đây nhất
      DonHang.aggregate([
        { $sort: { ngay_dat: -1 } },
        { $limit: 10 },
        {
          $lookup: {
            from: 'khachhang',
            localField: 'khachhang_id',
            foreignField: '_id',
            as: 'khach_hang'
          }
        },
        { $unwind: { path: '$khach_hang', preserveNullAndEmptyArrays: true } },
        {
          $project: {
            _id: 1,
            tong_tien: 1,
            trang_thai: 1,
            ngay_dat: 1,
            'khach_hang.ho_ten': 1,
            'khach_hang._id': 1
          }
        }
      ]),

      // Top sản phẩm bán chạy (tính từ đơn đã giao)
      DonHang.aggregate([
        { $match: { trang_thai: 'Đã giao' } },
        { $unwind: '$chi_tiet' },
        {
          $group: {
            _id: '$chi_tiet.sanpham_id',
            ten_sanpham: { $first: '$chi_tiet.ten_sanpham' },
            tong_so_luong: { $sum: '$chi_tiet.so_luong' },
            tong_doanh_thu: { $sum: '$chi_tiet.thanh_tien' }
          }
        },
        { $sort: { tong_so_luong: -1 } },
        { $limit: 5 }
      ])
    ]);

    res.json({
      success: true,
      data: {
        tong_quan: {
          tong_san_pham: tongSanPham,
          tong_khach_hang: tongKhachHang,
          tong_don_hang: tongDonHang,
          doanh_thu_da_giao: doanhThuGiaoResult[0]?.total || 0,
          don_cho_xu_ly: donChoXuLy
        },
        san_pham_sap_het_hang: sanPhamSapHetHang,
        thong_ke_trang_thai: thongKeTrangThai,
        doanh_thu_theo_thang: doanhThuTheoThang,
        don_hang_gan_day: donHangGanDay,
        top_san_pham_ban_chay: topSanPhamBanChay
      }
    });
  } catch (error) {
    next(error);
  }
};

// Thống kê doanh thu theo khoảng thời gian
exports.getDoanhThu = async (req, res, next) => {
  try {
    const { tu_ngay, den_ngay } = req.query;
    const matchQuery = { trang_thai: 'Đã giao' };
    if (tu_ngay || den_ngay) {
      matchQuery.ngay_dat = {};
      if (tu_ngay) matchQuery.ngay_dat.$gte = new Date(tu_ngay);
      if (den_ngay) matchQuery.ngay_dat.$lte = new Date(den_ngay);
    }

    const result = await DonHang.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: null,
          tong_doanh_thu: { $sum: '$tong_tien' },
          so_don_hang: { $sum: 1 },
          trung_binh_don: { $avg: '$tong_tien' }
        }
      }
    ]);

    res.json({ success: true, data: result[0] || { tong_doanh_thu: 0, so_don_hang: 0, trung_binh_don: 0 } });
  } catch (error) {
    next(error);
  }
};

// Thống kê số sản phẩm theo danh mục
exports.getSanPhamTheoDanhMuc = async (req, res, next) => {
  try {
    const result = await SanPham.aggregate([
      {
        $group: {
          _id: '$danhmuc_id',
          so_san_pham: { $sum: 1 },
          so_dang_ban: { $sum: { $cond: [{ $eq: ['$trang_thai', 'Đang bán'] }, 1, 0] } }
        }
      },
      {
        $lookup: {
          from: 'danhmuc',
          localField: '_id',
          foreignField: '_id',
          as: 'danh_muc'
        }
      },
      { $unwind: { path: '$danh_muc', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id: 1,
          ten_danh_muc: '$danh_muc.ten_danh_muc',
          so_san_pham: 1,
          so_dang_ban: 1
        }
      },
      { $sort: { so_san_pham: -1 } }
    ]);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

// Thống kê đánh giá
exports.getThongKeDanhGia = async (req, res, next) => {
  try {
    const result = await DanhGia.aggregate([
      {
        $group: {
          _id: '$so_sao',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    const total = result.reduce((sum, r) => sum + r.count, 0);
    const tongSao = result.reduce((sum, r) => sum + r._id * r.count, 0);
    res.json({
      success: true,
      data: {
        phan_bo_sao: result,
        tong_danh_gia: total,
        trung_binh_sao: total > 0 ? (tongSao / total).toFixed(1) : 0
      }
    });
  } catch (error) {
    next(error);
  }
};
