const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/donHangController');
const { authAdmin } = require('../middlewares/auth');

// Public routes
router.post('/', ctrl.createDonHang);
router.get('/tracking/lookup', ctrl.lookupOrder);
router.get('/khachhang/:khachhang_id', ctrl.getDonHangByKhachHang);
router.get('/:id', ctrl.getDonHangById);
router.patch('/:id/cancel', ctrl.cancelDonHangCustomer);

// Admin routes
router.get('/', authAdmin, ctrl.getAllDonHang);
router.patch('/:id/trangthai', authAdmin, ctrl.updateTrangThaiDonHang);

module.exports = router;
