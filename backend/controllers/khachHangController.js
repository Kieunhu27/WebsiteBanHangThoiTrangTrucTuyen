const KhachHang = require('../models/KhachHang');
const DonHang = require('../models/DonHang');

// Lấy danh sách khách hàng (Admin)
exports.getAllKhachHang = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, hang_tv } = req.query;
    const query = {};
    if (search) {
      query.$or = [
        { ho_ten: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { so_dien_thoai: { $regex: search, $options: 'i' } }
      ];
    }
    if (hang_tv) query.hang_tv = hang_tv;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [khachhangs, total] = await Promise.all([
      KhachHang.find(query).select('-mat_khau').skip(skip).limit(limitNum).lean(),
      KhachHang.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: khachhangs,
      pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) }
    });
  } catch (error) {
    next(error);
  }
};

// Lấy chi tiết khách hàng kèm lịch sử đơn hàng (Admin)
exports.getKhachHangById = async (req, res, next) => {
  try {
    const kh = await KhachHang.findById(req.params.id).select('-mat_khau').lean();
    if (!kh) return res.status(404).json({ success: false, message: 'Không tìm thấy khách hàng' });

    const donhangs = await DonHang.find({ khachhang_id: req.params.id })
      .sort({ ngay_dat: -1 }).lean();

    res.json({ success: true, data: { ...kh, lich_su_don_hang: donhangs } });
  } catch (error) {
    next(error);
  }
};

// Tạo khách hàng mới (có thể dùng khi đặt hàng)
exports.createKhachHang = async (req, res, next) => {
  try {
    const { _id, ho_ten, email, so_dien_thoai, dia_chi, hang_tv } = req.body;
    if (!_id || !ho_ten || !email || !so_dien_thoai || !dia_chi) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc' });
    }

    const existing = await KhachHang.findOne({ $or: [{ _id }, { email }] });
    if (existing) return res.status(400).json({ success: false, message: 'Khách hàng đã tồn tại' });

    const kh = new KhachHang({ _id, ho_ten, email, so_dien_thoai, dia_chi, hang_tv });
    await kh.save();
    const result = kh.toObject();
    delete result.mat_khau;
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

// Cập nhật khách hàng (Admin)
exports.updateKhachHang = async (req, res, next) => {
  try {
    const { ho_ten, email, so_dien_thoai, dia_chi, hang_tv } = req.body;
    const kh = await KhachHang.findByIdAndUpdate(
      req.params.id,
      { ho_ten, email, so_dien_thoai, dia_chi, hang_tv },
      { new: true, runValidators: true }
    ).select('-mat_khau');
    if (!kh) return res.status(404).json({ success: false, message: 'Không tìm thấy khách hàng' });
    res.json({ success: true, message: 'Cập nhật thành công', data: kh });
  } catch (error) {
    next(error);
  }
};

// Tìm khách hàng theo email (dùng khi đặt hàng không cần đăng nhập)
exports.findByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'Thiếu email' });
    const kh = await KhachHang.findOne({ email: email.toLowerCase() }).select('-mat_khau').lean();
    if (!kh) return res.json({ success: true, data: null });
    res.json({ success: true, data: kh });
  } catch (error) {
    next(error);
  }
};
