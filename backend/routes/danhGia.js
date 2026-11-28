const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/danhGiaController');
const { authAdmin } = require('../middlewares/auth');

router.get('/sanpham/:sanpham_id', ctrl.getDanhGiaBySanPham);
router.post('/', ctrl.createDanhGia);
router.get('/', authAdmin, ctrl.getAllDanhGia);
router.delete('/:id', authAdmin, ctrl.deleteDanhGia);

module.exports = router;
