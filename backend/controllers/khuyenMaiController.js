const KhuyenMai = require('../models/KhuyenMai');

// Lấy tất cả khuyến mãi (Admin)
exports.getAllKhuyenMai = async (req, res, next) => {
  try {
    const now = new Date();
    const khuyenmais = await KhuyenMai.find({}).lean();
    const result = khuyenmais.map(km => ({
      ...km,
      trang_thai: now >= new Date(km.ngay_bat_dau) && now <= new Date(km.ngay_ket_thuc)
        ? 'Đang áp dụng' : now < new Date(km.ngay_bat_dau)
          ? 'Chưa bắt đầu' : 'Đã hết hạn'
    }));
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

// Kiểm tra mã giảm giá
exports.checkKhuyenMai = async (req, res, next) => {
  try {
    const { ma_giam_gia } = req.params;
    const now = new Date();
    const km = await KhuyenMai.findOne({
      ma_giam_gia: ma_giam_gia.toUpperCase(),
      ngay_bat_dau: { $lte: now },
      ngay_ket_thuc: { $gte: now }
    }).lean();

    if (!km) {
      return res.status(404).json({ success: false, message: 'Mã giảm giá không hợp lệ hoặc đã hết hạn' });
    }
    res.json({ success: true, data: { gia_tri_giam: km.gia_tri_giam, ma_giam_gia: km.ma_giam_gia } });
  } catch (error) {
    next(error);
  }
};

// Tạo khuyến mãi (Admin)
exports.createKhuyenMai = async (req, res, next) => {
  try {
    const { _id, ma_giam_gia, gia_tri_giam, ngay_bat_dau, ngay_ket_thuc } = req.body;
    if (!_id || !ma_giam_gia || !gia_tri_giam || !ngay_bat_dau || !ngay_ket_thuc) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc' });
    }
    if (new Date(ngay_ket_thuc) <= new Date(ngay_bat_dau)) {
      return res.status(400).json({ success: false, message: 'Ngày kết thúc phải sau ngày bắt đầu' });
    }

    const existing = await KhuyenMai.findOne({ ma_giam_gia: ma_giam_gia.toUpperCase() });
    if (existing) return res.status(400).json({ success: false, message: 'Mã giảm giá đã tồn tại' });

    const km = new KhuyenMai({ _id, ma_giam_gia, gia_tri_giam, ngay_bat_dau, ngay_ket_thuc });
    await km.save();
    res.status(201).json({ success: true, message: 'Tạo khuyến mãi thành công', data: km });
  } catch (error) {
    next(error);
  }
};

// Cập nhật khuyến mãi (Admin)
exports.updateKhuyenMai = async (req, res, next) => {
  try {
    const { ma_giam_gia, gia_tri_giam, ngay_bat_dau, ngay_ket_thuc } = req.body;
    const km = await KhuyenMai.findByIdAndUpdate(
      req.params.id,
      { ma_giam_gia, gia_tri_giam, ngay_bat_dau, ngay_ket_thuc },
      { new: true, runValidators: true }
    );
    if (!km) return res.status(404).json({ success: false, message: 'Không tìm thấy khuyến mãi' });
    res.json({ success: true, message: 'Cập nhật thành công', data: km });
  } catch (error) {
    next(error);
  }
};

// Xóa khuyến mãi (Admin)
exports.deleteKhuyenMai = async (req, res, next) => {
  try {
    const km = await KhuyenMai.findByIdAndDelete(req.params.id);
    if (!km) return res.status(404).json({ success: false, message: 'Không tìm thấy khuyến mãi' });
    res.json({ success: true, message: 'Xóa khuyến mãi thành công' });
  } catch (error) {
    next(error);
  }
};
