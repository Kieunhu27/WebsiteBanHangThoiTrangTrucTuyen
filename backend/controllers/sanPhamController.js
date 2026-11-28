const SanPham = require('../models/SanPham');
const DanhMuc = require('../models/DanhMuc');
const DanhGia = require('../models/DanhGia');

// Lấy danh sách sản phẩm với filter, search, sort, phân trang
exports.getAllSanPham = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      search = '',
      danhmuc_id,
      gia_min,
      gia_max,
      size,
      sort = 'default',
      trang_thai
    } = req.query;

    // Build query
    const query = {};

    // Lọc trạng thái (mặc định chỉ hiện "Đang bán" cho khách hàng)
    if (trang_thai) {
      query.trang_thai = trang_thai;
    }

    // Tìm kiếm theo tên
    if (search && search.trim()) {
      query.ten_sanpham = { $regex: search.trim(), $options: 'i' };
    }

    // Lọc theo danh mục
    if (danhmuc_id) {
      query.danhmuc_id = danhmuc_id;
    }

    // Lọc theo khoảng giá
    if (gia_min || gia_max) {
      query.gia_ban = {};
      if (gia_min) query.gia_ban.$gte = Number(gia_min);
      if (gia_max) query.gia_ban.$lte = Number(gia_max);
    }

    // Lọc theo size trong biến thể
    if (size) {
      query['bien_the.size'] = size;
    }

    // Sort options
    let sortOption = {};
    switch (sort) {
      case 'gia_tang': sortOption = { gia_ban: 1 }; break;
      case 'gia_giam': sortOption = { gia_ban: -1 }; break;
      case 'ten_az': sortOption = { ten_sanpham: 1 }; break;
      case 'ten_za': sortOption = { ten_sanpham: -1 }; break;
      default: sortOption = { _id: 1 };
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [sanphams, total] = await Promise.all([
      SanPham.find(query).sort(sortOption).skip(skip).limit(limitNum).lean(),
      SanPham.countDocuments(query)
    ]);

    // Đồng bộ trạng thái: nếu tất cả biến thể có tổng tồn kho <= 0 thì trạng thái là 'Hết hàng'
    sanphams.forEach(sp => {
      const totalStock = (sp.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
      if (totalStock <= 0) {
        sp.trang_thai = 'Hết hàng';
      }
    });

    res.json({
      success: true,
      data: sanphams,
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

// Lấy chi tiết sản phẩm kèm đánh giá và sản phẩm liên quan
exports.getSanPhamById = async (req, res, next) => {
  try {
    const sp = await SanPham.findById(req.params.id).lean();
    if (!sp) return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' });

    const totalStock = (sp.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
    if (totalStock <= 0) {
      sp.trang_thai = 'Hết hàng';
    }

    // Lấy đánh giá kèm thông tin khách hàng bằng $lookup
    const danhgias = await DanhGia.aggregate([
      { $match: { sanpham_id: req.params.id } },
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
          so_sao: 1,
          noi_dung: 1,
          ngay_danh_gia: 1,
          'khach_hang.ho_ten': 1,
          'khach_hang._id': 1
        }
      },
      { $sort: { ngay_danh_gia: -1 } },
      { $limit: 20 }
    ]);

    // Tính sao trung bình
    const tongSao = danhgias.reduce((sum, dg) => sum + dg.so_sao, 0);
    const trungBinhSao = danhgias.length > 0 ? (tongSao / danhgias.length).toFixed(1) : 0;

    // Sản phẩm liên quan (cùng danh mục, khác ID, max 4)
    const lienQuan = await SanPham.find({
      danhmuc_id: sp.danhmuc_id,
      _id: { $ne: sp._id },
      trang_thai: 'Đang bán'
    }).limit(4).lean();

    res.json({
      success: true,
      data: {
        ...sp,
        danh_gia: danhgias,
        trung_binh_sao: Number(trungBinhSao),
        so_danh_gia: danhgias.length,
        san_pham_lien_quan: lienQuan
      }
    });
  } catch (error) {
    next(error);
  }
};

// Tạo sản phẩm mới (Admin)
exports.createSanPham = async (req, res, next) => {
  try {
    const { _id, ten_sanpham, danhmuc_id, gia_ban, bien_the, mo_ta, trang_thai } = req.body;
    if (!_id || !ten_sanpham || !danhmuc_id || !gia_ban) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc (mã, tên, danh mục, giá bán)' });
    }

    if (Number(gia_ban) <= 0) {
      return res.status(400).json({ success: false, message: 'Giá bán sản phẩm phải lớn hơn 0' });
    }

    const existing = await SanPham.findById(_id);
    if (existing) return res.status(400).json({ success: false, message: 'Mã sản phẩm đã tồn tại trong hệ thống' });

    const dmExists = await DanhMuc.findById(danhmuc_id);
    if (!dmExists) return res.status(400).json({ success: false, message: 'Danh mục không tồn tại' });

    // Validate biến thể tồn kho
    let finalStatus = trang_thai || 'Đang bán';
    if (bien_the && Array.isArray(bien_the)) {
      for (const b of bien_the) {
        if (!b.size || !b.mau) {
          return res.status(400).json({ success: false, message: 'Mỗi biến thể phải có đầy đủ size và màu sắc' });
        }
        if (Number(b.ton_kho) < 0) {
          return res.status(400).json({ success: false, message: 'Số lượng tồn kho không được là số âm' });
        }
      }
      const totalStock = bien_the.reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
      if (totalStock <= 0) {
        finalStatus = 'Hết hàng';
      }
    }

    const sp = new SanPham({ _id, ten_sanpham, danhmuc_id, gia_ban: Number(gia_ban), bien_the, mo_ta, trang_thai: finalStatus });
    await sp.save();
    res.status(201).json({ success: true, message: 'Tạo sản phẩm thành công', data: sp });
  } catch (error) {
    next(error);
  }
};

// Cập nhật sản phẩm (Admin)
exports.updateSanPham = async (req, res, next) => {
  try {
    const { ten_sanpham, danhmuc_id, gia_ban, bien_the, mo_ta, trang_thai } = req.body;

    if (gia_ban !== undefined && Number(gia_ban) <= 0) {
      return res.status(400).json({ success: false, message: 'Giá bán sản phẩm phải lớn hơn 0' });
    }

    let finalStatus = trang_thai;
    if (bien_the && Array.isArray(bien_the)) {
      for (const b of bien_the) {
        if (!b.size || !b.mau) {
          return res.status(400).json({ success: false, message: 'Mỗi biến thể phải có đầy đủ size và màu sắc' });
        }
        if (Number(b.ton_kho) < 0) {
          return res.status(400).json({ success: false, message: 'Số lượng tồn kho không được là số âm' });
        }
      }
      const totalStock = bien_the.reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
      if (totalStock <= 0) {
        finalStatus = 'Hết hàng';
      } else if (finalStatus === 'Hết hàng') {
        finalStatus = 'Đang bán';
      }
    }

    const sp = await SanPham.findByIdAndUpdate(
      req.params.id,
      { ten_sanpham, danhmuc_id, gia_ban: Number(gia_ban), bien_the, mo_ta, trang_thai: finalStatus },
      { new: true, runValidators: true }
    );
    if (!sp) return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' });
    res.json({ success: true, message: 'Cập nhật thành công', data: sp });
  } catch (error) {
    next(error);
  }
};

// Xóa sản phẩm (Admin)
exports.deleteSanPham = async (req, res, next) => {
  try {
    const sp = await SanPham.findByIdAndUpdate(
      req.params.id,
      { trang_thai: 'Ngừng bán' },
      { new: true }
    );
    if (!sp) return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' });
    res.json({ success: true, message: 'Đã ngừng bán sản phẩm', data: sp });
  } catch (error) {
    next(error);
  }
};

// Lấy sản phẩm nổi bật (được đánh giá cao nhất và còn hàng)
exports.getSanPhamNoiBat = async (req, res, next) => {
  try {
    const result = await DanhGia.aggregate([
      { $group: { _id: '$sanpham_id', avgSao: { $avg: '$so_sao' }, count: { $sum: 1 } } },
      { $sort: { avgSao: -1, count: -1 } },
      { $limit: 12 },
      {
        $lookup: {
          from: 'sanpham',
          localField: '_id',
          foreignField: '_id',
          as: 'san_pham'
        }
      },
      { $unwind: '$san_pham' },
      { $match: { 'san_pham.trang_thai': 'Đang bán' } },
      {
        $project: {
          _id: '$san_pham._id',
          ten_sanpham: '$san_pham.ten_sanpham',
          gia_ban: '$san_pham.gia_ban',
          danhmuc_id: '$san_pham.danhmuc_id',
          bien_the: '$san_pham.bien_the',
          mo_ta: '$san_pham.mo_ta',
          trang_thai: '$san_pham.trang_thai',
          trung_binh_sao: '$avgSao',
          so_danh_gia: '$count'
        }
      }
    ]);

    // Ràng buộc thực tế: chỉ lấy sản phẩm có tổng tồn kho > 0
    const inStock = result.filter(sp => {
      const totalStock = (sp.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
      return totalStock > 0;
    }).slice(0, 8);

    res.json({ success: true, data: inStock });
  } catch (error) {
    next(error);
  }
};

// Lấy sản phẩm mới (theo mã SP số cao nhất và còn hàng)
exports.getSanPhamMoi = async (req, res, next) => {
  try {
    const sanphams = await SanPham.find({ trang_thai: 'Đang bán' })
      .sort({ _id: -1 })
      .limit(20)
      .lean();

    // Ràng buộc thực tế: chỉ lấy sản phẩm có tồn kho > 0
    const inStock = sanphams.filter(sp => {
      const totalStock = (sp.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
      return totalStock > 0;
    }).slice(0, 8);

    res.json({ success: true, data: inStock });
  } catch (error) {
    next(error);
  }
};
