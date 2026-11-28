const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/danhMucController');
const { authAdmin } = require('../middlewares/auth');

router.get('/', ctrl.getAllDanhMuc);
router.get('/:id', ctrl.getDanhMucById);
router.post('/', authAdmin, ctrl.createDanhMuc);
router.put('/:id', authAdmin, ctrl.updateDanhMuc);
router.delete('/:id', authAdmin, ctrl.deleteDanhMuc);

module.exports = router;
