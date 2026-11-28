const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const KhachHang = require('../models/KhachHang');
const DonHang = require('../models/DonHang');

// ==========================================
// 1. LUỒNG QUẢN TRỊ VIÊN (ADMIN AUTH)
// ==========================================

// Đăng nhập Admin
exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Thiếu tên đăng nhập hoặc mật khẩu' });
    }

    // Thử tìm admin trong DB
    let admin = await Admin.findOne({ username }).select('+password');

    // Nếu chưa có, kiểm tra với biến môi trường
    if (!admin) {
      if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
        const newAdmin = new Admin({
          username: process.env.ADMIN_USERNAME,
          password: process.env.ADMIN_PASSWORD,
          ho_ten: 'Quản trị viên'
        });
        await newAdmin.save();
        admin = await Admin.findOne({ username }).select('+password');
      } else {
        return res.status(401).json({ success: false, message: 'Tên đăng nhập hoặc mật khẩu không đúng' });
      }
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Tên đăng nhập hoặc mật khẩu không đúng' });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      success: true,
      message: 'Đăng nhập Admin thành công',
      token,
      data: { token, ho_ten: admin.ho_ten, username: admin.username, role: 'admin' }
    });
  } catch (error) {
    next(error);
  }
};

// Kiểm tra token Admin
exports.verifyToken = async (req, res) => {
  res.json({ success: true, data: req.admin });
};

// ==========================================
// 2. LUỒNG KHÁCH HÀNG (CUSTOMER AUTH)
// ==========================================

// Đăng ký tài khoản Khách hàng
exports.customerRegister = async (req, res, next) => {
  try {
    const { ho_ten, email, mat_khau, so_dien_thoai, dia_chi } = req.body;

    if (!ho_ten || !email || !mat_khau || !so_dien_thoai) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền đầy đủ: Họ tên, Email, Mật khẩu và Số điện thoại'
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanPhone = so_dien_thoai.trim();

    // Kiểm tra trùng lặp email
    const existEmail = await KhachHang.findOne({ email: cleanEmail });
    if (existEmail) {
      return res.status(400).json({ success: false, message: 'Email này đã được đăng ký tài khoản' });
    }

    // Kiểm tra trùng lặp số điện thoại
    const existPhone = await KhachHang.findOne({ so_dien_thoai: cleanPhone });
    if (existPhone) {
      return res.status(400).json({ success: false, message: 'Số điện thoại này đã được đăng ký tài khoản' });
    }

    // Tự sinh mã khách hàng tiếp theo (VD: KH021)
    const allCustomers = await KhachHang.find({}, '_id');
    let maxNum = 0;
    allCustomers.forEach(c => {
      if (c._id && c._id.startsWith('KH')) {
        const num = parseInt(c._id.replace('KH', ''), 10);
        if (!isNaN(num) && num > maxNum) maxNum = num;
      }
    });
    const nextId = `KH${String(maxNum + 1).padStart(3, '0')}`;

    // Hash mật khẩu
    const hashedPassword = await bcrypt.hash(mat_khau, 10);

    const newCustomer = new KhachHang({
      _id: nextId,
      ho_ten: ho_ten.trim(),
      email: cleanEmail,
      mat_khau: hashedPassword,
      so_dien_thoai: cleanPhone,
      dia_chi: dia_chi ? dia_chi.trim() : 'Chưa cập nhật',
      hang_tv: 'Thường',
      ngay_tao: new Date()
    });

    await newCustomer.save();

    // Tạo token cho khách hàng
    const token = jwt.sign(
      { id: newCustomer._id, email: newCustomer.email, role: 'customer' },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      success: true,
      message: 'Đăng ký tài khoản thành công',
      data: {
        token,
        customer: {
          _id: newCustomer._id,
          ho_ten: newCustomer.ho_ten,
          email: newCustomer.email,
          so_dien_thoai: newCustomer.so_dien_thoai,
          dia_chi: newCustomer.dia_chi,
          hang_tv: newCustomer.hang_tv
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Đăng nhập Khách hàng (bằng Email hoặc Số điện thoại)
exports.customerLogin = async (req, res, next) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập Email/Số điện thoại và Mật khẩu'
      });
    }

    const cleanInput = identifier.trim();

    // Tìm theo email hoặc số điện thoại
    const customer = await KhachHang.findOne({
      $or: [
        { email: cleanInput.toLowerCase() },
        { so_dien_thoai: cleanInput }
      ]
    }).select('+mat_khau');

    if (!customer) {
      return res.status(401).json({
        success: false,
        message: 'Không tìm thấy tài khoản với thông tin đã nhập'
      });
    }

    let isMatch = false;

    if (customer.mat_khau) {
      isMatch = await customer.comparePassword(password);
    } else {
      // Dành cho các khách hàng mẫu nạp từ file JSON seed chưa có mật khẩu
      // Cho phép đăng nhập bằng '123456' hoặc chính số điện thoại của họ
      if (password === '123456' || password === customer.so_dien_thoai) {
        isMatch = true;
        customer.mat_khau = await bcrypt.hash(password, 10);
        await customer.save();
      }
    }

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Mật khẩu không chính xác'
      });
    }

    const token = jwt.sign(
      { id: customer._id, email: customer.email, role: 'customer' },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      message: 'Đăng nhập thành công',
      data: {
        token,
        customer: {
          _id: customer._id,
          ho_ten: customer.ho_ten,
          email: customer.email,
          so_dien_thoai: customer.so_dien_thoai,
          dia_chi: customer.dia_chi,
          hang_tv: customer.hang_tv
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Lấy thông tin cá nhân khách hàng hiện tại (kèm lịch sử đơn hàng)
exports.customerGetMe = async (req, res, next) => {
  try {
    const customer = await KhachHang.findById(req.customer.id);
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy khách hàng' });
    }

    // Lấy danh sách đơn hàng của khách hàng này
    const orders = await DonHang.find({ khachhang_id: customer._id }).sort({ ngay_dat: -1 });

    res.json({
      success: true,
      data: {
        customer: {
          _id: customer._id,
          ho_ten: customer.ho_ten,
          email: customer.email,
          so_dien_thoai: customer.so_dien_thoai,
          dia_chi: customer.dia_chi,
          hang_tv: customer.hang_tv,
          ngay_tao: customer.ngay_tao
        },
        orders
      }
    });
  } catch (error) {
    next(error);
  }
};

// Cập nhật thông tin cá nhân khách hàng
exports.customerUpdateProfile = async (req, res, next) => {
  try {
    const { ho_ten, so_dien_thoai, dia_chi, mat_khau_moi } = req.body;
    const customer = await KhachHang.findById(req.customer.id);

    if (!customer) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy khách hàng' });
    }

    if (ho_ten) customer.ho_ten = ho_ten.trim();
    if (so_dien_thoai) customer.so_dien_thoai = so_dien_thoai.trim();
    if (dia_chi) customer.dia_chi = dia_chi.trim();

    if (mat_khau_moi && mat_khau_moi.length >= 6) {
      customer.mat_khau = await bcrypt.hash(mat_khau_moi, 10);
    }

    await customer.save();

    res.json({
      success: true,
      message: 'Cập nhật thông tin thành công',
      data: {
        _id: customer._id,
        ho_ten: customer.ho_ten,
        email: customer.email,
        so_dien_thoai: customer.so_dien_thoai,
        dia_chi: customer.dia_chi,
        hang_tv: customer.hang_tv
      }
    });
  } catch (error) {
    next(error);
  }
};
