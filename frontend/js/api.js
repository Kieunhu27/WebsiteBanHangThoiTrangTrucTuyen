// ============================================================
// API Service - Tập trung quản lý kết nối với Backend API
// ============================================================

const API_BASE = 'http://localhost:5000/api';

// Helper: Gọi API với error handling
async function apiCall(endpoint, options = {}) {
  const adminToken = localStorage.getItem('adminToken');
  const customerToken = localStorage.getItem('customerToken');
  const headers = { 'Content-Type': 'application/json', ...options.headers };

  if (endpoint.includes('/customer/')) {
    if (customerToken) headers['Authorization'] = `Bearer ${customerToken}`;
  } else if (adminToken) {
    headers['Authorization'] = `Bearer ${adminToken}`;
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
    const data = await response.json();
    if (!response.ok) throw { status: response.status, message: data.message || 'Lỗi không xác định' };
    return data;
  } catch (error) {
    if (error.status) throw error;
    throw { status: 0, message: 'Không thể kết nối tới máy chủ. Vui lòng kiểm tra backend.' };
  }
}

// ===== Danh mục =====
const DanhMucAPI = {
  getAll: () => apiCall('/danhmuc'),
  getById: (id) => apiCall(`/danhmuc/${id}`),
  create: (data) => apiCall('/danhmuc', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => apiCall(`/danhmuc/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => apiCall(`/danhmuc/${id}`, { method: 'DELETE' })
};

// ===== Sản phẩm =====
const SanPhamAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/sanpham?${query}`);
  },
  getById: (id) => apiCall(`/sanpham/${id}`),
  getNoiBat: () => apiCall('/sanpham/noibat'),
  getMoi: () => apiCall('/sanpham/moi'),
  create: (data) => apiCall('/sanpham', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => apiCall(`/sanpham/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => apiCall(`/sanpham/${id}`, { method: 'DELETE' })
};

// ===== Đơn hàng =====
const DonHangAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/donhang?${query}`);
  },
  getById: (id) => apiCall(`/donhang/${id}`),
  lookup: (searchQuery) => apiCall(`/donhang/tracking/lookup?query=${encodeURIComponent(searchQuery)}`),
  getByKhachHang: (khachHangId) => apiCall(`/donhang/khachhang/${khachHangId}`),
  create: (data) => apiCall('/donhang', { method: 'POST', body: JSON.stringify(data) }),
  updateTrangThai: (id, trang_thai) => apiCall(`/donhang/${id}/trangthai`, { method: 'PATCH', body: JSON.stringify({ trang_thai }) }),
  cancel: (id, ly_do = '') => apiCall(`/donhang/${id}/cancel`, { method: 'PATCH', body: JSON.stringify({ ly_do }) })
};

// ===== Khách hàng =====
const KhachHangAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/khachhang?${query}`);
  },
  getById: (id) => apiCall(`/khachhang/${id}`),
  findByEmail: (email) => apiCall(`/khachhang/search?email=${encodeURIComponent(email)}`),
  create: (data) => apiCall('/khachhang', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => apiCall(`/khachhang/${id}`, { method: 'PUT', body: JSON.stringify(data) })
};

// ===== Đánh giá =====
const DanhGiaAPI = {
  getBySanPham: (sanPhamId) => apiCall(`/danhgia/sanpham/${sanPhamId}`),
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/danhgia?${query}`);
  },
  create: (data) => apiCall('/danhgia', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id) => apiCall(`/danhgia/${id}`, { method: 'DELETE' })
};

// ===== Khuyến mãi =====
const KhuyenMaiAPI = {
  getAll: () => apiCall('/khuyenmai'),
  check: (ma) => apiCall(`/khuyenmai/check/${ma}`),
  create: (data) => apiCall('/khuyenmai', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => apiCall(`/khuyenmai/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => apiCall(`/khuyenmai/${id}`, { method: 'DELETE' })
};

// ===== Thống kê =====
const ThongKeAPI = {
  getDashboard: () => apiCall('/thongke/dashboard'),
  getDoanhThu: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/thongke/doanhthu?${query}`);
  },
  getSanPhamTheoDanhMuc: () => apiCall('/thongke/sanpham-theo-danhmuc'),
  getThongKeDanhGia: () => apiCall('/thongke/danhgia')
};

// ===== Auth Quản trị viên (Admin) =====
const AuthAPI = {
  login: (username, password) => apiCall('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  verify: () => apiCall('/auth/verify')
};

// ===== Auth Khách hàng (Customer) =====
const CustomerAuthAPI = {
  login: (identifier, password) => apiCall('/auth/customer/login', { method: 'POST', body: JSON.stringify({ identifier, password }) }),
  register: (data) => apiCall('/auth/customer/register', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => apiCall('/auth/customer/me'),
  updateProfile: (data) => apiCall('/auth/customer/profile', { method: 'PUT', body: JSON.stringify(data) })
};

// Session Helper Khách hàng
const CustomerSession = {
  get() {
    try {
      const data = localStorage.getItem('customerInfo');
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },
  getToken() {
    return localStorage.getItem('customerToken') || null;
  },
  set(token, customer) {
    localStorage.setItem('customerToken', token);
    localStorage.setItem('customerInfo', JSON.stringify(customer));
  },
  clear() {
    localStorage.removeItem('customerToken');
    localStorage.removeItem('customerInfo');
  },
  isLoggedIn() {
    return !!this.getToken() && !!this.get();
  }
};

// ===== Chatbot AI Stylist =====
const ChatbotAPI = {
  sendMessage: (message) => apiCall('/chatbot/message', {
    method: 'POST',
    body: JSON.stringify({ message })
  })
};
window.ChatbotAPI = ChatbotAPI;
