# HỆ THỐNG WEBSITE BÁN HÀNG QUẦN ÁO TRỰC TUYẾN - VELOUR FASHION
> **Đồ Án Môn Học:** Cơ Sở Dữ Liệu NoSQL - MongoDB  
> **Đề tài:** Tìm hiểu công cụ Navicat for MongoDB để quản trị và khai thác CSDL tài liệu "Quản lý bán hàng quần áo trực tuyến"  
> **Giảng viên hướng dẫn:** ThS. Trần Thị Vân Anh  
> **Nhóm thực hiện (Nhóm 01):**  
> 1. Hồ Thị Mỹ Duyên - 2001230131  
> 2. Nguyễn Thị Duyên - 2001230132  
> 3. Nguyễn Kiều Như - 2001230627  
> **Kiến trúc:** MongoDB + Node.js (Express.js) + Modern JavaScript/HTML5/Vanilla CSS (Premium E-Commerce UI)

---

## 🌟 TỔNG QUAN HỆ THỐNG

**VELOUR** là giải pháp website thương mại điện tử chuyên nghiệp dành cho thương hiệu thời trang cao cấp, được xây dựng dựa trên thiết kế cơ sở dữ liệu NoSQL MongoDB tối ưu với Document Model, Aggregation Pipeline phức tạp và Transaction ACID.

### 1. Phía Khách Hàng (Storefront)
- 🏠 **Trang chủ (`index.html`)**: Banner Hero ấn tượng, danh mục thị giác, bộ sưu tập sản phẩm nổi bật, sản phẩm mới nhất, mã voucher ưu đãi.
- 🛍️ **Danh sách sản phẩm (`products.html`)**: Bộ lọc danh mục đa tầng, lọc theo khoảng giá, tìm kiếm full-text, sắp xếp (mới nhất, giá tăng/giảm, đánh giá cao), phân trang động.
- 🔍 **Chi tiết sản phẩm (`product-detail.html`)**: Trình xem sản phẩm, chọn size & màu sắc theo tồn kho thực tế (real-time stock validation), tab mô tả & đánh giá sao từ khách hàng.
- 🛒 **Giỏ hàng (`cart.html` & Cart Drawer)**: Thêm/sửa/xóa sản phẩm, cập nhật số lượng tự động đồng bộ localStorage, kiểm tra tồn kho theo từng biến thể.
- 💳 **Thanh toán & Đặt hàng (`checkout.html`)**: Nhập địa chỉ người nhận, áp dụng mã giảm giá (voucher), phương thức thanh toán tiền mặt (COD) hoặc Chuyển khoản ngân hàng tự động sinh mã **VietQR Code**.
- 🚚 **Tra cứu đơn hàng (`order-tracking.html`)**: Tra cứu tiến độ bưu kiện theo Mã đơn hàng (`DHxxx`) hoặc Số điện thoại, timeline trạng thái trực quan: *Chờ xác nhận ➜ Đang giao ➜ Đã giao*.

### 2. Phía Quản Trị Viên (Admin Portal)
- 📊 **Dashboard Thống Kê & Báo Cáo**:
  - 5 thẻ chỉ số KPI: Doanh thu thực nhận, Tổng đơn hàng, Đơn chờ xử lý, Tổng sản phẩm, Tổng khách hàng.
  - Biểu đồ cột Doanh thu theo tháng (Chart.js / Canvas).
  - Biểu đồ tròn Cơ cấu sản phẩm theo danh mục.
  - Danh sách cảnh báo Tồn kho thấp (biến thể $\le 10$ cái).
  - Bảng xếp hạng Top 5 sản phẩm bán chạy nhất.
- 👕 **Quản lý Sản phẩm**: Danh sách sản phẩm, tìm kiếm, lọc theo danh mục & trạng thái; Modal Thêm/Sửa sản phẩm với quản lý linh hoạt các biến thể (Size, Màu sắc, Số lượng kho); Xóa sản phẩm.
- 📦 **Quản lý Đơn hàng**: Danh sách toàn bộ đơn hàng, xem chi tiết kiện hàng, cập nhật trạng thái đơn (*Chờ xác nhận, Đang giao, Đã giao, Đã hủy*) với tính năng tự động hoàn tồn kho khi hủy đơn.
- 📑 **Quản lý Danh mục**: Thêm mới, chỉnh sửa, xóa danh mục thời trang.
- 👥 **Quản lý Khách hàng**: Tra cứu hồ sơ khách hàng, phân hạng thành viên (Đồng, Bạc, Vàng, Kim Cương), xem toàn bộ lịch sử mua hàng của khách.
- 🏷️ **Quản lý Khuyến mãi**: Tạo và quản lý mã giảm giá (Voucher), thời hạn hiệu lực, kiểm tra tự động khi thanh toán.
- 🔐 **Xác thực Admin JWT**: Đăng nhập phân quyền bảo mật, tự động lưu phiên làm việc.

---

## 🗄️ CẤU TRÚC DỮ LIỆU NOSQL MONGODB

Cơ sở dữ liệu: `QuanLyBanQuanAo` gồm 7 collection chính:

| Collection | Mô tả & Cấu trúc chính |
| :--- | :--- |
| `danhmuc` | `_id` (DM01..DM08), `ten_danh_muc`, `mo_ta` (8 danh mục thời trang) |
| `sanpham` | `_id` (SP001..SP056, 56 sản phẩm đa dạng, gồm BST Thu Đông 2026), `ten_sanpham`, `danhmuc_id`, `gia_ban`, `bien_the: [{size, mau, ton_kho}]`, `mo_ta`, `hinh_anh`, `trang_thai` |
| `khachhang` | `_id` (KH001..KH020), `ho_ten`, `email`, `so_dien_thoai`, `dia_chi`, `hang_tv` (Đồng, Bạc, Vàng, Kim Cương), `ngay_tao` |
| `donhang` | `_id` (DH001..DH050), `khachhang_id`, `ngay_dat`, `chi_tiet: [{sanpham_id, ten_sanpham, size, mau, so_luong, don_gia, thanh_tien}]`, `tong_tien`, `trang_thai` (Đã giao, Đang giao, Đang xử lý, Chờ xác nhận, Đã hủy) |
| `danhgia` | `_id` (DG001..DG046), `sanpham_id`, `khachhang_id`, `so_sao` (1-5), `noi_dung`, `ngay_danh_gia` |
| `khuyenmai` | `_id` (KM01..KM10), `ma_giam_gia`, `gia_tri_giam`, `ngay_bat_dau`, `ngay_ket_thuc`, `trang_thai` |
| `admins` | `username`, `password` (bcrypt hash), `ho_ten`, `email`, `vai_tro` |

---

## 📁 CẤU TRÚC THƯ MỤC DỰ ÁN

```text
DoAnCuoiKy/
├── backend/                  # Mã nguồn Backend (Node.js & Express)
│   ├── config/               # Cấu hình kết nối MongoDB (Mongoose)
│   ├── controllers/          # Bộ điều khiển xử lý logic các nghiệp vụ & Aggregations
│   ├── middlewares/          # Middleware kiểm tra xác thực JWT & bắt lỗi hệ thống
│   ├── models/               # Mongoose Models (7 collections)
│   ├── routes/               # Định tuyến các RESTful API endpoints
│   ├── scripts/              # Script khởi tạo & nạp dữ liệu mẫu (seed.js)
│   ├── .env.example          # Mẫu file cấu hình biến môi trường
│   ├── package.json          # Quản lý thư viện phụ thuộc backend
│   └── server.js             # File khởi chạy máy chủ Express
├── database/                 # Dữ liệu NoSQL & Script khởi tạo database
│   ├── *_QuanLyBanQuanAo.json# 6 file JSON dữ liệu mẫu của các collection
│   └── QuanLyBanQuanAo_Script_Moi.js # Script MongoDB Shell / mongosh nạp dữ liệu
├── docs/                     # Tài liệu báo cáo đồ án
│   └── DeTai01_HoThiMyDuyen.docx # Báo cáo Đồ án Đề tài 01
├── frontend/                 # Giao diện người dùng Web Storefront & Admin Portal
│   ├── css/                  # Vanilla CSS giao diện cao cấp
│   ├── js/                   # Xử lý logic API, giỏ hàng, animations GSAP, admin
│   ├── index.html            # Trang chủ thời trang
│   ├── products.html         # Danh mục & Danh sách sản phẩm
│   ├── product-detail.html   # Chi tiết sản phẩm & biến thể
│   ├── cart.html             # Giỏ hàng & tính toán chi phí
│   ├── checkout.html         # Thanh toán & quét mã VietQR
│   ├── order-tracking.html   # Tra cứu đơn hàng theo mã / số điện thoại
│   ├── auth.html             # Đăng nhập / Đăng ký
│   └── admin.html            # Cổng Dashboard quản trị viên chuyên nghiệp
├── .gitignore                # Bỏ qua node_modules, .env và các tệp tạm thời
└── README.md                 # Tài liệu hướng dẫn sử dụng và triển khai dự án
```

---

## 🚀 HƯỚNG DẪN CÀI ĐẶT & CHẠY ỨNG DỤNG

### Bước 1: Khởi động MongoDB
Đảm bảo MongoDB Server (MongoDB Community hoặc MongoDB Compass) đang chạy tại cổng mặc định `mongodb://127.0.0.1:27017`.

### Bước 2: Cài đặt thư viện Backend
Mở Terminal/PowerShell tại thư mục `backend`:
```bash
cd backend
npm install
```

### Bước 3: Nạp dữ liệu mẫu (Seed Database)
Chạy lệnh seed dữ liệu mẫu tự động từ các file JSON đồ án và tạo tài khoản admin:
```bash
npm run seed
```
> Kết quả: Hệ thống sẽ nạp 8 danh mục, 56 sản phẩm, 20 khách hàng, 50 đơn hàng, 46 đánh giá, 10 khuyến mãi và tài khoản Admin mặc định.

### Bước 4: Khởi chạy Server
```bash
npm start
# Hoặc chế độ dev tự reload khi sửa code:
npm run dev
```

Server sẽ thông báo:
```text
🚀 Server đang chạy tại: http://localhost:5000
📊 Admin dashboard: http://localhost:5000/admin
🔑 API Admin login: POST http://localhost:5000/api/auth/login
✅ MongoDB đã kết nối: 127.0.0.1 | DB: QuanLyBanQuanAo
```

### Bước 5: Truy cập Website trên trình duyệt

- 🌐 **Cửa hàng thời trang (Client)**: [http://localhost:5000/index.html](http://localhost:5000/index.html) hoặc [http://localhost:5000/](http://localhost:5000/)
- 🛍️ **Trang sản phẩm**: [http://localhost:5000/products.html](http://localhost:5000/products.html)
- 🛒 **Trang giỏ hàng**: [http://localhost:5000/cart.html](http://localhost:5000/cart.html)
- 💳 **Trang thanh toán**: [http://localhost:5000/checkout.html](http://localhost:5000/checkout.html)
- 🚚 **Tra cứu đơn hàng**: [http://localhost:5000/order-tracking.html](http://localhost:5000/order-tracking.html)
- ⚙️ **Cổng Quản Trị Viên (Admin Portal)**: [http://localhost:5000/admin](http://localhost:5000/admin) hoặc [http://localhost:5000/admin.html](http://localhost:5000/admin.html)

---

## 🔑 THÔNG TIN TÀI KHOẢN QUẢN TRỊ VIÊN

- **Tài khoản**: `admin`
- **Mật khẩu**: `admin123`
- **Cấu hình**: Xem tại tệp `backend/.env`
