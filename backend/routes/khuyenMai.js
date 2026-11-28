const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/khuyenMaiController');
const { authAdmin } = require('../middlewares/auth');

router.get('/check/:ma_giam_gia', ctrl.checkKhuyenMai);
router.get('/', ctrl.getAllKhuyenMai);
router.post('/', authAdmin, ctrl.createKhuyenMai);
router.put('/:id', authAdmin, ctrl.updateKhuyenMai);
router.delete('/:id', authAdmin, ctrl.deleteKhuyenMai);

module.exports = router;
