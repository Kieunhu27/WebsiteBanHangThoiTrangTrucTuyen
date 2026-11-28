const DanhGia = require('../models/DanhGia');
const SanPham = require('../models/SanPham');

// Lấy đánh giá theo sản phẩm
exports.getDanhGiaBySanPham = async (req, res, next) => {
  try {
    const danhgias = await DanhGia.aggregate([
      { $match: { sanpham_id: req.params.sanpham_id } },
      {
        $lookup: {
          from: 'khachhang',
          localField: 'khachhang_id',
          foreignField: '_id',
          as: 'khach_hang'
        }
      },
      { $unwind: { path: '$khach_hang', preserveNullAndEmptyArrays: true } },
      { $sort: { ngay_danh_gia: -1 } }
    ]);
    res.json({ success: true, data: danhgias });
  } catch (error) {
    next(error);
  }
};

// Lấy tất cả đánh giá (Admin)
exports.getAllDanhGia = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, so_sao } = req.query;
    const query = {};
    if (so_sao) query.so_sao = Number(so_sao);

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const pipeline = [
      { $match: query },
      {
        $lookup: {
          from: 'sanpham',
          localField: 'sanpham_id',
          foreignField: '_id',
          as: 'san_pham'
        }
      },
      { $unwind: { path: '$san_pham', preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: 'khachhang',
          localField: 'khachhang_id',
          foreignField: '_id',
          as: 'khach_hang'
        }
      },
      { $unwind: { path: '$khach_hang', preserveNullAndEmptyArrays: true } },
      { $sort: { _id: -1 } },
      { $skip: skip },
      { $limit: limitNum }
    ];

    const [danhgias, total] = await Promise.all([
      DanhGia.aggregate(pipeline),
      DanhGia.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: danhgias,
      pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) }
    });
  } catch (error) {
    next(error);
  }
};

// Tạo đánh giá mới
exports.createDanhGia = async (req, res, next) => {
  try {
    const { sanpham_id, khachhang_id, so_sao, noi_dung } = req.body;
    if (!sanpham_id || !so_sao) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin mã sản phẩm hoặc số sao đánh giá' });
    }

    const starNum = Number(so_sao);
    if (!Number.isInteger(starNum) || starNum < 1 || starNum > 5) {
      return res.status(400).json({ success: false, message: 'Số sao đánh giá phải là số nguyên từ 1 đến 5 sao' });
    }

    if (noi_dung && noi_dung.trim().length > 1000) {
      return res.status(400).json({ success: false, message: 'Nội dung nhận xét không được vượt quá 1000 ký tự' });
    }

    const spExists = await SanPham.findById(sanpham_id);
    if (!spExists) return res.status(404).json({ success: false, message: 'Sản phẩm không tồn tại' });

    // Tạo ID tự động
    const lastDG = await DanhGia.findOne().sort({ _id: -1 }).lean();
    let newId = 'DG001';
    if (lastDG) {
      const lastNum = parseInt(lastDG._id.replace('DG', ''));
      newId = `DG${String(lastNum + 1).padStart(3, '0')}`;
    }

    const dg = new DanhGia({
      _id: newId,
      sanpham_id,
      khachhang_id: khachhang_id || 'GUEST',
      so_sao: starNum,
      noi_dung: (noi_dung || '').trim()
    });
    await dg.save();
    res.status(201).json({ success: true, message: 'Gửi đánh giá thành công', data: dg });
  } catch (error) {
    next(error);
  }
};

// Xóa đánh giá (Admin)
exports.deleteDanhGia = async (req, res, next) => {
  try {
    const dg = await DanhGia.findByIdAndDelete(req.params.id);
    if (!dg) return res.status(404).json({ success: false, message: 'Không tìm thấy đánh giá' });
    res.json({ success: true, message: 'Xóa đánh giá thành công' });
  } catch (error) {
    next(error);
  }
};
