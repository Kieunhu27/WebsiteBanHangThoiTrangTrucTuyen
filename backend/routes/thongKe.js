const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/thongKeController');
const { authAdmin } = require('../middlewares/auth');

router.get('/dashboard', authAdmin, ctrl.getDashboard);
router.get('/doanhthu', authAdmin, ctrl.getDoanhThu);
router.get('/sanpham-theo-danhmuc', authAdmin, ctrl.getSanPhamTheoDanhMuc);
router.get('/danhgia', authAdmin, ctrl.getThongKeDanhGia);

module.exports = router;
