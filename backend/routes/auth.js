const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authController');
const { authAdmin, authCustomer } = require('../middlewares/auth');

// ==========================================
// 1. LUỒNG QUẢN TRỊ VIÊN (ADMIN)
// ==========================================
router.get('/login', (req, res) => {
  res.redirect('/auth.html');
});
router.post('/login', ctrl.login);
router.post('/admin/login', ctrl.login);
router.get('/verify', authAdmin, ctrl.verifyToken);
router.get('/admin/verify', authAdmin, ctrl.verifyToken);

// ==========================================
// 2. LUỒNG KHÁCH HÀNG (CUSTOMER)
// ==========================================
router.post('/customer/register', ctrl.customerRegister);
router.post('/customer/login', ctrl.customerLogin);
router.get('/customer/me', authCustomer, ctrl.customerGetMe);
router.put('/customer/profile', authCustomer, ctrl.customerUpdateProfile);

module.exports = router;
