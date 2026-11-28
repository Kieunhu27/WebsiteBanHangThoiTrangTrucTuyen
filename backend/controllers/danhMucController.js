const DanhMuc = require('../models/DanhMuc');
const SanPham = require('../models/SanPham');

// Lấy tất cả danh mục
exports.getAllDanhMuc = async (req, res, next) => {
  try {
    const danhmucs = await DanhMuc.find({}).lean();

    // Đếm số sản phẩm theo từng danh mục bằng aggregation
    const countPipeline = await SanPham.aggregate([
      { $match: { trang_thai: 'Đang bán' } },
      { $group: { _id: '$danhmuc_id', count: { $sum: 1 } } }
    ]);
    const countMap = {};
    countPipeline.forEach(c => { countMap[c._id] = c.count; });

    const result = danhmucs.map(dm => ({
      ...dm,
      so_san_pham: countMap[dm._id] || 0
    }));

    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

// Lấy danh mục theo ID
exports.getDanhMucById = async (req, res, next) => {
  try {
    const dm = await DanhMuc.findById(req.params.id).lean();
    if (!dm) return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục' });
    res.json({ success: true, data: dm });
  } catch (error) {
    next(error);
  }
};

// Tạo danh mục mới (Admin)
exports.createDanhMuc = async (req, res, next) => {
  try {
    const { _id, ten_danh_muc, mo_ta } = req.body;
    if (!_id || !ten_danh_muc) {
      return res.status(400).json({ success: false, message: 'Thiếu mã hoặc tên danh mục' });
    }

    const existing = await DanhMuc.findById(_id);
    if (existing) {
      return res.status(400).json({ success: false, message: 'Mã danh mục đã tồn tại' });
    }

    const dm = new DanhMuc({ _id, ten_danh_muc, mo_ta });
    await dm.save();
    res.status(201).json({ success: true, message: 'Tạo danh mục thành công', data: dm });
  } catch (error) {
    next(error);
  }
};

// Cập nhật danh mục (Admin)
exports.updateDanhMuc = async (req, res, next) => {
  try {
    const { ten_danh_muc, mo_ta } = req.body;
    const dm = await DanhMuc.findByIdAndUpdate(
      req.params.id,
      { ten_danh_muc, mo_ta },
      { new: true, runValidators: true }
    );
    if (!dm) return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục' });
    res.json({ success: true, message: 'Cập nhật thành công', data: dm });
  } catch (error) {
    next(error);
  }
};

// Xóa danh mục (Admin) - kiểm tra không có sản phẩm
exports.deleteDanhMuc = async (req, res, next) => {
  try {
    const soSanPham = await SanPham.countDocuments({ danhmuc_id: req.params.id });
    if (soSanPham > 0) {
      return res.status(400).json({
        success: false,
        message: `Không thể xóa: danh mục đang có ${soSanPham} sản phẩm`
      });
    }

    const dm = await DanhMuc.findByIdAndDelete(req.params.id);
    if (!dm) return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục' });
    res.json({ success: true, message: 'Xóa danh mục thành công' });
  } catch (error) {
    next(error);
  }
};
