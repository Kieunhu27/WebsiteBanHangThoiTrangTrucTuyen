// BO DU LIEU MAU - QuanLyBanQuanAo
// Chay trong mongosh hoac MongoDB Shell/Console tuong thich.
// KHONG dropDatabase, KHONG deleteMany, KHONG ghi de tai lieu da ton tai.
// Neu dung Navicat Query khong ho tro lenh 'use', chon database QuanLyBanQuanAo truoc.

const qlDb = db.getSiblingDB("QuanLyBanQuanAo");

// Collection danhmuc: 8 document
const data_danhmuc = [
  {
    "_id": "DM01",
    "ten_danh_muc": "Áo thun & Baby Tee",
    "mo_ta": "Áo thun ôm body, baby tee, polo nữ năng động THE C.I.U",
    "so_san_pham": 13
  },
  {
    "_id": "DM02",
    "ten_danh_muc": "Áo sơ mi & Áo kiểu",
    "mo_ta": "Áo babydoll, sơ mi cổ sen, áo kiểu tiểu thư xinh xắn",
    "so_san_pham": 25
  },
  {
    "_id": "DM03",
    "ten_danh_muc": "Quần jean & Denim",
    "mo_ta": "Quần jean ống rộng, baggy và ống suông hack dáng",
    "so_san_pham": 16
  },
  {
    "_id": "DM04",
    "ten_danh_muc": "Áo khoác & Cardigan",
    "mo_ta": "Cardigan len dệt, blazer may đo, áo khoác dạ nhẹ nhàng",
    "so_san_pham": 16
  },
  {
    "_id": "DM05",
    "ten_danh_muc": "Váy & Đầm tiểu thư",
    "mo_ta": "Đầm xòe công chúa, đầm hoa nhí, đầm dáng A dự tiệc",
    "so_san_pham": 14
  },
  {
    "_id": "DM06",
    "ten_danh_muc": "Chân váy & Quần short",
    "mo_ta": "Chân váy chữ A, chân váy xếp ly, quần short cạp cao",
    "so_san_pham": 20
  },
  {
    "_id": "DM07",
    "ten_danh_muc": "Set bộ & Yếm dạo phố",
    "mo_ta": "Set áo kèm chân váy/quần, đầm yếm trẻ trung năng động",
    "so_san_pham": 4
  },
  {
    "_id": "DM08",
    "ten_danh_muc": "Áo hai dây & Croptop",
    "mo_ta": "Áo croptop tôn eo, áo hai dây quyến rũ thời thượng",
    "so_san_pham": 7
  }
];
if (!qlDb.getCollectionNames().includes("danhmuc")) qlDb.createCollection("danhmuc");
qlDb.getCollection("danhmuc").bulkWrite(data_danhmuc.map(d => ({
  updateOne: { filter: { _id: d._id }, update: { $setOnInsert: d }, upsert: true }
})));

// Collection sanpham: 56 document
const data_sanpham = [
  {
    "_id": "SP001",
    "ten_sanpham": "Áo babydoll cổ sen Sajin Top tơ thêu hoa cổ trụ viền bèo - - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 255000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/LytrW3BvCS3iZ1G3d93wDvAVcoN5WHkIaWDimHrX.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 20
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 25
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP002",
    "ten_sanpham": "Áo thun kiểu nữ THE C.I.U, áo thun babyblue tay ngắn phối viền ren - Lenka Top",
    "danhmuc_id": "DM04",
    "gia_ban": 245000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/xU10TVUSoJNlbYwwEtbJkbK77yXXsPcFnPuGro9o.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 21
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 26
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP003",
    "ten_sanpham": "Áo polo nữ Lexi Polo Top tay ngắn cổ sen phối viền ren - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 305000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/KHpapkN35zNvqMUpl1lJx8AlYEoBZaQ3aGzJowq4.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 22
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 27
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP004",
    "ten_sanpham": "Áo polo nữ tay ngắn Mary Polo Tee cổ bo tròn phối màu layer - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/7OwcXwWERC32sDihQnHsCwaRW8p2ElwtGrXsxUWk.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 23
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 28
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP005",
    "ten_sanpham": "Áo thun cổ thuyền Nini Tee nhiều màu form ôm tôn dáng - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 235000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/xGA2jefr50PX6lXqReigwMyyLPy9cKXsckyhqi9V.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 24
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 29
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 19
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP006",
    "ten_sanpham": "Áo xô babydoll tay ngắn Fyn Top cổ vuông tay bồng layer viền ren - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 255000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/xK2dNKaLz7icKoHQ4yimyYQvJglJf7pXCGA078u6.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 25
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 30
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 20
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP007",
    "ten_sanpham": "Áo babydoll tay ngắn Jimmy Top cổ bèo phối ren form rộng - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 265000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/YIkfM7pCxKssjeiB5r4nc4Ruqm9icwsiNYbtP0ug.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 26
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 31
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 21
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP008",
    "ten_sanpham": "Áo thun dài tay ôm body Letty Long Sleeve Tee - C18 áo thun tay dài cổ vuông nhún ngực - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 325000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/97XjXdG6X48THPbwBMw64HKHj2CDOfrxMBwJkpRy.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 27
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 32
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 22
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP009",
    "ten_sanpham": "Đầm xòe hai dây Kayla Dress - C18 đầm tafta dáng dài phối nơ đi tiệc - THE C.I.U",
    "danhmuc_id": "DM08",
    "gia_ban": 675000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/Zh1cdja0h1oyDdbvzj4NY6n2Qkzu5eun2rtuomuB.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 28
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 33
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 23
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP010",
    "ten_sanpham": "Áo sơ mi cổ sen THE C.I.U, áo kiểu tay ngắn phối ren - Suna Top - C18",
    "danhmuc_id": "DM02",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/5C2O0stDbIAvBcfAfb3wLJtW9lgTdUj48E7V0jVB.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 29
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 34
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 24
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP011",
    "ten_sanpham": "Chân váy chữ A Wendy Skirt - C18 chân váy ngắn đính nơ cạp đai - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/0KiDOdPKxxOgU7wY61mK74zBSmp5otxoZXVPV3jD.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 30
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 35
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 25
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP012",
    "ten_sanpham": "Áo sơ mi linen Minzy Top - C18 áo kiểu tay dài cổ cao viền bèo - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 415000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/vNMZH5MtfKTv4pqW44MAaZ19Z6uj2hhdbhwQyZSv.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 31
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 36
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 26
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP013",
    "ten_sanpham": "Đầm dáng A Celina Dress - C18 đầm ngắn cổ vuông dáng xòe đính nơ ngực - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 475000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/sVZricsYyd1Op17dxXzHUw7IKdbztmVS2pkL41ZG.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 32
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 37
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP014",
    "ten_sanpham": "Chân váy lụa chữ A Pila Skirt - C18 chân váy ngắn cạp cao thắt nơ bản to - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/YFwxGHWhBV2gbnJjlYhMyVhrywOa7zAPbDJTHhBz.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 33
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 38
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP015",
    "ten_sanpham": "Áo thun tay dài Amy Long Sleeve Tee - C18 áo thun ôm body cổ thuyền phối dây buộc cổ - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 265000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/TgzbZixC5bq6nF0ioxAOgIJRnz3Yo9C6JZHHIlsk.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 34
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 39
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP016",
    "ten_sanpham": "Đầm xòe bí Ariel Dress - C18 đầm tay ngắn hạ eo dáng xòe bồng - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 595000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/r1lprnHp10bBkWIqU360C2ROoLZOzKDTIz0M2see.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 20
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 40
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP017",
    "ten_sanpham": "Đầm tafta hai dây Yoona Dress - C18 đầm xòe bí thắt nơ bản to - THE C.I.U",
    "danhmuc_id": "DM08",
    "gia_ban": 595000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/mljTqncm6wc0jHHiBugfu87RgczWboXBxeMmNfKl.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 21
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 41
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 19
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP018",
    "ten_sanpham": "Chân váy xòe chữ A Amber Skirt - C18 chân váy ngắn cạp cao màu trắng viền ren - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 295000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/cXwLUrSkJBHnvsyNWzM9s9mJfnjAbvpxmDS5Ggw9.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 22
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 42
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 20
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP019",
    "ten_sanpham": "Áo thun polo nữ Stacy Polo Tee - C18 áo polo tay ngắn nhún phồng phối ren vintage - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/FtvKPEWZCuC2SJQMZ6rsBLwfHVpUsMasSgpFIAw9.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 23
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 43
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 21
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP020",
    "ten_sanpham": "Chân váy chữ A Habi Skirt - C18 chân váy trơn ngắn cạp cao thanh lịch - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 325000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/6kNpj5dCZTuTaQ6xXif8CIcSBZHKLq4oII6ZzNbd.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 24
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 44
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 22
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP021",
    "ten_sanpham": "Áo trễ vai kate Lumia Top phối ren thắt nơ - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/PgcvAPgdRCb9MmAIiILQ20WobQIIHdVqeqmdn1hX.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 25
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 25
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 23
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP022",
    "ten_sanpham": "Quần tây ống rộng Jin Pants - JIN01 cạp cao vắt chéo xếp ly tôn dáng - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 475000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/7eFA3WnRiAfSCk174jUMSPIZnMvHcssnnHO04Hpj.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 26
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 26
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 24
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP023",
    "ten_sanpham": "Áo trễ vai caro  Fiona Top dáng peplum chiết eo - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 345000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/D8yhG7hTaT5ybbvVsAFmHf1jSmazNTObO8MT7SyM.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 27
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 27
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 25
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP024",
    "ten_sanpham": "Quần tây ống rộng cạp cao xếp ly dáng suông Maddy Pants - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 475000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/4d9yA2geJdYec9hSq7qSTqn5xKlkohtbLNy24jIn.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 28
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 28
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 26
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP025",
    "ten_sanpham": "Chân váy ngắn chữ A Ivy Skirt - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 405000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/lVkbp6jXPTTLFz9oHAJB9jSZXHsDjadNqYRcWY6e.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 29
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 29
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP026",
    "ten_sanpham": "Quần jean ống đứng Straight Jeans - 072602 cạp cao dáng suông hack dáng - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 535000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/uv08kPN52jSBUi8um5P8ANOK5FWjklxwTmj20VZU.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 30
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 30
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP027",
    "ten_sanpham": "Quần jean ống rộng Wide Leg Jeans - 072603 cạp cao màu xanh đen hack dáng - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 535000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/JQoTn2GWXGyYRMJyRC5DHYwTUn08JJwI4Aur60QX.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 31
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 31
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP028",
    "ten_sanpham": "Áo thun baby tee Bambi Tee tay ngắn ôm body tôn dáng - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 275000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/YU9Lj7LddmWFaAUVP3DJi7X5Zybzz9SXta5Cqz2Y.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 32
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 32
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP029",
    "ten_sanpham": "Áo thun dài tay raglan kẻ sọc Gavin Long Sleeve Tee - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 295000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/6oTK2wwXyRWcrI4Q3O71rKn7i8iV6oADCuVVuHao.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 33
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 33
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 19
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP030",
    "ten_sanpham": "Đầm xòe chấm bi nhí Kima Dress tay phồng cổ sen xếp tầng - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/VxYuIjw8LQ2Brd2STW7w7t3OW2pCa3EtUPsTnwmm.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 34
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 34
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 20
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP031",
    "ten_sanpham": "Đầm kate xòe Natalia Dress tay phồng cổ trụ chiết eo - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/UslpPcoyLDMckDfUoUPZb2sAcTeeyZx7HJLqyS6F.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 20
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 35
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 21
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP032",
    "ten_sanpham": "Áo thun baby tee Chita Tee ôm body in chữ Confident - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 305000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/1jibMzNVKHVGE6Ugng5aoXEs8rKfQo59AOr1jX9y.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 21
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 36
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 22
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP033",
    "ten_sanpham": "Đầm xòe chấm bi Eva Dress cổ sơ mi phối thắt lưng - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 435000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/ADdV1JK0Hfk2yd69AlEKIcarm4ovfiACGmKXmS95.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 22
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 37
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 23
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP034",
    "ten_sanpham": "Đầm babydoll Hani Dress form rộng cổ sen thắt nơ - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/HKF3VTOAhkBsOT1MygwfPSGx246MGVKpNrPPHRft.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 23
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 38
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 24
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP035",
    "ten_sanpham": "Đầm chữ A sát nách Barbie Dress cổ thuyền xếp tầng bèo - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 455000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/Z9KgnAm9hUQ6BMmP0mWJGWaOvru6UflszE75j0fD.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 24
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 39
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 25
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP036",
    "ten_sanpham": "Đầm trễ vai Sina Dress nhún ngực bo eo - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/GOdDfuQv1L6yGqcOwBw0J5HgNpFIljOULxg5GcFz.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 25
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 40
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 26
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP037",
    "ten_sanpham": "Áo kiểu chấm bi Laura Top tay ngắn phối bèo - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 375000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/8NbJDNEkwH3M7hpNoB83eLOcfWhPkMc0lArqK2E1.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 26
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 41
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP038",
    "ten_sanpham": "Quần ống suông nữ Fumi Pants xếp ly phối cúc - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/6CWGCB3ixtVWzPnZCfDgkJNwU4j5UBZ5wkzqrSG4.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 27
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 42
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP039",
    "ten_sanpham": "Quần ống suông nữ Cici Pants cạp cao dáng rộng - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 455000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/UW3RTamZICZNEqXNGdou7djw347mWSMViPwusTNz.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 28
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 43
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP040",
    "ten_sanpham": "Áo thun ôm body tay ngắn Suga Tee cổ tròn in chữ - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 295000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/Z3fqkvVQbQPIJfqfyYTb5xVspK2a9fpQ2m5o5uQf.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 29
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 44
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP041",
    "ten_sanpham": "Áo thun nữ cotton tay ngắn Dami Tee cổ tròn in chữ - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/iYmDbm192DJ27AByBus02xSGxO3h7D6OAMXbqPLs.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 30
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 25
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 19
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP042",
    "ten_sanpham": "Đầm midi dáng xòe Yura Dress váy dài hai dây (ko kèm áo trong) - THE C.I.U",
    "danhmuc_id": "DM08",
    "gia_ban": 455000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/sKPs9OUq4YCinCHKERRj1H5zX5Qvm94ssAGEAoTl.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 31
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 26
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 20
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP043",
    "ten_sanpham": "Đầm hai dây sọc caro Mavis Dress dáng dài chiết eo đính cúc - THE C.I.U",
    "danhmuc_id": "DM08",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/CIcmjT2MBCkxsG72VSBo4NQEdKkrWLUpOUUdtV4h.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 32
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 27
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 21
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP044",
    "ten_sanpham": "Áo gile nữ kaki Ella Top cổ V chiết eo dáng peplum - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/3z0pPkgWDQeRkUxpoDfNPRT8rWQ2X28VEelLtCSA.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 33
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 28
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 22
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP045",
    "ten_sanpham": "Quần jean ống rộng nữ lưng cao Wide Leg Jeans - 102504 dáng suông basic - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 485000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/boZqa2ha13XNXBLr4eih7xSpTMHP8E60UydWcYk3.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 34
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 29
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 23
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP046",
    "ten_sanpham": "Áo thun giấy tay dài Sherry Long Sleeve Tee - C17 cổ thuyền in chữ - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 295000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/Fx86JKpVWyWP4Cgffa3rnlqv3YITbCe0EER1L0II.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 20
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 30
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 24
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP047",
    "ten_sanpham": "Quần yếm jean dáng ngắn Hailey Overall Short - C17 - THE C.I.U",
    "danhmuc_id": "DM07",
    "gia_ban": 405000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/C7gjx081qaBIs6PnyozzwqOEMN5yTbosZNDyAaiz.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 21
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 31
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 25
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP048",
    "ten_sanpham": "Quần short jean cạp cao Candice Short - C17 ống rộng chỉ nổi - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/wJw1xkm0g6N2Wad2hPyybiVkSTON9YMDWRb6ipi6.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 22
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 32
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 26
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP049",
    "ten_sanpham": "Chân váy ngắn denim lụa chữ A Ruby Skirt - C17 - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/zxwN39wMVZ4wZkrhLoTFP3c9aMSf2YQdyFdbA21D.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 23
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 33
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP050",
    "ten_sanpham": "Áo kiểu denim lụa cổ V xếp ly Sophia Top - C17 - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/g8kqVAWGlETeIeXEjdqc3DjzqQWkiNaaYr2UJn9r.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 24
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 34
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP051",
    "ten_sanpham": "Đầm jean tay ngắn Sachi Dress - C17 cổ sơ mi xếp ly chân váy - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/UiDuaVZV3DL8ecGl6pNw71gfrtUAdmLxEIi77dOA.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 25
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 35
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP052",
    "ten_sanpham": "Áo sơ mi linen tay dài Elisa Shirt - C17 cổ bèo phối bèo - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 405000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/49YCv57f1VDKMwBooMEcjscv9XuiUHL3pUIqVEEa.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 26
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 36
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP053",
    "ten_sanpham": "Áo cổ yếm denim dáng peplum Caroline Top - C17 - THE C.I.U",
    "danhmuc_id": "DM07",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/EdEHY7XO5V04UEuD9DPN0Fssi0BtokdZLE8UleUu.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 27
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 37
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 19
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP054",
    "ten_sanpham": "Đầm hai dây denim đính nơ bản to Mariko Dress - C17 - THE C.I.U",
    "danhmuc_id": "DM08",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/z0PmugrENm539jj1Wmr5sSdCjZE61yKQTvF7ZE3F.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 28
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 38
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 20
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP055",
    "ten_sanpham": "Đầm caro xòe tay ngắn xếp ly Amora Dress - C17 - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/AT3VQ6Y70X5NPMQPHFTdA05oWLOFWPfoSbtr0rqA.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 29
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 39
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 21
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP056",
    "ten_sanpham": "Chân váy midi caro vạt xéo Renny Skirt - C17 - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 475000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/I4HCVbSDLrPRreXdLOnm9FrdFy8XyuUX43FPMBbx.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 30
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 40
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 22
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP057",
    "ten_sanpham": "Áo babytee cotton tay ngắn Miala Tee - C17 - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 255000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/OYDTYkFUti13hDWAqgxgUDbwCk8JjDiN3eHn6sCs.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 31
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 41
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 23
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP058",
    "ten_sanpham": "Áo kiểu jean cổ vuông Jia Top - C17 chiết eo xẻ vạt - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/LCL7me6LzOXKw4kYKCbpAmWRIP2uNRsgRGsWp0i0.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 32
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 42
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 24
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP059",
    "ten_sanpham": "Quần short kaki dáng lửng Solar Short cạp cao ống rộng - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/hKCCgZeBRZAoJQ3Gkks7MvcFTe6SzdJaFyo5hj1q.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 33
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 43
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 25
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP060",
    "ten_sanpham": "Áo kiểu tay ngắn Davika Top chiết eo phối cúc nổi - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/VfJCxzrKQTKruTWLcoiGGGrLnKls7S7R6elBmCtk.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 34
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 44
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 26
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP061",
    "ten_sanpham": "Áo babydoll tơ Taka Top cổ V phồng dáng bí - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/BGvsKeoNpZgJ6IUwxnnWxPzIY9eR8tIyZiiZW4tw.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 20
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 25
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP062",
    "ten_sanpham": "Áo sơ mi caro Kissy Top sát nách form babydoll xếp ly - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/pIduMPEdCWxiZYjndu8k79UEveMEq2VYfAlYCQiI.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 21
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 26
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP063",
    "ten_sanpham": "Áo ống denim Fancy Top áo gập viền dáng peplum - THE C.I.U",
    "danhmuc_id": "DM08",
    "gia_ban": 365000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/SetVFtK2fYWlCQZBg7CYuVcWuH9xpQLxQl8xjMC7.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 22
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 27
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP064",
    "ten_sanpham": "Áo trễ vai sọc caro Sam Top tay phồng nhún eo - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 375000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/B404Nakyj9MDBwSnSS76vTm7xP8cGfE18PK8rzm0.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 23
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 28
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP065",
    "ten_sanpham": "Chân váy midi sọc caro Somi Midi Skirt vạt xéo lệch tà - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 435000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/T24oCwK2gzYlcgpkGjEFxWr85F1weWEUVWAbDkId.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 24
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 29
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 19
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP066",
    "ten_sanpham": "Áo thun giấy tay dài layer 2 lớp Ruka Top - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/F6uq2RZkWSGVUwvEJlGkQPVRHyUFEgRQBvauigaX.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 25
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 30
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 20
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP067",
    "ten_sanpham": "Chân váy dài xòe vạt xéo Liam Midi Skirt - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/Bbvm7SUmnMRur1XefoaN1Jp1oVr6KAh3clWwaHoH.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 26
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 31
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 21
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP068",
    "ten_sanpham": "Đầm babydoll tay ngắn cổ sen phối caro Nancy Dress - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 435000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/SqGg9xbevkLOn6fah8VlnblFBwnHCrzO2FXF12BX.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 27
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 32
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 22
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP069",
    "ten_sanpham": "Đầm xòe cổ vuông Miso Dress - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/7Rpphcj32jXdycOmkMkru8PLX6pnH4niItTeNS1m.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 28
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 33
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 23
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP070",
    "ten_sanpham": "Đầm xòe lệch vai Nala Dress - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 535000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/E5Trcbs843vpmUakDFgoafLagjodLnF1C7XFRUhe.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 29
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 34
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 24
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP071",
    "ten_sanpham": "Quần jean ống loe Celine Pants - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 425000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/aDklzOG6MasIZX9xXz451Z6qyjQXOvlA8yyS1Y0O.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 30
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 35
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 25
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP072",
    "ten_sanpham": "Set lụa Leonor Top & Clay Pants - THE C.I.U",
    "danhmuc_id": "DM07",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/hGA9ZK1yuLSfSUUKF1wuzRfiWDiW7YL6YClkkRHo.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 31
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 36
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 26
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP073",
    "ten_sanpham": "Set Mika Top & Mika Short - THE C.I.U",
    "danhmuc_id": "DM07",
    "gia_ban": 375000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/j5Ujcr9cQrxFp0Hz2X7nhA6q4fP9bhng956A5ykD.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 32
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 37
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP074",
    "ten_sanpham": "Quần xòe giả váy Pera Short - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/SwAFGTXW7BBAN6g7C9wP5GydFtrvBFb7XibDh3yE.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 33
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 38
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP075",
    "ten_sanpham": "Áo kiểu cổ vuông Lucie Top - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/Zd7RPnyAP1ryFuitVhr3IHbQuoZcWyzurdLgpYEW.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 34
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 39
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP076",
    "ten_sanpham": "Quần short nữ Camila Short - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 365000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/lamvsCSKVpxEO3MegP7HOHSsAP0qSFjP44KW57GN.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 20
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 40
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP077",
    "ten_sanpham": "Áo kiểu caro Irina Top - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 375000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/RtoKKcT2ceCTPOk9tFtJ4gQcasAtmlTPN2xVpB0M.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 21
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 41
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 19
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP078",
    "ten_sanpham": "Quần dài ống rộng Destiny Pants - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 475000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/xytyko403G7ypPYkbcpRQITLt5GVSYuOnwGIzH1R.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 22
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 42
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 20
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP079",
    "ten_sanpham": "Áo kiểu lệch vai Kimmy Top - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/7LHPZWbPMjRVMZin1VDt4DiixxBrxxPFtitnLcJT.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 23
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 43
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 21
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP080",
    "ten_sanpham": "Quần denim ống cong Fallon Pants 2 - MN09 - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 475000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/bumA7KUtLP4vyrSTgYmF84u7wkxvYG0hoZzbQq3O.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 24
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 44
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 22
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP081",
    "ten_sanpham": "Quần short lưng cao Monas Short - MN13 - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 345000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/6F2oArhu5bsTHPsZJyiHl8ZNUL0ccHcHmtytk7jH.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 25
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 25
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 23
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP082",
    "ten_sanpham": "Áo kiểu tay phồng Gaga Top - MN13 - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/qIaoO3qX7ht7Lr4f1MgcdDvvPRfaB1EtKS7wqPKO.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 26
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 26
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 24
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP083",
    "ten_sanpham": "Chân váy chữ A Gaga Skirt - MN13 - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 365000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/WPYHAplnoOqrxtXtnYLvW8iiUG7rUFTc3aUGmwLc.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 27
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 27
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 25
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP084",
    "ten_sanpham": "Quần short kaki Aster Short - MN13 - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 365000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/3tkz6xyuhUmo5630bmXoJDduEi7A7C27o1X25zkk.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 28
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 28
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 26
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP085",
    "ten_sanpham": "Áo kiểu linen Monas Top - MN13 - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/8Q5abmLD6rmk8YvA8lij3XYnTVdqqLKmVzlS9aAP.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 29
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 29
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP086",
    "ten_sanpham": "Đầm ngắn họa tiết nút Miki Dress - MN13 - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 635000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/kpvPwn71Z0szpwjeovTON6ylHXmocUw3qT9iFlSX.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 30
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 30
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP087",
    "ten_sanpham": "Quần kaki ống rộng Gami Pants - MN13 - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 455000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/DkKNX7Re1LB6DRlryEF3fyS2SudYoFD8cWC1yXTn.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 31
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 31
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP088",
    "ten_sanpham": "Áo gile chấm bi Ivory Top - MN13 - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/ylaRmkd6o38coAuzzv1MK95x6vzo4jxEPRLLM5nk.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 32
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 32
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP089",
    "ten_sanpham": "Áo kiểu trễ vai tay ngắn Vegan Top - MN13 - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/9UPtpllGqY9iLReRdTJbCex6lqZEWR5QdIrd1jLz.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 33
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 33
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 19
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP090",
    "ten_sanpham": "Áo kiểu trễ vai một bên Olivia Top - MN13 - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 395000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/F9er5YIeEzJHCwpe3uwAn5ZHvguOEIsvaLfuuc49.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 34
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 34
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 20
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP091",
    "ten_sanpham": "Chân váy phối nơ Rei Skirt - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 335000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/2sAlZWn8ZdNDm8qG09IslKSTyTt6gOtFixFR0TFT.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 20
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 35
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 21
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 18
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP092",
    "ten_sanpham": "Quần denim dáng suông Karen Pants - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 595000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/KumqFE7einjy0eHsg7FsNJ5KqpVS2iqjKZD0OxFh.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Đen tuyền",
        "ton_kho": 21
      },
      {
        "size": "M",
        "mau": "Đen tuyền",
        "ton_kho": 36
      },
      {
        "size": "L",
        "mau": "Xanh baby",
        "ton_kho": 22
      },
      {
        "size": "Freesize",
        "mau": "Xanh baby",
        "ton_kho": 19
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP093",
    "ten_sanpham": "Áo tank top cổ cao Kami Tank Top - THE C.I.U",
    "danhmuc_id": "DM08",
    "gia_ban": 375000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/nBMq9ckaZvEH1V1MgGu86GPTkrncjjfJwblnkT1L.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Hồng pastel",
        "ton_kho": 22
      },
      {
        "size": "M",
        "mau": "Hồng pastel",
        "ton_kho": 37
      },
      {
        "size": "L",
        "mau": "Be nhạt",
        "ton_kho": 23
      },
      {
        "size": "Freesize",
        "mau": "Be nhạt",
        "ton_kho": 20
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP094",
    "ten_sanpham": "Áo kiểu ren hoa Zuma Top - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 225000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/Q28cRNm7091lWIe8ngIMkOuDuF0HzWhTkYKA3JM0.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng",
        "ton_kho": 23
      },
      {
        "size": "M",
        "mau": "Trắng",
        "ton_kho": 38
      },
      {
        "size": "L",
        "mau": "Đen nhám",
        "ton_kho": 24
      },
      {
        "size": "Freesize",
        "mau": "Đen nhám",
        "ton_kho": 21
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP095",
    "ten_sanpham": "Váy chữ A Yuri Dress - THE C.I.U",
    "danhmuc_id": "DM05",
    "gia_ban": 495000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/yv89vM5TKZcDJGiz5lvS9rUXS74fy3Ih9qXFwVcy.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh bơ",
        "ton_kho": 24
      },
      {
        "size": "M",
        "mau": "Xanh bơ",
        "ton_kho": 39
      },
      {
        "size": "L",
        "mau": "Trắng ngọc",
        "ton_kho": 25
      },
      {
        "size": "Freesize",
        "mau": "Trắng ngọc",
        "ton_kho": 22
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP096",
    "ten_sanpham": "Quần tây ống rộng Layla Pants - THE C.I.U",
    "danhmuc_id": "DM03",
    "gia_ban": 425000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/RyAYueGkHdoOz0ZPyPu6MNGmzHN1PJN7Rdzto8ia.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Nâu tây",
        "ton_kho": 25
      },
      {
        "size": "M",
        "mau": "Nâu tây",
        "ton_kho": 40
      },
      {
        "size": "L",
        "mau": "Be sáng",
        "ton_kho": 26
      },
      {
        "size": "Freesize",
        "mau": "Be sáng",
        "ton_kho": 23
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP097",
    "ten_sanpham": "Áo babytee Irene Tee - THE C.I.U",
    "danhmuc_id": "DM01",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/PboLk1AxfXQlDQ9G756EG5GAgoVh10c7EI3Mvgpd.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xám tiêu",
        "ton_kho": 26
      },
      {
        "size": "M",
        "mau": "Xám tiêu",
        "ton_kho": 41
      },
      {
        "size": "L",
        "mau": "Đen khói",
        "ton_kho": 15
      },
      {
        "size": "Freesize",
        "mau": "Đen khói",
        "ton_kho": 24
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP098",
    "ten_sanpham": "Quần short kaki Flyer Short - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/2oIiGq6CgPP6vqceZ3U32MxbPnwWcEy9CR0Bx8hs.png",
    "bien_the": [
      {
        "size": "S",
        "mau": "Xanh denim",
        "ton_kho": 27
      },
      {
        "size": "M",
        "mau": "Xanh denim",
        "ton_kho": 42
      },
      {
        "size": "L",
        "mau": "Xanh nhạt",
        "ton_kho": 16
      },
      {
        "size": "Freesize",
        "mau": "Xanh nhạt",
        "ton_kho": 25
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP099",
    "ten_sanpham": "Quần short tây Kara Short - THE C.I.U",
    "danhmuc_id": "DM06",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/2Jv4iUIHlS9HTuTuMnTOlZZgkjGDdcppIdoeMiPS.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Tím pastel",
        "ton_kho": 28
      },
      {
        "size": "M",
        "mau": "Tím pastel",
        "ton_kho": 43
      },
      {
        "size": "L",
        "mau": "Trắng sữa",
        "ton_kho": 17
      },
      {
        "size": "Freesize",
        "mau": "Trắng sữa",
        "ton_kho": 26
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  },
  {
    "_id": "SP100",
    "ten_sanpham": "Áo kiểu linen Meishi Top - THE C.I.U",
    "danhmuc_id": "DM02",
    "gia_ban": 355000,
    "hinh_anh": "https://minio.theciu.vn/theciu-beta/350/images/BXvus9Ahjk7f17DwHvNDvfmK18utdx2tsg8JRDPL.jpg",
    "bien_the": [
      {
        "size": "S",
        "mau": "Trắng kem",
        "ton_kho": 29
      },
      {
        "size": "M",
        "mau": "Trắng kem",
        "ton_kho": 44
      },
      {
        "size": "L",
        "mau": "Hồng pastel",
        "ton_kho": 18
      },
      {
        "size": "Freesize",
        "mau": "Hồng pastel",
        "ton_kho": 27
      }
    ],
    "mo_ta": "Thiết kế độc quyền từ THE C.I.U mang phong cách Mùa Hè trẻ trung, ngọt ngào và năng động. Chất liệu vải mềm mát, đường may tinh xảo tỉ mỉ từng chi tiết, dễ dàng phối đồ đi học, đi làm hay dạo phố xinh xắn.",
    "trang_thai": "Đang bán"
  }
];
if (!qlDb.getCollectionNames().includes("sanpham")) qlDb.createCollection("sanpham");
qlDb.getCollection("sanpham").bulkWrite(data_sanpham.map(d => ({
  updateOne: { filter: { _id: d._id }, update: { $setOnInsert: d }, upsert: true }
})));

// Collection khachhang: 20 document
const data_khachhang = [
  {
    "_id": "KH001",
    "ho_ten": "Nguyễn Minh Anh",
    "email": "kh001@example.com",
    "so_dien_thoai": "0900197531",
    "dia_chi": "16 Đường Số 2, TP. Hồ Chí Minh",
    "hang_tv": "Thường"
  },
  {
    "_id": "KH002",
    "ho_ten": "Trần Hoàng Nam",
    "email": "kh002@example.com",
    "so_dien_thoai": "0900395062",
    "dia_chi": "17 Đường Số 3, TP. Hồ Chí Minh",
    "hang_tv": "Bạc"
  },
  {
    "_id": "KH003",
    "ho_ten": "Lê Thảo Vy",
    "email": "kh003@example.com",
    "so_dien_thoai": "0900592593",
    "dia_chi": "18 Đường Số 4, TP. Hồ Chí Minh",
    "hang_tv": "Vàng"
  },
  {
    "_id": "KH004",
    "ho_ten": "Phạm Gia Huy",
    "email": "kh004@example.com",
    "so_dien_thoai": "0900790124",
    "dia_chi": "19 Đường Số 5, TP. Hồ Chí Minh",
    "hang_tv": "Kim cương"
  },
  {
    "_id": "KH005",
    "ho_ten": "Võ Khánh Linh",
    "email": "kh005@example.com",
    "so_dien_thoai": "0900987655",
    "dia_chi": "20 Đường Số 6, TP. Hồ Chí Minh",
    "hang_tv": "Vàng"
  },
  {
    "_id": "KH006",
    "ho_ten": "Đặng Quốc Bảo",
    "email": "kh006@example.com",
    "so_dien_thoai": "0901185186",
    "dia_chi": "21 Đường Số 7, TP. Hồ Chí Minh",
    "hang_tv": "Thường"
  },
  {
    "_id": "KH007",
    "ho_ten": "Bùi Ngọc Hân",
    "email": "kh007@example.com",
    "so_dien_thoai": "0901382717",
    "dia_chi": "22 Đường Số 8, TP. Hồ Chí Minh",
    "hang_tv": "Bạc"
  },
  {
    "_id": "KH008",
    "ho_ten": "Huỳnh Tuấn Kiệt",
    "email": "kh008@example.com",
    "so_dien_thoai": "0901580248",
    "dia_chi": "23 Đường Số 9, TP. Hồ Chí Minh",
    "hang_tv": "Vàng"
  },
  {
    "_id": "KH009",
    "ho_ten": "Phan Trúc Mai",
    "email": "kh009@example.com",
    "so_dien_thoai": "0901777779",
    "dia_chi": "24 Đường Số 10, TP. Hồ Chí Minh",
    "hang_tv": "Kim cương"
  },
  {
    "_id": "KH010",
    "ho_ten": "Đỗ Nhật Minh",
    "email": "kh010@example.com",
    "so_dien_thoai": "0901975310",
    "dia_chi": "25 Đường Số 11, TP. Hồ Chí Minh",
    "hang_tv": "Thường"
  },
  {
    "_id": "KH011",
    "ho_ten": "Ngô Mỹ Linh",
    "email": "kh011@example.com",
    "so_dien_thoai": "0902172841",
    "dia_chi": "26 Đường Số 12, TP. Hồ Chí Minh",
    "hang_tv": "Thường"
  },
  {
    "_id": "KH012",
    "ho_ten": "Lý Bảo Trân",
    "email": "kh012@example.com",
    "so_dien_thoai": "0902370372",
    "dia_chi": "27 Đường Số 1, TP. Hồ Chí Minh",
    "hang_tv": "Bạc"
  },
  {
    "_id": "KH013",
    "ho_ten": "Mai Đức Thành",
    "email": "kh013@example.com",
    "so_dien_thoai": "0902567903",
    "dia_chi": "28 Đường Số 2, TP. Hồ Chí Minh",
    "hang_tv": "Vàng"
  },
  {
    "_id": "KH014",
    "ho_ten": "Đinh Ngọc Phương",
    "email": "kh014@example.com",
    "so_dien_thoai": "0902765434",
    "dia_chi": "29 Đường Số 3, TP. Hồ Chí Minh",
    "hang_tv": "Kim cương"
  },
  {
    "_id": "KH015",
    "ho_ten": "Trương Hải Đăng",
    "email": "kh015@example.com",
    "so_dien_thoai": "0902962965",
    "dia_chi": "30 Đường Số 4, TP. Hồ Chí Minh",
    "hang_tv": "Vàng"
  },
  {
    "_id": "KH016",
    "ho_ten": "Hồ Thanh Trúc",
    "email": "kh016@example.com",
    "so_dien_thoai": "0903160496",
    "dia_chi": "31 Đường Số 5, TP. Hồ Chí Minh",
    "hang_tv": "Thường"
  },
  {
    "_id": "KH017",
    "ho_ten": "Tạ Gia Hân",
    "email": "kh017@example.com",
    "so_dien_thoai": "0903358027",
    "dia_chi": "32 Đường Số 6, TP. Hồ Chí Minh",
    "hang_tv": "Bạc"
  },
  {
    "_id": "KH018",
    "ho_ten": "Vũ Đức Anh",
    "email": "kh018@example.com",
    "so_dien_thoai": "0903555558",
    "dia_chi": "33 Đường Số 7, TP. Hồ Chí Minh",
    "hang_tv": "Vàng"
  },
  {
    "_id": "KH019",
    "ho_ten": "Nguyễn Bảo Ngọc",
    "email": "kh019@example.com",
    "so_dien_thoai": "0903753089",
    "dia_chi": "34 Đường Số 8, TP. Hồ Chí Minh",
    "hang_tv": "Kim cương"
  },
  {
    "_id": "KH020",
    "ho_ten": "Trần Minh Khang",
    "email": "kh020@example.com",
    "so_dien_thoai": "0903950620",
    "dia_chi": "35 Đường Số 9, TP. Hồ Chí Minh",
    "hang_tv": "Thường"
  }
];
if (!qlDb.getCollectionNames().includes("khachhang")) qlDb.createCollection("khachhang");
qlDb.getCollection("khachhang").bulkWrite(data_khachhang.map(d => ({
  updateOne: { filter: { _id: d._id }, update: { $setOnInsert: d }, upsert: true }
})));

// Collection donhang: 50 document
const data_donhang = [
    {
        "_id":  "DH001",
        "khachhang_id":  "KH008",
        "ngay_dat":  "2026-01-07T01:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP014",
                             "ten_sanpham":  "Áo sơ mi nữ công sở",
                             "so_luong":  2,
                             "don_gia":  369000,
                             "thanh_tien":  738000
                         }
                     ],
        "tong_tien":  738000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH002",
        "khachhang_id":  "KH015",
        "ngay_dat":  "2026-01-13T02:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP005",
                             "ten_sanpham":  "Áo sơ mi nam trắng dài tay",
                             "so_luong":  1,
                             "don_gia":  389000,
                             "thanh_tien":  389000
                         }
                     ],
        "tong_tien":  389000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH003",
        "khachhang_id":  "KH002",
        "ngay_dat":  "2026-01-19T03:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP012",
                             "ten_sanpham":  "Áo kiểu nữ tay phồng",
                             "so_luong":  3,
                             "don_gia":  319000,
                             "thanh_tien":  957000
                         },
                         {
                             "sanpham_id":  "SP002",
                             "ten_sanpham":  "Áo thun nam oversize",
                             "so_luong":  1,
                             "don_gia":  249000,
                             "thanh_tien":  249000
                         },
                         {
                             "sanpham_id":  "SP028",
                             "ten_sanpham":  "Áo chạy bộ phản quang",
                             "so_luong":  1,
                             "don_gia":  299000,
                             "thanh_tien":  299000
                         }
                     ],
        "tong_tien":  1505000,
        "trang_thai":  "Chờ xác nhận"
    },
    {
        "_id":  "DH004",
        "khachhang_id":  "KH009",
        "ngay_dat":  "2026-01-25T04:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP001",
                             "ten_sanpham":  "Áo thun nam basic cotton",
                             "so_luong":  3,
                             "don_gia":  189000,
                             "thanh_tien":  567000
                         },
                         {
                             "sanpham_id":  "SP010",
                             "ten_sanpham":  "Quần jean nam ống suông",
                             "so_luong":  3,
                             "don_gia":  529000,
                             "thanh_tien":  1587000
                         }
                     ],
        "tong_tien":  2154000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH005",
        "khachhang_id":  "KH016",
        "ngay_dat":  "2026-01-31T05:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP001",
                             "ten_sanpham":  "Áo thun nam basic cotton",
                             "so_luong":  2,
                             "don_gia":  189000,
                             "thanh_tien":  378000
                         }
                     ],
        "tong_tien":  378000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH006",
        "khachhang_id":  "KH003",
        "ngay_dat":  "2026-02-06T06:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP012",
                             "ten_sanpham":  "Áo kiểu nữ tay phồng",
                             "so_luong":  3,
                             "don_gia":  319000,
                             "thanh_tien":  957000
                         }
                     ],
        "tong_tien":  957000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH007",
        "khachhang_id":  "KH010",
        "ngay_dat":  "2026-02-12T07:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP024",
                             "ten_sanpham":  "Áo khoác chống nắng",
                             "so_luong":  1,
                             "don_gia":  359000,
                             "thanh_tien":  359000
                         },
                         {
                             "sanpham_id":  "SP004",
                             "ten_sanpham":  "Áo thun nam in hình",
                             "so_luong":  2,
                             "don_gia":  219000,
                             "thanh_tien":  438000
                         },
                         {
                             "sanpham_id":  "SP026",
                             "ten_sanpham":  "Quần jogger thể thao",
                             "so_luong":  1,
                             "don_gia":  389000,
                             "thanh_tien":  389000
                         },
                         {
                             "sanpham_id":  "SP012",
                             "ten_sanpham":  "Áo kiểu nữ tay phồng",
                             "so_luong":  1,
                             "don_gia":  319000,
                             "thanh_tien":  319000
                         }
                     ],
        "tong_tien":  1505000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH008",
        "khachhang_id":  "KH017",
        "ngay_dat":  "2026-02-18T08:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP023",
                             "ten_sanpham":  "Áo khoác bomber",
                             "so_luong":  3,
                             "don_gia":  699000,
                             "thanh_tien":  2097000
                         },
                         {
                             "sanpham_id":  "SP001",
                             "ten_sanpham":  "Áo thun nam basic cotton",
                             "so_luong":  1,
                             "don_gia":  189000,
                             "thanh_tien":  189000
                         },
                         {
                             "sanpham_id":  "SP007",
                             "ten_sanpham":  "Áo sơ mi nam Oxford",
                             "so_luong":  1,
                             "don_gia":  459000,
                             "thanh_tien":  459000
                         },
                         {
                             "sanpham_id":  "SP027",
                             "ten_sanpham":  "Bộ thể thao nữ",
                             "so_luong":  3,
                             "don_gia":  549000,
                             "thanh_tien":  1647000
                         }
                     ],
        "tong_tien":  4392000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH009",
        "khachhang_id":  "KH004",
        "ngay_dat":  "2026-02-24T09:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP023",
                             "ten_sanpham":  "Áo khoác bomber",
                             "so_luong":  2,
                             "don_gia":  699000,
                             "thanh_tien":  1398000
                         },
                         {
                             "sanpham_id":  "SP008",
                             "ten_sanpham":  "Áo sơ mi nam linen",
                             "so_luong":  2,
                             "don_gia":  499000,
                             "thanh_tien":  998000
                         },
                         {
                             "sanpham_id":  "SP027",
                             "ten_sanpham":  "Bộ thể thao nữ",
                             "so_luong":  1,
                             "don_gia":  549000,
                             "thanh_tien":  549000
                         }
                     ],
        "tong_tien":  2945000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH010",
        "khachhang_id":  "KH011",
        "ngay_dat":  "2026-03-02T10:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP005",
                             "ten_sanpham":  "Áo sơ mi nam trắng dài tay",
                             "so_luong":  3,
                             "don_gia":  389000,
                             "thanh_tien":  1167000
                         },
                         {
                             "sanpham_id":  "SP004",
                             "ten_sanpham":  "Áo thun nam in hình",
                             "so_luong":  3,
                             "don_gia":  219000,
                             "thanh_tien":  657000
                         }
                     ],
        "tong_tien":  1824000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH011",
        "khachhang_id":  "KH018",
        "ngay_dat":  "2026-03-08T11:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP008",
                             "ten_sanpham":  "Áo sơ mi nam linen",
                             "so_luong":  3,
                             "don_gia":  499000,
                             "thanh_tien":  1497000
                         },
                         {
                             "sanpham_id":  "SP004",
                             "ten_sanpham":  "Áo thun nam in hình",
                             "so_luong":  1,
                             "don_gia":  219000,
                             "thanh_tien":  219000
                         }
                     ],
        "tong_tien":  1716000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH012",
        "khachhang_id":  "KH005",
        "ngay_dat":  "2026-03-14T00:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP018",
                             "ten_sanpham":  "Đầm dự tiệc thanh lịch",
                             "so_luong":  3,
                             "don_gia":  799000,
                             "thanh_tien":  2397000
                         },
                         {
                             "sanpham_id":  "SP028",
                             "ten_sanpham":  "Áo chạy bộ phản quang",
                             "so_luong":  1,
                             "don_gia":  299000,
                             "thanh_tien":  299000
                         },
                         {
                             "sanpham_id":  "SP009",
                             "ten_sanpham":  "Quần jean nam slim fit",
                             "so_luong":  3,
                             "don_gia":  479000,
                             "thanh_tien":  1437000
                         }
                     ],
        "tong_tien":  4133000,
        "trang_thai":  "Đã hủy"
    },
    {
        "_id":  "DH013",
        "khachhang_id":  "KH012",
        "ngay_dat":  "2026-03-20T01:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP005",
                             "ten_sanpham":  "Áo sơ mi nam trắng dài tay",
                             "so_luong":  1,
                             "don_gia":  389000,
                             "thanh_tien":  389000
                         },
                         {
                             "sanpham_id":  "SP001",
                             "ten_sanpham":  "Áo thun nam basic cotton",
                             "so_luong":  2,
                             "don_gia":  189000,
                             "thanh_tien":  378000
                         }
                     ],
        "tong_tien":  767000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH014",
        "khachhang_id":  "KH019",
        "ngay_dat":  "2026-03-26T02:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP016",
                             "ten_sanpham":  "Đầm hoa nhí dáng midi",
                             "so_luong":  3,
                             "don_gia":  489000,
                             "thanh_tien":  1467000
                         },
                         {
                             "sanpham_id":  "SP020",
                             "ten_sanpham":  "Quần tây nữ lưng cao",
                             "so_luong":  1,
                             "don_gia":  419000,
                             "thanh_tien":  419000
                         },
                         {
                             "sanpham_id":  "SP015",
                             "ten_sanpham":  "Áo croptop nữ",
                             "so_luong":  2,
                             "don_gia":  229000,
                             "thanh_tien":  458000
                         },
                         {
                             "sanpham_id":  "SP022",
                             "ten_sanpham":  "Áo khoác denim unisex",
                             "so_luong":  3,
                             "don_gia":  649000,
                             "thanh_tien":  1947000
                         }
                     ],
        "tong_tien":  4291000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH015",
        "khachhang_id":  "KH006",
        "ngay_dat":  "2026-04-01T03:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP026",
                             "ten_sanpham":  "Quần jogger thể thao",
                             "so_luong":  2,
                             "don_gia":  389000,
                             "thanh_tien":  778000
                         },
                         {
                             "sanpham_id":  "SP010",
                             "ten_sanpham":  "Quần jean nam ống suông",
                             "so_luong":  1,
                             "don_gia":  529000,
                             "thanh_tien":  529000
                         },
                         {
                             "sanpham_id":  "SP009",
                             "ten_sanpham":  "Quần jean nam slim fit",
                             "so_luong":  2,
                             "don_gia":  479000,
                             "thanh_tien":  958000
                         },
                         {
                             "sanpham_id":  "SP008",
                             "ten_sanpham":  "Áo sơ mi nam linen",
                             "so_luong":  2,
                             "don_gia":  499000,
                             "thanh_tien":  998000
                         }
                     ],
        "tong_tien":  3263000,
        "trang_thai":  "Chờ xác nhận"
    },
    {
        "_id":  "DH016",
        "khachhang_id":  "KH013",
        "ngay_dat":  "2026-04-07T04:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP012",
                             "ten_sanpham":  "Áo kiểu nữ tay phồng",
                             "so_luong":  1,
                             "don_gia":  319000,
                             "thanh_tien":  319000
                         },
                         {
                             "sanpham_id":  "SP026",
                             "ten_sanpham":  "Quần jogger thể thao",
                             "so_luong":  2,
                             "don_gia":  389000,
                             "thanh_tien":  778000
                         },
                         {
                             "sanpham_id":  "SP019",
                             "ten_sanpham":  "Quần jean nữ ống rộng",
                             "so_luong":  2,
                             "don_gia":  459000,
                             "thanh_tien":  918000
                         }
                     ],
        "tong_tien":  2015000,
        "trang_thai":  "Đã hủy"
    },
    {
        "_id":  "DH017",
        "khachhang_id":  "KH020",
        "ngay_dat":  "2026-04-13T05:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP010",
                             "ten_sanpham":  "Quần jean nam ống suông",
                             "so_luong":  1,
                             "don_gia":  529000,
                             "thanh_tien":  529000
                         },
                         {
                             "sanpham_id":  "SP016",
                             "ten_sanpham":  "Đầm hoa nhí dáng midi",
                             "so_luong":  2,
                             "don_gia":  489000,
                             "thanh_tien":  978000
                         },
                         {
                             "sanpham_id":  "SP013",
                             "ten_sanpham":  "Áo thun nữ cổ tròn",
                             "so_luong":  2,
                             "don_gia":  199000,
                             "thanh_tien":  398000
                         },
                         {
                             "sanpham_id":  "SP020",
                             "ten_sanpham":  "Quần tây nữ lưng cao",
                             "so_luong":  2,
                             "don_gia":  419000,
                             "thanh_tien":  838000
                         }
                     ],
        "tong_tien":  2743000,
        "trang_thai":  "Chờ xác nhận"
    },
    {
        "_id":  "DH018",
        "khachhang_id":  "KH007",
        "ngay_dat":  "2026-04-19T06:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP013",
                             "ten_sanpham":  "Áo thun nữ cổ tròn",
                             "so_luong":  1,
                             "don_gia":  199000,
                             "thanh_tien":  199000
                         },
                         {
                             "sanpham_id":  "SP028",
                             "ten_sanpham":  "Áo chạy bộ phản quang",
                             "so_luong":  2,
                             "don_gia":  299000,
                             "thanh_tien":  598000
                         },
                         {
                             "sanpham_id":  "SP004",
                             "ten_sanpham":  "Áo thun nam in hình",
                             "so_luong":  3,
                             "don_gia":  219000,
                             "thanh_tien":  657000
                         }
                     ],
        "tong_tien":  1454000,
        "trang_thai":  "Chờ xác nhận"
    },
    {
        "_id":  "DH019",
        "khachhang_id":  "KH014",
        "ngay_dat":  "2026-04-25T07:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP025",
                             "ten_sanpham":  "Áo thể thao nhanh khô",
                             "so_luong":  2,
                             "don_gia":  259000,
                             "thanh_tien":  518000
                         },
                         {
                             "sanpham_id":  "SP007",
                             "ten_sanpham":  "Áo sơ mi nam Oxford",
                             "so_luong":  1,
                             "don_gia":  459000,
                             "thanh_tien":  459000
                         }
                     ],
        "tong_tien":  977000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH020",
        "khachhang_id":  "KH001",
        "ngay_dat":  "2026-05-01T08:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP028",
                             "ten_sanpham":  "Áo chạy bộ phản quang",
                             "so_luong":  2,
                             "don_gia":  299000,
                             "thanh_tien":  598000
                         },
                         {
                             "sanpham_id":  "SP012",
                             "ten_sanpham":  "Áo kiểu nữ tay phồng",
                             "so_luong":  2,
                             "don_gia":  319000,
                             "thanh_tien":  638000
                         }
                     ],
        "tong_tien":  1236000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH021",
        "khachhang_id":  "KH008",
        "ngay_dat":  "2026-05-07T09:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP008",
                             "ten_sanpham":  "Áo sơ mi nam linen",
                             "so_luong":  1,
                             "don_gia":  499000,
                             "thanh_tien":  499000
                         },
                         {
                             "sanpham_id":  "SP024",
                             "ten_sanpham":  "Áo khoác chống nắng",
                             "so_luong":  2,
                             "don_gia":  359000,
                             "thanh_tien":  718000
                         },
                         {
                             "sanpham_id":  "SP014",
                             "ten_sanpham":  "Áo sơ mi nữ công sở",
                             "so_luong":  3,
                             "don_gia":  369000,
                             "thanh_tien":  1107000
                         },
                         {
                             "sanpham_id":  "SP013",
                             "ten_sanpham":  "Áo thun nữ cổ tròn",
                             "so_luong":  1,
                             "don_gia":  199000,
                             "thanh_tien":  199000
                         }
                     ],
        "tong_tien":  2523000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH022",
        "khachhang_id":  "KH015",
        "ngay_dat":  "2026-05-13T10:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP017",
                             "ten_sanpham":  "Váy chữ A xếp ly",
                             "so_luong":  1,
                             "don_gia":  399000,
                             "thanh_tien":  399000
                         },
                         {
                             "sanpham_id":  "SP002",
                             "ten_sanpham":  "Áo thun nam oversize",
                             "so_luong":  1,
                             "don_gia":  249000,
                             "thanh_tien":  249000
                         },
                         {
                             "sanpham_id":  "SP001",
                             "ten_sanpham":  "Áo thun nam basic cotton",
                             "so_luong":  2,
                             "don_gia":  189000,
                             "thanh_tien":  378000
                         },
                         {
                             "sanpham_id":  "SP026",
                             "ten_sanpham":  "Quần jogger thể thao",
                             "so_luong":  2,
                             "don_gia":  389000,
                             "thanh_tien":  778000
                         }
                     ],
        "tong_tien":  1804000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH023",
        "khachhang_id":  "KH002",
        "ngay_dat":  "2026-05-19T11:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP024",
                             "ten_sanpham":  "Áo khoác chống nắng",
                             "so_luong":  2,
                             "don_gia":  359000,
                             "thanh_tien":  718000
                         },
                         {
                             "sanpham_id":  "SP008",
                             "ten_sanpham":  "Áo sơ mi nam linen",
                             "so_luong":  2,
                             "don_gia":  499000,
                             "thanh_tien":  998000
                         },
                         {
                             "sanpham_id":  "SP022",
                             "ten_sanpham":  "Áo khoác denim unisex",
                             "so_luong":  3,
                             "don_gia":  649000,
                             "thanh_tien":  1947000
                         }
                     ],
        "tong_tien":  3663000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH024",
        "khachhang_id":  "KH009",
        "ngay_dat":  "2026-05-25T00:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP010",
                             "ten_sanpham":  "Quần jean nam ống suông",
                             "so_luong":  1,
                             "don_gia":  529000,
                             "thanh_tien":  529000
                         }
                     ],
        "tong_tien":  529000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH025",
        "khachhang_id":  "KH016",
        "ngay_dat":  "2026-05-31T01:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP012",
                             "ten_sanpham":  "Áo kiểu nữ tay phồng",
                             "so_luong":  3,
                             "don_gia":  319000,
                             "thanh_tien":  957000
                         },
                         {
                             "sanpham_id":  "SP006",
                             "ten_sanpham":  "Áo sơ mi nam caro",
                             "so_luong":  3,
                             "don_gia":  349000,
                             "thanh_tien":  1047000
                         },
                         {
                             "sanpham_id":  "SP003",
                             "ten_sanpham":  "Áo polo nam phối cổ",
                             "so_luong":  1,
                             "don_gia":  329000,
                             "thanh_tien":  329000
                         },
                         {
                             "sanpham_id":  "SP021",
                             "ten_sanpham":  "Quần short nữ kaki",
                             "so_luong":  2,
                             "don_gia":  279000,
                             "thanh_tien":  558000
                         }
                     ],
        "tong_tien":  2891000,
        "trang_thai":  "Đã hủy"
    },
    {
        "_id":  "DH026",
        "khachhang_id":  "KH003",
        "ngay_dat":  "2026-06-06T02:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP017",
                             "ten_sanpham":  "Váy chữ A xếp ly",
                             "so_luong":  3,
                             "don_gia":  399000,
                             "thanh_tien":  1197000
                         }
                     ],
        "tong_tien":  1197000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH027",
        "khachhang_id":  "KH010",
        "ngay_dat":  "2026-06-12T03:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP022",
                             "ten_sanpham":  "Áo khoác denim unisex",
                             "so_luong":  1,
                             "don_gia":  649000,
                             "thanh_tien":  649000
                         }
                     ],
        "tong_tien":  649000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH028",
        "khachhang_id":  "KH017",
        "ngay_dat":  "2026-06-18T04:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP008",
                             "ten_sanpham":  "Áo sơ mi nam linen",
                             "so_luong":  1,
                             "don_gia":  499000,
                             "thanh_tien":  499000
                         },
                         {
                             "sanpham_id":  "SP020",
                             "ten_sanpham":  "Quần tây nữ lưng cao",
                             "so_luong":  3,
                             "don_gia":  419000,
                             "thanh_tien":  1257000
                         },
                         {
                             "sanpham_id":  "SP021",
                             "ten_sanpham":  "Quần short nữ kaki",
                             "so_luong":  2,
                             "don_gia":  279000,
                             "thanh_tien":  558000
                         },
                         {
                             "sanpham_id":  "SP024",
                             "ten_sanpham":  "Áo khoác chống nắng",
                             "so_luong":  3,
                             "don_gia":  359000,
                             "thanh_tien":  1077000
                         }
                     ],
        "tong_tien":  3391000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH029",
        "khachhang_id":  "KH004",
        "ngay_dat":  "2026-06-24T05:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP006",
                             "ten_sanpham":  "Áo sơ mi nam caro",
                             "so_luong":  1,
                             "don_gia":  349000,
                             "thanh_tien":  349000
                         },
                         {
                             "sanpham_id":  "SP011",
                             "ten_sanpham":  "Quần jean nam xanh đậm",
                             "so_luong":  3,
                             "don_gia":  429000,
                             "thanh_tien":  1287000
                         },
                         {
                             "sanpham_id":  "SP021",
                             "ten_sanpham":  "Quần short nữ kaki",
                             "so_luong":  2,
                             "don_gia":  279000,
                             "thanh_tien":  558000
                         },
                         {
                             "sanpham_id":  "SP014",
                             "ten_sanpham":  "Áo sơ mi nữ công sở",
                             "so_luong":  1,
                             "don_gia":  369000,
                             "thanh_tien":  369000
                         }
                     ],
        "tong_tien":  2563000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH030",
        "khachhang_id":  "KH011",
        "ngay_dat":  "2026-06-30T06:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP006",
                             "ten_sanpham":  "Áo sơ mi nam caro",
                             "so_luong":  2,
                             "don_gia":  349000,
                             "thanh_tien":  698000
                         }
                     ],
        "tong_tien":  698000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH031",
        "khachhang_id":  "KH018",
        "ngay_dat":  "2026-07-06T07:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP018",
                             "ten_sanpham":  "Đầm dự tiệc thanh lịch",
                             "so_luong":  2,
                             "don_gia":  799000,
                             "thanh_tien":  1598000
                         },
                         {
                             "sanpham_id":  "SP024",
                             "ten_sanpham":  "Áo khoác chống nắng",
                             "so_luong":  2,
                             "don_gia":  359000,
                             "thanh_tien":  718000
                         },
                         {
                             "sanpham_id":  "SP004",
                             "ten_sanpham":  "Áo thun nam in hình",
                             "so_luong":  1,
                             "don_gia":  219000,
                             "thanh_tien":  219000
                         }
                     ],
        "tong_tien":  2535000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH032",
        "khachhang_id":  "KH005",
        "ngay_dat":  "2026-07-12T08:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP022",
                             "ten_sanpham":  "Áo khoác denim unisex",
                             "so_luong":  1,
                             "don_gia":  649000,
                             "thanh_tien":  649000
                         }
                     ],
        "tong_tien":  649000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH033",
        "khachhang_id":  "KH012",
        "ngay_dat":  "2026-07-18T09:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP002",
                             "ten_sanpham":  "Áo thun nam oversize",
                             "so_luong":  3,
                             "don_gia":  249000,
                             "thanh_tien":  747000
                         },
                         {
                             "sanpham_id":  "SP004",
                             "ten_sanpham":  "Áo thun nam in hình",
                             "so_luong":  2,
                             "don_gia":  219000,
                             "thanh_tien":  438000
                         },
                         {
                             "sanpham_id":  "SP015",
                             "ten_sanpham":  "Áo croptop nữ",
                             "so_luong":  2,
                             "don_gia":  229000,
                             "thanh_tien":  458000
                         },
                         {
                             "sanpham_id":  "SP027",
                             "ten_sanpham":  "Bộ thể thao nữ",
                             "so_luong":  3,
                             "don_gia":  549000,
                             "thanh_tien":  1647000
                         }
                     ],
        "tong_tien":  3290000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH034",
        "khachhang_id":  "KH019",
        "ngay_dat":  "2026-07-24T10:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP003",
                             "ten_sanpham":  "Áo polo nam phối cổ",
                             "so_luong":  3,
                             "don_gia":  329000,
                             "thanh_tien":  987000
                         },
                         {
                             "sanpham_id":  "SP021",
                             "ten_sanpham":  "Quần short nữ kaki",
                             "so_luong":  3,
                             "don_gia":  279000,
                             "thanh_tien":  837000
                         }
                     ],
        "tong_tien":  1824000,
        "trang_thai":  "Đã hủy"
    },
    {
        "_id":  "DH035",
        "khachhang_id":  "KH006",
        "ngay_dat":  "2026-07-30T11:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP004",
                             "ten_sanpham":  "Áo thun nam in hình",
                             "so_luong":  1,
                             "don_gia":  219000,
                             "thanh_tien":  219000
                         },
                         {
                             "sanpham_id":  "SP020",
                             "ten_sanpham":  "Quần tây nữ lưng cao",
                             "so_luong":  2,
                             "don_gia":  419000,
                             "thanh_tien":  838000
                         },
                         {
                             "sanpham_id":  "SP009",
                             "ten_sanpham":  "Quần jean nam slim fit",
                             "so_luong":  2,
                             "don_gia":  479000,
                             "thanh_tien":  958000
                         },
                         {
                             "sanpham_id":  "SP015",
                             "ten_sanpham":  "Áo croptop nữ",
                             "so_luong":  1,
                             "don_gia":  229000,
                             "thanh_tien":  229000
                         }
                     ],
        "tong_tien":  2244000,
        "trang_thai":  "Đã hủy"
    },
    {
        "_id":  "DH036",
        "khachhang_id":  "KH013",
        "ngay_dat":  "2026-08-05T00:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP008",
                             "ten_sanpham":  "Áo sơ mi nam linen",
                             "so_luong":  1,
                             "don_gia":  499000,
                             "thanh_tien":  499000
                         },
                         {
                             "sanpham_id":  "SP017",
                             "ten_sanpham":  "Váy chữ A xếp ly",
                             "so_luong":  3,
                             "don_gia":  399000,
                             "thanh_tien":  1197000
                         }
                     ],
        "tong_tien":  1696000,
        "trang_thai":  "Chờ xác nhận"
    },
    {
        "_id":  "DH037",
        "khachhang_id":  "KH020",
        "ngay_dat":  "2026-08-11T01:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP003",
                             "ten_sanpham":  "Áo polo nam phối cổ",
                             "so_luong":  3,
                             "don_gia":  329000,
                             "thanh_tien":  987000
                         }
                     ],
        "tong_tien":  987000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH038",
        "khachhang_id":  "KH007",
        "ngay_dat":  "2026-08-17T02:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP020",
                             "ten_sanpham":  "Quần tây nữ lưng cao",
                             "so_luong":  2,
                             "don_gia":  419000,
                             "thanh_tien":  838000
                         },
                         {
                             "sanpham_id":  "SP022",
                             "ten_sanpham":  "Áo khoác denim unisex",
                             "so_luong":  2,
                             "don_gia":  649000,
                             "thanh_tien":  1298000
                         }
                     ],
        "tong_tien":  2136000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH039",
        "khachhang_id":  "KH014",
        "ngay_dat":  "2026-08-23T03:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP013",
                             "ten_sanpham":  "Áo thun nữ cổ tròn",
                             "so_luong":  3,
                             "don_gia":  199000,
                             "thanh_tien":  597000
                         },
                         {
                             "sanpham_id":  "SP011",
                             "ten_sanpham":  "Quần jean nam xanh đậm",
                             "so_luong":  1,
                             "don_gia":  429000,
                             "thanh_tien":  429000
                         },
                         {
                             "sanpham_id":  "SP016",
                             "ten_sanpham":  "Đầm hoa nhí dáng midi",
                             "so_luong":  2,
                             "don_gia":  489000,
                             "thanh_tien":  978000
                         },
                         {
                             "sanpham_id":  "SP002",
                             "ten_sanpham":  "Áo thun nam oversize",
                             "so_luong":  3,
                             "don_gia":  249000,
                             "thanh_tien":  747000
                         }
                     ],
        "tong_tien":  2751000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH040",
        "khachhang_id":  "KH001",
        "ngay_dat":  "2026-08-29T04:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP027",
                             "ten_sanpham":  "Bộ thể thao nữ",
                             "so_luong":  3,
                             "don_gia":  549000,
                             "thanh_tien":  1647000
                         }
                     ],
        "tong_tien":  1647000,
        "trang_thai":  "Chờ xác nhận"
    },
    {
        "_id":  "DH041",
        "khachhang_id":  "KH008",
        "ngay_dat":  "2026-09-04T05:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP006",
                             "ten_sanpham":  "Áo sơ mi nam caro",
                             "so_luong":  3,
                             "don_gia":  349000,
                             "thanh_tien":  1047000
                         },
                         {
                             "sanpham_id":  "SP027",
                             "ten_sanpham":  "Bộ thể thao nữ",
                             "so_luong":  2,
                             "don_gia":  549000,
                             "thanh_tien":  1098000
                         }
                     ],
        "tong_tien":  2145000,
        "trang_thai":  "Chờ xác nhận"
    },
    {
        "_id":  "DH042",
        "khachhang_id":  "KH015",
        "ngay_dat":  "2026-09-10T06:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP022",
                             "ten_sanpham":  "Áo khoác denim unisex",
                             "so_luong":  3,
                             "don_gia":  649000,
                             "thanh_tien":  1947000
                         },
                         {
                             "sanpham_id":  "SP014",
                             "ten_sanpham":  "Áo sơ mi nữ công sở",
                             "so_luong":  1,
                             "don_gia":  369000,
                             "thanh_tien":  369000
                         },
                         {
                             "sanpham_id":  "SP025",
                             "ten_sanpham":  "Áo thể thao nhanh khô",
                             "so_luong":  1,
                             "don_gia":  259000,
                             "thanh_tien":  259000
                         }
                     ],
        "tong_tien":  2575000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH043",
        "khachhang_id":  "KH002",
        "ngay_dat":  "2026-09-16T07:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP002",
                             "ten_sanpham":  "Áo thun nam oversize",
                             "so_luong":  2,
                             "don_gia":  249000,
                             "thanh_tien":  498000
                         },
                         {
                             "sanpham_id":  "SP001",
                             "ten_sanpham":  "Áo thun nam basic cotton",
                             "so_luong":  3,
                             "don_gia":  189000,
                             "thanh_tien":  567000
                         }
                     ],
        "tong_tien":  1065000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH044",
        "khachhang_id":  "KH009",
        "ngay_dat":  "2026-09-22T08:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP015",
                             "ten_sanpham":  "Áo croptop nữ",
                             "so_luong":  3,
                             "don_gia":  229000,
                             "thanh_tien":  687000
                         },
                         {
                             "sanpham_id":  "SP010",
                             "ten_sanpham":  "Quần jean nam ống suông",
                             "so_luong":  2,
                             "don_gia":  529000,
                             "thanh_tien":  1058000
                         },
                         {
                             "sanpham_id":  "SP005",
                             "ten_sanpham":  "Áo sơ mi nam trắng dài tay",
                             "so_luong":  1,
                             "don_gia":  389000,
                             "thanh_tien":  389000
                         },
                         {
                             "sanpham_id":  "SP008",
                             "ten_sanpham":  "Áo sơ mi nam linen",
                             "so_luong":  1,
                             "don_gia":  499000,
                             "thanh_tien":  499000
                         }
                     ],
        "tong_tien":  2633000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH045",
        "khachhang_id":  "KH016",
        "ngay_dat":  "2026-09-28T09:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP022",
                             "ten_sanpham":  "Áo khoác denim unisex",
                             "so_luong":  3,
                             "don_gia":  649000,
                             "thanh_tien":  1947000
                         },
                         {
                             "sanpham_id":  "SP028",
                             "ten_sanpham":  "Áo chạy bộ phản quang",
                             "so_luong":  2,
                             "don_gia":  299000,
                             "thanh_tien":  598000
                         }
                     ],
        "tong_tien":  2545000,
        "trang_thai":  "Chờ xác nhận"
    },
    {
        "_id":  "DH046",
        "khachhang_id":  "KH003",
        "ngay_dat":  "2026-10-05T14:30:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP029",
                             "ten_sanpham":  "Áo khoác nam có mũ Daily Wear trượt nước chống UV 99%",
                             "so_luong":  1,
                             "don_gia":  499000,
                             "thanh_tien":  499000
                         },
                         {
                             "sanpham_id":  "SP044",
                             "ten_sanpham":  "Quần dài nam Kaki Excool co giãn 4 chiều chống nhăn",
                             "so_luong":  1,
                             "don_gia":  449000,
                             "thanh_tien":  449000
                         }
                     ],
        "tong_tien":  948000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH047",
        "khachhang_id":  "KH009",
        "ngay_dat":  "2026-10-12T09:15:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP031",
                             "ten_sanpham":  "Áo phao siêu nhẹ Ultrawarm chần bông cao cấp",
                             "so_luong":  2,
                             "don_gia":  699000,
                             "thanh_tien":  1398000
                         },
                         {
                             "sanpham_id":  "SP036",
                             "ten_sanpham":  "Áo giữ nhiệt nam Ex-Warm cổ tròn mỏng nhẹ",
                             "so_luong":  3,
                             "don_gia":  199000,
                             "thanh_tien":  597000
                         }
                     ],
        "tong_tien":  1995000,
        "trang_thai":  "Đã giao"
    },
    {
        "_id":  "DH048",
        "khachhang_id":  "KH014",
        "ngay_dat":  "2026-10-18T16:45:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP034",
                             "ten_sanpham":  "Áo khoác thể thao nữ Studio Slim Fit tôn dáng",
                             "so_luong":  1,
                             "don_gia":  459000,
                             "thanh_tien":  459000
                         },
                         {
                             "sanpham_id":  "SP048",
                             "ten_sanpham":  "Quần legging nữ cạp cao định hình Motion nâng mông",
                             "so_luong":  2,
                             "don_gia":  299000,
                             "thanh_tien":  598000
                         }
                     ],
        "tong_tien":  1057000,
        "trang_thai":  "Đang giao"
    },
    {
        "_id":  "DH049",
        "khachhang_id":  "KH005",
        "ngay_dat":  "2026-10-22T11:20:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP038",
                             "ten_sanpham":  "Áo hoodie nam basic nỉ bông túi Kangaroo",
                             "so_luong":  1,
                             "don_gia":  399000,
                             "thanh_tien":  399000
                         },
                         {
                             "sanpham_id":  "SP047",
                             "ten_sanpham":  "Quần jogger nỉ thể thao bo gấu dày dặn ấm áp",
                             "so_luong":  1,
                             "don_gia":  349000,
                             "thanh_tien":  349000
                         }
                     ],
        "tong_tien":  748000,
        "trang_thai":  "Đang xử lý"
    },
    {
        "_id":  "DH050",
        "khachhang_id":  "KH019",
        "ngay_dat":  "2026-10-24T08:00:00Z",
        "chi_tiet":  [
                         {
                             "sanpham_id":  "SP051",
                             "ten_sanpham":  "Đầm len dệt kim dáng suông cổ lọ Thu Đông cao cấp",
                             "so_luong":  1,
                             "don_gia":  599000,
                             "thanh_tien":  599000
                         },
                         {
                             "sanpham_id":  "SP050",
                             "ten_sanpham":  "Chân váy thể thao Pickleball / Tennis xếp ly có quần trong",
                             "so_luong":  1,
                             "don_gia":  279000,
                             "thanh_tien":  279000
                         }
                     ],
        "tong_tien":  878000,
        "trang_thai":  "Chờ xác nhận"
    }
];
data_donhang.forEach(d => { d.ngay_dat = new Date(d.ngay_dat); });
if (!qlDb.getCollectionNames().includes("donhang")) qlDb.createCollection("donhang");
qlDb.getCollection("donhang").bulkWrite(data_donhang.map(d => ({
  updateOne: { filter: { _id: d._id }, update: { $setOnInsert: d }, upsert: true }
})));

// Collection danhgia: 46 document
const data_danhgia = [
    {
        "_id":  "DG001",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH004",
        "so_sao":  4,
        "noi_dung":  "Đúng mẫu mô tả, giao hàng tốt"
    },
    {
        "_id":  "DG002",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH007",
        "so_sao":  5,
        "noi_dung":  "Đường may chắc chắn"
    },
    {
        "_id":  "DG003",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH010",
        "so_sao":  3,
        "noi_dung":  "Màu sắc giống hình"
    },
    {
        "_id":  "DG004",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH013",
        "so_sao":  4,
        "noi_dung":  "Sản phẩm vừa vặn"
    },
    {
        "_id":  "DG005",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH016",
        "so_sao":  5,
        "noi_dung":  "Chất lượng phù hợp giá tiền"
    },
    {
        "_id":  "DG006",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH019",
        "so_sao":  4,
        "noi_dung":  "Đóng gói cẩn thận"
    },
    {
        "_id":  "DG007",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH002",
        "so_sao":  5,
        "noi_dung":  "Kiểu dáng đẹp"
    },
    {
        "_id":  "DG008",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH005",
        "so_sao":  3,
        "noi_dung":  "Chất vải đẹp, mặc thoải mái"
    },
    {
        "_id":  "DG009",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH008",
        "so_sao":  4,
        "noi_dung":  "Đúng mẫu mô tả, giao hàng tốt"
    },
    {
        "_id":  "DG010",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH011",
        "so_sao":  5,
        "noi_dung":  "Đường may chắc chắn"
    },
    {
        "_id":  "DG011",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH014",
        "so_sao":  4,
        "noi_dung":  "Màu sắc giống hình"
    },
    {
        "_id":  "DG012",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH017",
        "so_sao":  5,
        "noi_dung":  "Sản phẩm vừa vặn"
    },
    {
        "_id":  "DG013",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH020",
        "so_sao":  3,
        "noi_dung":  "Chất lượng phù hợp giá tiền"
    },
    {
        "_id":  "DG014",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH003",
        "so_sao":  4,
        "noi_dung":  "Đóng gói cẩn thận"
    },
    {
        "_id":  "DG015",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH006",
        "so_sao":  5,
        "noi_dung":  "Kiểu dáng đẹp"
    },
    {
        "_id":  "DG016",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH009",
        "so_sao":  4,
        "noi_dung":  "Chất vải đẹp, mặc thoải mái"
    },
    {
        "_id":  "DG017",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH012",
        "so_sao":  5,
        "noi_dung":  "Đúng mẫu mô tả, giao hàng tốt"
    },
    {
        "_id":  "DG018",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH015",
        "so_sao":  3,
        "noi_dung":  "Đường may chắc chắn"
    },
    {
        "_id":  "DG019",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH018",
        "so_sao":  4,
        "noi_dung":  "Màu sắc giống hình"
    },
    {
        "_id":  "DG020",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH001",
        "so_sao":  5,
        "noi_dung":  "Sản phẩm vừa vặn"
    },
    {
        "_id":  "DG021",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH004",
        "so_sao":  4,
        "noi_dung":  "Chất lượng phù hợp giá tiền"
    },
    {
        "_id":  "DG022",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH007",
        "so_sao":  5,
        "noi_dung":  "Đóng gói cẩn thận"
    },
    {
        "_id":  "DG023",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH010",
        "so_sao":  3,
        "noi_dung":  "Kiểu dáng đẹp"
    },
    {
        "_id":  "DG024",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH013",
        "so_sao":  4,
        "noi_dung":  "Chất vải đẹp, mặc thoải mái"
    },
    {
        "_id":  "DG025",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH016",
        "so_sao":  5,
        "noi_dung":  "Đúng mẫu mô tả, giao hàng tốt"
    },
    {
        "_id":  "DG026",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH019",
        "so_sao":  4,
        "noi_dung":  "Đường may chắc chắn"
    },
    {
        "_id":  "DG027",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH002",
        "so_sao":  5,
        "noi_dung":  "Màu sắc giống hình"
    },
    {
        "_id":  "DG028",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH005",
        "so_sao":  3,
        "noi_dung":  "Sản phẩm vừa vặn"
    },
    {
        "_id":  "DG029",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH008",
        "so_sao":  4,
        "noi_dung":  "Chất lượng phù hợp giá tiền"
    },
    {
        "_id":  "DG030",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH011",
        "so_sao":  5,
        "noi_dung":  "Đóng gói cẩn thận"
    },
    {
        "_id":  "DG031",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH014",
        "so_sao":  4,
        "noi_dung":  "Kiểu dáng đẹp"
    },
    {
        "_id":  "DG032",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH017",
        "so_sao":  5,
        "noi_dung":  "Chất vải đẹp, mặc thoải mái"
    },
    {
        "_id":  "DG033",
        "sanpham_id":  "SP008",
        "khachhang_id":  "KH020",
        "so_sao":  3,
        "noi_dung":  "Đúng mẫu mô tả, giao hàng tốt"
    },
    {
        "_id":  "DG034",
        "sanpham_id":  "SP015",
        "khachhang_id":  "KH003",
        "so_sao":  4,
        "noi_dung":  "Đường may chắc chắn"
    },
    {
        "_id":  "DG035",
        "sanpham_id":  "SP022",
        "khachhang_id":  "KH006",
        "so_sao":  5,
        "noi_dung":  "Màu sắc giống hình"
    },
    {
        "_id":  "DG036",
        "sanpham_id":  "SP001",
        "khachhang_id":  "KH009",
        "so_sao":  4,
        "noi_dung":  "Sản phẩm vừa vặn"
    },
    {
        "_id":  "DG026",
        "sanpham_id":  "SP029",
        "khachhang_id":  "KH003",
        "so_sao":  5,
        "noi_dung":  "Áo khoác Daily Wear trượt nước cực tốt, đi mưa phùn không bị ướt, màu đen nam tính rất đẹp."
    },
    {
        "_id":  "DG027",
        "sanpham_id":  "SP031",
        "khachhang_id":  "KH009",
        "so_sao":  5,
        "noi_dung":  "Áo phao siêu nhẹ nhưng giữ nhiệt rất ấm, bông chần êm ái, form chuẩn dáng người Việt."
    },
    {
        "_id":  "DG028",
        "sanpham_id":  "SP036",
        "khachhang_id":  "KH004",
        "so_sao":  5,
        "noi_dung":  "Áo giữ nhiệt Ex-Warm mặc ôm sát nhẹ nhàng, không bị cộm bí, chất lượng vượt mong đợi."
    },
    {
        "_id":  "DG029",
        "sanpham_id":  "SP044",
        "khachhang_id":  "KH008",
        "so_sao":  5,
        "noi_dung":  "Quần kaki Excool co giãn thoải mái tuyệt đối, ngồi làm việc cả ngày không bị nhăn hay gò bó."
    },
    {
        "_id":  "DG030",
        "sanpham_id":  "SP034",
        "khachhang_id":  "KH014",
        "so_sao":  5,
        "noi_dung":  "Áo khoác Studio tôn dáng eo cực kỳ, chất vải mềm mát tập gym ai cũng hỏi mua ở đâu."
    },
    {
        "_id":  "DG031",
        "sanpham_id":  "SP048",
        "khachhang_id":  "KH005",
        "so_sao":  4,
        "noi_dung":  "Quần legging Motion cạp cao nén bụng tốt, vải dày dặn không lo lộ khuyết điểm."
    },
    {
        "_id":  "DG032",
        "sanpham_id":  "SP038",
        "khachhang_id":  "KH001",
        "so_sao":  5,
        "noi_dung":  "Áo hoodie nỉ bông ấm áp, phom rộng đứng phom streetwear chuẩn gu."
    },
    {
        "_id":  "DG033",
        "sanpham_id":  "SP050",
        "khachhang_id":  "KH019",
        "so_sao":  5,
        "noi_dung":  "Chân váy xếp ly có quần trong rất an tâm, mặc đánh pickleball cực kỳ tiện và xinh."
    },
    {
        "_id":  "DG034",
        "sanpham_id":  "SP051",
        "khachhang_id":  "KH012",
        "so_sao":  5,
        "noi_dung":  "Đầm len dệt kim suông cổ lọ chất len mịn màng, mặc mùa đông phối áo khoác rất sang."
    },
    {
        "_id":  "DG035",
        "sanpham_id":  "SP045",
        "khachhang_id":  "KH011",
        "so_sao":  4,
        "noi_dung":  "Quần jeans Copper denim vải đanh dày dặn, form OG slim tôn dáng chân."
    }
];
if (!qlDb.getCollectionNames().includes("danhgia")) qlDb.createCollection("danhgia");
qlDb.getCollection("danhgia").bulkWrite(data_danhgia.map(d => ({
  updateOne: { filter: { _id: d._id }, update: { $setOnInsert: d }, upsert: true }
})));

// Collection khuyenmai: 10 document
const data_khuyenmai = [
    {
        "_id":  "KM01",
        "ma_giam_gia":  "WELCOME10",
        "gia_tri_giam":  10000,
        "ngay_bat_dau":  "2026-01-01T00:00:00.000Z",
        "ngay_ket_thuc":  "2026-12-31T23:59:59.000Z"
    },
    {
        "_id":  "KM02",
        "ma_giam_gia":  "SALE20K",
        "gia_tri_giam":  20000,
        "ngay_bat_dau":  "2026-05-01T00:00:00.000Z",
        "ngay_ket_thuc":  "2026-11-30T23:59:59.000Z"
    },
    {
        "_id":  "KM03",
        "ma_giam_gia":  "VIP50K",
        "gia_tri_giam":  50000,
        "ngay_bat_dau":  "2026-01-01T00:00:00.000Z",
        "ngay_ket_thuc":  "2026-12-31T23:59:59.000Z"
    },
    {
        "_id":  "KM04",
        "ma_giam_gia":  "FREESHIP",
        "gia_tri_giam":  25000,
        "ngay_bat_dau":  "2026-02-01T00:00:00.000Z",
        "ngay_ket_thuc":  "2026-11-30T23:59:59.000Z"
    },
    {
        "_id":  "KM05",
        "ma_giam_gia":  "HE2026",
        "gia_tri_giam":  30000,
        "ngay_bat_dau":  "2026-04-01T00:00:00.000Z",
        "ngay_ket_thuc":  "2026-08-31T23:59:59.000Z"
    },
    {
        "_id":  "KM06",
        "ma_giam_gia":  "TET2026",
        "gia_tri_giam":  40000,
        "ngay_bat_dau":  "2026-01-01T00:00:00.000Z",
        "ngay_ket_thuc":  "2026-02-28T23:59:59.000Z"
    },
    {
        "_id":  "KM07",
        "ma_giam_gia":  "OLD2025",
        "gia_tri_giam":  15000,
        "ngay_bat_dau":  "2025-01-01T00:00:00.000Z",
        "ngay_ket_thuc":  "2025-12-31T23:59:59.000Z"
    },
    {
        "_id":  "KM08",
        "ma_giam_gia":  "CUOINAM",
        "gia_tri_giam":  35000,
        "ngay_bat_dau":  "2026-10-01T00:00:00.000Z",
        "ngay_ket_thuc":  "2026-12-31T23:59:59.000Z"
    },
    {
        "ma_giam_gia":  "THUDONG2026",
        "ngay_bat_dau":  "2026-10-01T00:00:00.000Z",
        "gia_tri_giam":  50000,
        "_id":  "KM09",
        "ngay_ket_thuc":  "2026-12-31T23:59:59.000Z"
    },
    {
        "ma_giam_gia":  "EXWARM100",
        "ngay_bat_dau":  "2026-10-15T00:00:00.000Z",
        "gia_tri_giam":  100000,
        "_id":  "KM10",
        "ngay_ket_thuc":  "2026-11-30T23:59:59.000Z"
    }
];
data_khuyenmai.forEach(d => { d.ngay_bat_dau = new Date(d.ngay_bat_dau); d.ngay_ket_thuc = new Date(d.ngay_ket_thuc); });
if (!qlDb.getCollectionNames().includes("khuyenmai")) qlDb.createCollection("khuyenmai");
qlDb.getCollection("khuyenmai").bulkWrite(data_khuyenmai.map(d => ({
  updateOne: { filter: { _id: d._id }, update: { $setOnInsert: d }, upsert: true }
})));

print("Da nap/kiem tra du lieu trong QuanLyBanQuanAo:");
print("danhmuc: " + qlDb.getCollection("danhmuc").countDocuments({}));
print("sanpham: " + qlDb.getCollection("sanpham").countDocuments({}));
print("khachhang: " + qlDb.getCollection("khachhang").countDocuments({}));
print("donhang: " + qlDb.getCollection("donhang").countDocuments({}));
print("danhgia: " + qlDb.getCollection("danhgia").countDocuments({}));
print("khuyenmai: " + qlDb.getCollection("khuyenmai").countDocuments({}));
print("Luu y: so dem bao gom tai lieu da co truoc do. Khong xoa du lieu cu.");

db.sanpham.find({ 
  trang_thai: "Đang bán", 
  gia_ban: { $gte: 300000 } 
}).sort({ gia_ban: -1 });

