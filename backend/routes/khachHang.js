const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/khachHangController');
const { authAdmin } = require('../middlewares/auth');

router.get('/search', ctrl.findByEmail);
router.get('/', authAdmin, ctrl.getAllKhachHang);
router.get('/:id', authAdmin, ctrl.getKhachHangById);
router.post('/', ctrl.createKhachHang);
router.put('/:id', authAdmin, ctrl.updateKhachHang);

module.exports = router;
