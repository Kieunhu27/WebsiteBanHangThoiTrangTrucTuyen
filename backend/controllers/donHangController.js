const DonHang = require('../models/DonHang');
const SanPham = require('../models/SanPham');
const KhuyenMai = require('../models/KhuyenMai');
const KhachHang = require('../models/KhachHang');

// Helper tạo ID đơn hàng tự động
const generateDonHangId = async () => {
  const lastDonHang = await DonHang.findOne({}, { _id: 1 })
    .sort({ _id: -1 }).lean();
  if (!lastDonHang) return 'DH001';
  const lastNum = parseInt(lastDonHang._id.replace('DH', ''));
  return `DH${String(lastNum + 1).padStart(3, '0')}`;
};

// Lấy tất cả đơn hàng (Admin)
exports.getAllDonHang = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, trang_thai, search } = req.query;
    const query = {};
    if (trang_thai) query.trang_thai = trang_thai;
    if (search) query._id = { $regex: search, $options: 'i' };

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Dùng $lookup để join thông tin khách hàng
    const pipeline = [
      { $match: query },
      {
        $lookup: {
          from: 'khachhang',
          localField: 'khachhang_id',
          foreignField: '_id',
          as: 'khach_hang'
        }
      },
      { $unwind: { path: '$khach_hang', preserveNullAndEmptyArrays: true } },
      { $sort: { ngay_dat: -1 } },
      { $skip: skip },
      { $limit: limitNum }
    ];

    const [donhangs, total] = await Promise.all([
      DonHang.aggregate(pipeline),
      DonHang.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: donhangs,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
};

// Lấy đơn hàng theo ID
exports.getDonHangById = async (req, res, next) => {
  try {
    const result = await DonHang.aggregate([
      { $match: { _id: req.params.id } },
      {
        $lookup: {
          from: 'khachhang',
          localField: 'khachhang_id',
          foreignField: '_id',
          as: 'khach_hang'
        }
      },
      { $unwind: { path: '$khach_hang', preserveNullAndEmptyArrays: true } }
    ]);
    if (!result.length) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' });
    res.json({ success: true, data: result[0] });
  } catch (error) {
    next(error);
  }
};

// Tra cứu đơn hàng theo Mã đơn hoặc Số điện thoại (Public)
exports.lookupOrder = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query || !query.trim()) {
      return res.status(400).json({ success: false, message: 'Vui lòng cung cấp mã đơn hàng hoặc số điện thoại' });
    }
    const cleanQuery = query.trim();
    const donhangs = await DonHang.aggregate([
      {
        $match: {
          $or: [
            { _id: { $regex: cleanQuery, $options: 'i' } },
            { so_dien_thoai_nhan: cleanQuery }
          ]
        }
      },
      {
        $lookup: {
          from: 'khachhang',
          localField: 'khachhang_id',
          foreignField: '_id',
          as: 'khach_hang'
        }
      },
      { $unwind: { path: '$khach_hang', preserveNullAndEmptyArrays: true } },
      { $sort: { ngay_dat: -1 } },
      { $limit: 10 }
    ]);

    res.json({ success: true, data: donhangs });
  } catch (error) {
    next(error);
  }
};

// Lấy đơn hàng của khách hàng cụ thể
exports.getDonHangByKhachHang = async (req, res, next) => {
  try {
    const donhangs = await DonHang.find({ khachhang_id: req.params.khachhang_id })
      .sort({ ngay_dat: -1 })
      .lean();
    res.json({ success: true, data: donhangs });
  } catch (error) {
    next(error);
  }
};

// Tạo đơn hàng mới (không dùng transaction - tương thích MongoDB standalone)
exports.createDonHang = async (req, res, next) => {
  const stockDecremented = []; // Theo dõi để rollback thủ công nếu lỗi
  try {
    const {
      khachhang_id,
      ten_nguoi_nhan,
      so_dien_thoai_nhan,
      dia_chi_giao,
      gio_hang, // [{ sanpham_id, size, mau, so_luong }]
      ma_giam_gia
    } = req.body;

    // Validate input
    if (!ten_nguoi_nhan || !so_dien_thoai_nhan || !dia_chi_giao) {
      return res.status(400).json({ success: false, message: 'Vui lòng điền đầy đủ tên, số điện thoại và địa chỉ nhận hàng' });
    }

    const cleanName = ten_nguoi_nhan.trim();
    if (cleanName.length < 2) {
      return res.status(400).json({ success: false, message: 'Họ và tên người nhận phải có ít nhất 2 ký tự' });
    }

    const cleanPhone = so_dien_thoai_nhan.trim();
    const phoneRegex = /^(0[35789])[0-9]{8}$/;
    if (!phoneRegex.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: 'Số điện thoại nhận hàng không hợp lệ (Cần đúng 10 chữ số, bắt đầu bằng 03, 05, 07, 08 hoặc 09)'
      });
    }

    const cleanAddress = dia_chi_giao.trim();
    if (cleanAddress.length < 6) {
      return res.status(400).json({ success: false, message: 'Địa chỉ giao hàng quá ngắn, vui lòng nhập rõ số nhà, tên đường hoặc phường/xã' });
    }

    if (!gio_hang || !Array.isArray(gio_hang) || gio_hang.length === 0) {
      return res.status(400).json({ success: false, message: 'Giỏ hàng đang trống, không thể đặt hàng' });
    }

    // Validate & tính tổng tiền ở backend
    const chi_tiet = [];
    let tong_tien_goc = 0;

    for (const item of gio_hang) {
      if (!item.so_luong || typeof item.so_luong !== 'number' || item.so_luong <= 0 || !Number.isInteger(item.so_luong)) {
        return res.status(400).json({
          success: false,
          message: 'Số lượng mua của mỗi sản phẩm phải là số nguyên dương lớn hơn 0'
        });
      }

      const sp = await SanPham.findById(item.sanpham_id);
      if (!sp || sp.trang_thai !== 'Đang bán') {
        return res.status(400).json({
          success: false,
          message: `Sản phẩm "${sp ? sp.ten_sanpham : item.sanpham_id}" đã hết hàng hoặc ngừng kinh doanh`
        });
      }

      // Kiểm tra tổng tồn kho của sản phẩm
      const totalStock = (sp.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
      if (totalStock <= 0) {
        await SanPham.updateOne({ _id: sp._id }, { $set: { trang_thai: 'Hết hàng' } });
        return res.status(400).json({
          success: false,
          message: `Sản phẩm "${sp.ten_sanpham}" đã hết hàng trong kho, không thể đặt mua`
        });
      }

      // Tìm biến thể cụ thể
      const bienThe = (sp.bien_the || []).find(bt => bt.size === item.size && bt.mau === item.mau);
      if (!bienThe || bienThe.ton_kho <= 0) {
        return res.status(400).json({
          success: false,
          message: `Sản phẩm "${sp.ten_sanpham}" (Size: ${item.size} · Màu: ${item.mau}) đã hết hàng trong kho`
        });
      }
      if (bienThe.ton_kho < item.so_luong) {
        return res.status(400).json({
          success: false,
          message: `Sản phẩm "${sp.ten_sanpham}" (${item.size}/${item.mau}) chỉ còn ${bienThe.ton_kho} sản phẩm trong kho, không đủ số lượng ${item.so_luong} bạn đặt`
        });
      }

      const thanh_tien = sp.gia_ban * item.so_luong;
      chi_tiet.push({
        sanpham_id: sp._id,
        ten_sanpham: sp.ten_sanpham,
        size: item.size,
        mau: item.mau,
        so_luong: item.so_luong,
        don_gia: sp.gia_ban,
        thanh_tien
      });
      tong_tien_goc += thanh_tien;
    }

    // Kiểm tra mã giảm giá
    let so_tien_giam = 0;
    let km_applied = null;
    if (ma_giam_gia && ma_giam_gia.trim()) {
      const now = new Date();
      const km = await KhuyenMai.findOne({
        ma_giam_gia: ma_giam_gia.toUpperCase(),
        ngay_bat_dau: { $lte: now },
        ngay_ket_thuc: { $gte: now }
      });
      if (!km) {
        return res.status(400).json({ success: false, message: 'Mã giảm giá không hợp lệ hoặc đã hết hạn' });
      }
      if (km.don_hang_toi_thieu && tong_tien_goc < km.don_hang_toi_thieu) {
        return res.status(400).json({
          success: false,
          message: `Mã giảm giá ${km.ma_giam_gia} chỉ áp dụng cho đơn hàng từ ${km.don_hang_toi_thieu.toLocaleString('vi-VN')}₫ trở lên`
        });
      }
      so_tien_giam = Math.min(km.gia_tri_giam, tong_tien_goc);
      km_applied = km.ma_giam_gia;
    }

    const tong_tien = Math.max(0, tong_tien_goc - so_tien_giam);

    // Tạo ID đơn hàng
    const newId = await generateDonHangId();

    // Tạo đơn hàng
    const donhang = new DonHang({
      _id: newId,
      khachhang_id: khachhang_id || 'GUEST',
      ten_nguoi_nhan,
      so_dien_thoai_nhan,
      dia_chi_giao,
      chi_tiet,
      tong_tien,
      trang_thai: 'Chờ xác nhận',
      ma_giam_gia: km_applied,
      so_tien_giam
    });
    await donhang.save();

    // Trừ tồn kho và tự động cập nhật 'Hết hàng' nếu tổng tồn kho = 0
    for (const item of gio_hang) {
      if (item.size && item.mau) {
        await SanPham.updateOne(
          { _id: item.sanpham_id, 'bien_the.size': item.size, 'bien_the.mau': item.mau },
          { $inc: { 'bien_the.$.ton_kho': -item.so_luong } }
        );
      } else {
        await SanPham.updateOne(
          { _id: item.sanpham_id },
          { $inc: { 'bien_the.0.ton_kho': -item.so_luong } }
        );
      }
      stockDecremented.push(item);

      // Kiểm tra xem sản phẩm còn hàng không, nếu hết thì chuyển trạng thái 'Hết hàng'
      const updatedSp = await SanPham.findById(item.sanpham_id);
      if (updatedSp) {
        const remaining = (updatedSp.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
        if (remaining <= 0) {
          await SanPham.updateOne({ _id: item.sanpham_id }, { $set: { trang_thai: 'Hết hàng' } });
        }
      }
    }

    res.status(201).json({
      success: true,
      message: 'Đặt hàng thành công',
      data: {
        _id: donhang._id,
        tong_tien_goc,
        so_tien_giam,
        tong_tien,
        trang_thai: donhang.trang_thai
      }
    });
  } catch (error) {
    // Rollback thủ công: hoàn lại tồn kho đã trừ
    for (const item of stockDecremented) {
      if (item.size && item.mau) {
        await SanPham.updateOne(
          { _id: item.sanpham_id, 'bien_the.size': item.size, 'bien_the.mau': item.mau },
          { $inc: { 'bien_the.$.ton_kho': item.so_luong } }
        ).catch(() => {});
      } else {
        await SanPham.updateOne(
          { _id: item.sanpham_id },
          { $inc: { 'bien_the.0.ton_kho': item.so_luong } }
        ).catch(() => {});
      }
    }
    next(error);
  }
};

// Cập nhật trạng thái đơn hàng - Admin (không dùng transaction)
exports.updateTrangThaiDonHang = async (req, res, next) => {
  try {
    const { trang_thai } = req.body;
    const validStatuses = ['Chờ xác nhận', 'Đang giao', 'Đã giao', 'Đã hủy'];
    if (!validStatuses.includes(trang_thai)) {
      return res.status(400).json({ success: false, message: 'Trạng thái không hợp lệ' });
    }

    const donhang = await DonHang.findById(req.params.id);
    if (!donhang) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' });
    }

    const oldStatus = donhang.trang_thai;

    // Ràng buộc chuyển đổi trạng thái thực tế
    if (oldStatus === 'Đã hủy') {
      return res.status(400).json({ success: false, message: 'Đơn hàng đã bị hủy, không thể thay đổi trạng thái nữa' });
    }
    if (oldStatus === 'Đã giao' && trang_thai !== 'Đã giao') {
      return res.status(400).json({ success: false, message: 'Đơn hàng đã giao thành công cho khách, không thể chuyển đổi trạng thái' });
    }

    // Hoàn tồn kho khi hủy đơn hàng chưa giao
    if (trang_thai === 'Đã hủy' && oldStatus !== 'Đã hủy') {
      for (const item of donhang.chi_tiet) {
        if (item.size && item.mau) {
          await SanPham.updateOne(
            { _id: item.sanpham_id, 'bien_the.size': item.size, 'bien_the.mau': item.mau },
            { $inc: { 'bien_the.$.ton_kho': item.so_luong } }
          );
        } else {
          await SanPham.updateOne(
            { _id: item.sanpham_id },
            { $inc: { 'bien_the.0.ton_kho': item.so_luong } }
          );
        }
        await SanPham.updateOne(
          { _id: item.sanpham_id, trang_thai: 'Hết hàng' },
          { $set: { trang_thai: 'Đang bán' } }
        );
      }
    }

    donhang.trang_thai = trang_thai;
    await donhang.save();

    res.json({ success: true, message: 'Cập nhật trạng thái thành công', data: donhang });
  } catch (error) {
    next(error);
  }
};

// Khách hàng tự hủy đơn hàng (chỉ khi đang ở trạng thái 'Chờ xác nhận')
exports.cancelDonHangCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { ly_do } = req.body;

    const donhang = await DonHang.findById(id);
    if (!donhang) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' });
    }

    if (donhang.trang_thai === 'Đã hủy') {
      return res.status(400).json({ success: false, message: 'Đơn hàng này đã được hủy trước đó' });
    }

    if (donhang.trang_thai !== 'Chờ xác nhận') {
      return res.status(400).json({
        success: false,
        message: `Đơn hàng đang ở trạng thái "${donhang.trang_thai}", đang được đóng gói hoặc vận chuyển nên không thể hủy online. Vui lòng liên hệ Hotline 1900 6868 để được hỗ trợ!`
      });
    }

    // Hoàn trả số lượng tồn kho cho các biến thể
    for (const item of donhang.chi_tiet) {
      if (item.size && item.mau) {
        await SanPham.updateOne(
          { _id: item.sanpham_id, 'bien_the.size': item.size, 'bien_the.mau': item.mau },
          { $inc: { 'bien_the.$.ton_kho': item.so_luong } }
        );
      } else {
        await SanPham.updateOne(
          { _id: item.sanpham_id },
          { $inc: { 'bien_the.0.ton_kho': item.so_luong } }
        );
      }
      // Khôi phục lại trạng thái 'Đang bán' nếu đang là 'Hết hàng'
      await SanPham.updateOne(
        { _id: item.sanpham_id, trang_thai: 'Hết hàng' },
        { $set: { trang_thai: 'Đang bán' } }
      );
    }

    donhang.trang_thai = 'Đã hủy';
    if (ly_do) {
      donhang.ghi_chu_huy = ly_do.trim();
    }
    await donhang.save();

    res.json({
      success: true,
      message: 'Hủy đơn hàng thành công, số lượng sản phẩm đã được hoàn trả lại kho',
      data: donhang
    });
  } catch (error) {
    next(error);
  }
};
