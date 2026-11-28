const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/sanPhamController');
const { authAdmin } = require('../middlewares/auth');

router.get('/', ctrl.getAllSanPham);
router.get('/noibat', ctrl.getSanPhamNoiBat);
router.get('/moi', ctrl.getSanPhamMoi);
router.get('/:id', ctrl.getSanPhamById);
router.post('/', authAdmin, ctrl.createSanPham);
router.put('/:id', authAdmin, ctrl.updateSanPham);
router.delete('/:id', authAdmin, ctrl.deleteSanPham);

module.exports = router;
