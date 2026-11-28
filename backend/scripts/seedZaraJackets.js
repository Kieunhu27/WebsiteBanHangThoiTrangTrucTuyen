const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const zaraCardigans = [
  {
    _id: "SP101",
    ten_sanpham: "Áo khoác 100% len dệt kim màu trơn - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1899000,
    hinh_anh: "images/zara/SP101.jpg",
    bien_the: [
      { size: "S", mau: "Xanh navy", ton_kho: 25 },
      { size: "M", mau: "Xanh navy", ton_kho: 32 },
      { size: "L", mau: "Đen tuyền", ton_kho: 18 },
      { size: "Freesize", mau: "Xanh navy", ton_kho: 20 }
    ],
    mo_ta: "Áo khoác dệt kim 100% len cao cấp từ BST ZARA Woman Knitwear. Thiết kế cổ tròn, tay dài, cài hàng khuy phía trước tinh tế và thanh lịch, dễ dàng phối cùng sơ mi trắng hay chân váy.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP102",
    ten_sanpham: "Áo khoác dệt kim bề mặt chải - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1699000,
    hinh_anh: "images/zara/SP102.jpg",
    bien_the: [
      { size: "S", mau: "Vàng rêu phối đen", ton_kho: 22 },
      { size: "M", mau: "Vàng rêu phối đen", ton_kho: 30 },
      { size: "L", mau: "Vàng rêu phối đen", ton_kho: 15 },
      { size: "Freesize", mau: "Vàng rêu phối đen", ton_kho: 20 }
    ],
    mo_ta: "Áo khoác dệt kim chất liệu bề mặt chải xù mềm mại phong cách vintage retro từ ZARA. Họa tiết dệt đan màu sắc độc đáo, cổ tròn viền len ôm gọn dáng, cúc cài kim loại sang trọng.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP103",
    ten_sanpham: "Áo khoác dệt kim cổ nhún bèo - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1699000,
    hinh_anh: "images/zara/SP103.jpg",
    bien_the: [
      { size: "S", mau: "Đen tuyền", ton_kho: 26 },
      { size: "M", mau: "Đen tuyền", ton_kho: 35 },
      { size: "L", mau: "Đen tuyền", ton_kho: 16 },
      { size: "Freesize", mau: "Đen tuyền", ton_kho: 22 }
    ],
    mo_ta: "Áo khoác dệt kim màu đen sang trọng với điểm nhấn cổ áo may nhún bèo nữ tính đài các. Hàng khuy ngọc trai viền kim loại vàng gold tôn nét đài các tiểu thư châu Âu.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP104",
    ten_sanpham: "Áo khoác dệt kim peplum - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1399000,
    hinh_anh: "images/zara/SP104.jpg",
    bien_the: [
      { size: "S", mau: "Đen than", ton_kho: 24 },
      { size: "M", mau: "Đen than", ton_kho: 34 },
      { size: "L", mau: "Xanh rêu", ton_kho: 18 },
      { size: "Freesize", mau: "Đen than", ton_kho: 20 }
    ],
    mo_ta: "Áo cardigan dệt kim gân nổi phom dáng peplum xòe nhẹ tôn trọn vòng eo thon gọn. Thiết kế cổ tròn sâu, cúc cài mạ vàng nổi bật từ bộ sưu tập ZARA Woman.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP105",
    ten_sanpham: "Áo khoác dệt kim vặn thừng ráp bèo - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1299000,
    hinh_anh: "images/zara/SP105.jpg",
    bien_the: [
      { size: "S", mau: "Hồng pastel", ton_kho: 28 },
      { size: "M", mau: "Hồng pastel", ton_kho: 38 },
      { size: "L", mau: "Trắng sữa", ton_kho: 19 },
      { size: "Freesize", mau: "Hồng pastel", ton_kho: 25 }
    ],
    mo_ta: "Cardigan len màu hồng phấn dệt họa tiết vặn thừng kết hợp đường viền gấu áo lượn sóng ráp bèo điệu đà. Phom dáng lửng trẻ trung dễ mix cùng chân váy xòe hoặc quần jeans cạp cao.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP106",
    ten_sanpham: "Áo khoác dệt kim Soft - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1299000,
    hinh_anh: "images/zara/SP106.jpg",
    bien_the: [
      { size: "S", mau: "Nâu be", ton_kho: 30 },
      { size: "M", mau: "Nâu be", ton_kho: 42 },
      { size: "L", mau: "Xám tiêu", ton_kho: 20 },
      { size: "Freesize", mau: "Nâu be", ton_kho: 25 }
    ],
    mo_ta: "Áo khoác cardigan chất liệu len dệt sợi Soft siêu mềm mịn và nhẹ êm ái khi chạm vào làn da. Tông màu be sáng thanh lịch, dễ phối cùng áo cổ lọ bên trong và quần jean ống suông.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP107",
    ten_sanpham: "Áo khoác mũ trùm đầu 95% len - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 3199000,
    hinh_anh: "images/zara/SP107.jpg",
    bien_the: [
      { size: "S", mau: "Camel be", ton_kho: 18 },
      { size: "M", mau: "Camel be", ton_kho: 25 },
      { size: "L", mau: "Đen tuyền", ton_kho: 14 },
      { size: "Freesize", mau: "Camel be", ton_kho: 16 }
    ],
    mo_ta: "Áo khoác cardigan hoodie cao cấp với 95% thành phần sợi len lông cừu tự nhiên giữ nhiệt vượt trội. Khóa kéo kim loại hai chiều cao cấp, phom dáng thể thao phóng khoáng.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP108",
    ten_sanpham: "Áo khoác dệt kim cấu trúc sờn - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1899000,
    hinh_anh: "images/zara/SP108.jpg",
    bien_the: [
      { size: "S", mau: "Xanh đen denim", ton_kho: 20 },
      { size: "M", mau: "Xanh đen denim", ton_kho: 28 },
      { size: "L", mau: "Xám khói", ton_kho: 15 },
      { size: "Freesize", mau: "Xanh đen denim", ton_kho: 18 }
    ],
    mo_ta: "Thiết kế áo khoác len dệt kim xử lý bề mặt hiệu ứng cấu trúc sờn độc đáo mang đậm phong cách đường phố Châu Âu. Phom dáng đứng cứng cáp, phối túi tiện dụng.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP109",
    ten_sanpham: "Áo khoác khóa kéo 100% len - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1899000,
    hinh_anh: "images/zara/SP109.jpg",
    bien_the: [
      { size: "S", mau: "Nâu đất", ton_kho: 22 },
      { size: "M", mau: "Nâu đất", ton_kho: 30 },
      { size: "L", mau: "Xám tro", ton_kho: 16 },
      { size: "Freesize", mau: "Nâu đất", ton_kho: 20 }
    ],
    mo_ta: "Áo khoác len dệt kim 100% len nguyên chất với phom suông tối giản Minimalist, cổ bẻ thanh lịch và khóa kéo kim loại mạ bạc chạy dọc thân áo.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP110",
    ten_sanpham: "Áo khoác dệt kim phối vải kiểu - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1399000,
    hinh_anh: "images/zara/SP110.jpg",
    bien_the: [
      { size: "S", mau: "Đen tuyền", ton_kho: 25 },
      { size: "M", mau: "Đen tuyền", ton_kho: 32 },
      { size: "L", mau: "Trắng ngà", ton_kho: 16 },
      { size: "Freesize", mau: "Đen tuyền", ton_kho: 20 }
    ],
    mo_ta: "Cardigan dệt kim họa tiết hoa ren đục lỗ lãng mạn phong cách Parisienne. Đường viền bèo lượn sóng tinh tế quanh cổ và gấu áo, tạo điểm nhấn nhẹ nhàng cho set đồ.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP111",
    ten_sanpham: "Áo khoác dệt kim ôm khóa kéo - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1399000,
    hinh_anh: "images/zara/SP111.jpg",
    bien_the: [
      { size: "S", mau: "Đen huyền bí", ton_kho: 28 },
      { size: "M", mau: "Đen huyền bí", ton_kho: 36 },
      { size: "L", mau: "Đen huyền bí", ton_kho: 18 },
      { size: "Freesize", mau: "Đen huyền bí", ton_kho: 22 }
    ],
    mo_ta: "Áo khoác cardigan ôm sát cơ thể với các đường rã cúp ngực tôn dáng triệt để. Cổ đứng cao giữ ấm, chất len co giãn thoải mái cho mọi vận động.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP112",
    ten_sanpham: "Áo khoác dệt kim phối ren - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1299000,
    hinh_anh: "images/zara/SP112.jpg",
    bien_the: [
      { size: "S", mau: "Xám chì viền trắng", ton_kho: 24 },
      { size: "M", mau: "Xám chì viền trắng", ton_kho: 34 },
      { size: "L", mau: "Xám chì viền trắng", ton_kho: 17 },
      { size: "Freesize", mau: "Xám chì viền trắng", ton_kho: 20 }
    ],
    mo_ta: "Áo khoác len cardigan dệt kim mỏng nhẹ màu xám chì phối viền ren trắng tinh xảo ở cổ và tay áo. Phom áo ôm nhẹ vừa vặn, cài hàng khuy xà cừ cổ điển.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP113",
    ten_sanpham: "Áo khoác dệt kim đính hạt trang sức - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1899000,
    hinh_anh: "images/zara/SP113.jpg",
    bien_the: [
      { size: "S", mau: "Hồng baby", ton_kho: 20 },
      { size: "M", mau: "Hồng baby", ton_kho: 28 },
      { size: "L", mau: "Hồng baby", ton_kho: 14 },
      { size: "Freesize", mau: "Hồng baby", ton_kho: 18 }
    ],
    mo_ta: "Cardigan len dệt màu hồng pastel ngọt ngào, đường viền cổ áo đính pha lê và hạt trang sức lấp lánh sang trọng. Mẫu áo biểu tượng của sự nữ tính và kiêu kỳ.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP114",
    ten_sanpham: "Áo dệt kim vạt đắp chéo tay ngắn - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1299000,
    hinh_anh: "images/zara/SP114.jpg",
    bien_the: [
      { size: "S", mau: "Yến mạch sáng", ton_kho: 25 },
      { size: "M", mau: "Yến mạch sáng", ton_kho: 35 },
      { size: "L", mau: "Yến mạch sáng", ton_kho: 18 },
      { size: "Freesize", mau: "Yến mạch sáng", ton_kho: 22 }
    ],
    mo_ta: "Áo len dệt kim tay ngắn thiết kế cổ lọ phối vạt đắp chéo hiện đại. Chất len mềm mịn dệt mật độ cao, thích hợp diện trong tiết trời giao mùa hoặc layer cùng áo khoác ngoài.",
    trang_thai: "Đang bán"
  },
  {
    _id: "SP115",
    ten_sanpham: "Áo khoác len cài khuy cổ tròn - ZARA",
    danhmuc_id: "DM04",
    gia_ban: 1499000,
    hinh_anh: "images/zara/SP115.jpg",
    bien_the: [
      { size: "S", mau: "Nâu lạc đà Camel", ton_kho: 26 },
      { size: "M", mau: "Nâu lạc đà Camel", ton_kho: 36 },
      { size: "L", mau: "Nâu lạc đà Camel", ton_kho: 18 },
      { size: "Freesize", mau: "Nâu lạc đà Camel", ton_kho: 22 }
    ],
    mo_ta: "Áo cardigan dệt kim dáng cổ điển màu nâu camel thời thượng, cổ tròn bo viền gân chắc chắn, cúc áo màu ngọc trai sang nhã. Item chuẩn phong cách Parisian Chic.",
    trang_thai: "Đang bán"
  }
];

async function seedData() {
  const rootDir = path.join(__dirname, '../../');
  const spJsonPath = path.join(rootDir, 'database/sanpham_QuanLyBanQuanAo.json');
  const dmJsonPath = path.join(rootDir, 'database/danhmuc_QuanLyBanQuanAo.json');

  // 1. sanpham_QuanLyBanQuanAo.json
  const rawSp = fs.readFileSync(spJsonPath, 'utf-8').replace(/^\uFEFF/, '');
  let allSp = JSON.parse(rawSp);
  allSp = allSp.filter(p => !zaraCardigans.some(z => z._id === p._id));
  allSp = allSp.concat(zaraCardigans);
  fs.writeFileSync(spJsonPath, JSON.stringify(allSp, null, 2), 'utf-8');
  console.log(`✅ Đã cập nhật sanpham_QuanLyBanQuanAo.json: Tổng ${allSp.length} sản phẩm (đã thêm 15 áo khoác ZARA)`);

  // 2. danhmuc_QuanLyBanQuanAo.json
  const rawDm = fs.readFileSync(dmJsonPath, 'utf-8').replace(/^\uFEFF/, '');
  let allDm = JSON.parse(rawDm);
  const dm04 = allDm.find(d => d._id === 'DM04');
  if (dm04) {
    const dm04Count = allSp.filter(s => s.danhmuc_id === 'DM04').length;
    dm04.so_san_pham = dm04Count;
    fs.writeFileSync(dmJsonPath, JSON.stringify(allDm, null, 2), 'utf-8');
    console.log(`✅ Đã cập nhật danhmuc_QuanLyBanQuanAo.json: DM04 có ${dm04Count} sản phẩm`);
  }

  // 3. Cập nhật MongoDB
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/QuanLyBanQuanAo');
  console.log('✅ Đã kết nối MongoDB');

  const SanPham = require('../models/SanPham');
  const DanhMuc = require('../models/DanhMuc');

  for (const item of zaraCardigans) {
    await SanPham.findByIdAndUpdate(item._id, item, { upsert: true, new: true });
  }
  console.log(`✅ Đã nạp 15 áo khoác ZARA vào MongoDB collection 'sanpham'!`);

  const countDM04 = await SanPham.countDocuments({ danhmuc_id: 'DM04' });
  await DanhMuc.updateOne({ _id: 'DM04' }, { $set: { so_san_pham: countDM04 } });
  console.log(`✅ Đã cập nhật số sản phẩm của DM04 trong MongoDB: ${countDM04} sản phẩm`);

  process.exit(0);
}

seedData().catch(err => {
  console.error('❌ Lỗi:', err);
  process.exit(1);
});
