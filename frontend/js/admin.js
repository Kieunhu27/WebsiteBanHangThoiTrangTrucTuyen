// ============================================================
// VELOUR Admin Dashboard Controller
// ============================================================

let currentTab = 'dashboard';
let categoriesCache = [];
let allProductsCache = [];
let allOrdersCache = [];
let allCustomersCache = [];
let revenueChartInstance = null;
let categoryChartInstance = null;
let editingProductId = null;
let editingCategoryId = null;

// ================= AUTHENTICATION =================
async function checkAuth() {
  const token = localStorage.getItem('adminToken');
  const overlay = document.getElementById('login-modal-overlay');
  const app = document.getElementById('admin-app');

  if (!token) {
    overlay.style.display = 'flex';
    app.style.display = 'none';
    return false;
  }

  try {
    const res = await AuthAPI.verify();
    if (res.success && res.data) {
      overlay.style.display = 'none';
      app.style.display = 'grid';
      document.getElementById('admin-user-display').textContent = res.data.ho_ten || res.data.username;
      initDashboard();
      return true;
    }
  } catch (err) {
    localStorage.removeItem('adminToken');
    overlay.style.display = 'flex';
    app.style.display = 'none';
    showToast('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại', 'warning');
    return false;
  }
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const user = document.getElementById('admin-user').value.trim();
  const pass = document.getElementById('admin-pass').value.trim();
  const btn = document.getElementById('btn-login-submit');

  btn.disabled = true;
  btn.textContent = 'Đang đăng nhập...';

  try {
    const res = await AuthAPI.login(user, pass);
    const token = res.token || (res.data && res.data.token);
    if (res.success && token) {
      localStorage.setItem('adminToken', token);
      showToast('Đăng nhập Admin thành công!', 'success');
      document.getElementById('login-modal-overlay').style.display = 'none';
      document.getElementById('admin-app').style.display = 'grid';
      const adminName = (res.data && (res.data.ho_ten || res.data.username)) || (res.admin && res.admin.ho_ten) || user;
      document.getElementById('admin-user-display').textContent = adminName;
      initDashboard();
    } else {
      showToast(res.message || 'Sai tài khoản hoặc mật khẩu', 'error');
    }
  } catch (err) {
    showToast(err.message || 'Lỗi kết nối tới máy chủ', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Đăng nhập vào Portal`;
  }
}

function fillSampleAdmin() {
  const userInput = document.getElementById('admin-user');
  const passInput = document.getElementById('admin-pass');
  if (userInput) userInput.value = 'admin';
  if (passInput) passInput.value = 'admin123';
}

function handleAdminLogout() {
  showConfirmDialog({
    title: 'Xác nhận Đăng xuất',
    message: 'Bạn có chắc chắn muốn đăng xuất khỏi Cổng Quản trị viên không?',
    confirmText: 'Đăng xuất',
    cancelText: 'Hủy bỏ',
    onConfirm: () => {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      showToast('Đã đăng xuất tài khoản quản trị. Đang chuyển về trang chủ...', 'info');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 600);
    }
  });
}

// ================= TABS SWITCHING =================
function switchTab(tabName, linkElement) {
  currentTab = tabName;

  // Update sidebar active link
  document.querySelectorAll('.sidebar-link').forEach(link => link.classList.remove('active'));
  if (linkElement) {
    linkElement.classList.add('active');
  } else {
    const activeLink = document.querySelector(`.sidebar-link[href="#${tabName}"]`);
    if (activeLink) activeLink.classList.add('active');
  }

  // Update sections
  document.querySelectorAll('.admin-tab-content').forEach(sec => sec.style.display = 'none');
  const targetSection = document.getElementById(`tab-${tabName}`);
  if (targetSection) targetSection.style.display = 'block';

  // Update title
  const titles = {
    dashboard: 'Tổng quan Dashboard',
    products: 'Quản lý Sản phẩm',
    orders: 'Quản lý Đơn hàng',
    categories: 'Quản lý Danh mục',
    customers: 'Quản lý Khách hàng',
    promotions: 'Quản lý Khuyến mãi'
  };
  document.getElementById('page-title').textContent = titles[tabName] || 'Admin Portal';

  // Load tab data
  if (tabName === 'dashboard') loadDashboardData();
  else if (tabName === 'products') loadProductsData();
  else if (tabName === 'orders') loadOrdersData();
  else if (tabName === 'categories') loadCategoriesData();
  else if (tabName === 'customers') loadCustomersData();
  else if (tabName === 'promotions') loadPromotionsData();
}

// ================= TAB 1: DASHBOARD =================
async function initDashboard() {
  await loadCategoriesCache();
  loadDashboardData();
}

async function loadCategoriesCache() {
  try {
    const res = await DanhMucAPI.getAll();
    if (res.success && res.data) {
      categoriesCache = res.data;
      // Populate categories select filters
      const filterSelect = document.getElementById('product-cat-filter');
      const formSelect = document.getElementById('sp-danhmuc');
      if (filterSelect) {
        filterSelect.innerHTML = '<option value="">Tất cả danh mục</option>' +
          categoriesCache.map(c => `<option value="${c._id}">${c.ten_danh_muc}</option>`).join('');
      }
      if (formSelect) {
        formSelect.innerHTML = categoriesCache.map(c => `<option value="${c._id}">${c.ten_danh_muc}</option>`).join('');
      }
    }
  } catch (err) {
    console.error('Lỗi tải danh mục:', err);
  }
}

async function loadDashboardData() {
  try {
    const res = await ThongKeAPI.getDashboard();
    if (!res.success || !res.data) return;

    const { tong_quan, san_pham_sap_het_hang, doanh_thu_theo_thang, don_hang_gan_day, top_san_pham_ban_chay } = res.data;

    // KPI Cards
    document.getElementById('kpi-revenue').textContent = formatVND(tong_quan.doanh_thu_da_giao);
    document.getElementById('kpi-orders').textContent = tong_quan.tong_don_hang;
    document.getElementById('kpi-pending').textContent = tong_quan.don_cho_xu_ly;
    document.getElementById('kpi-products').textContent = tong_quan.tong_san_pham;
    document.getElementById('kpi-customers').textContent = tong_quan.tong_khach_hang;

    // Charts
    renderRevenueChart(doanh_thu_theo_thang || []);
    loadCategoryChart();

    // Recent orders
    const recentTbody = document.getElementById('dashboard-recent-orders');
    if (!don_hang_gan_day || don_hang_gan_day.length === 0) {
      recentTbody.innerHTML = '<tr><td colspan="5" class="text-center">Chưa có đơn hàng nào</td></tr>';
    } else {
      recentTbody.innerHTML = don_hang_gan_day.map(dh => `
        <tr>
          <td><strong style="color:var(--accent);">${dh._id}</strong></td>
          <td>${dh.khach_hang ? dh.khach_hang.ho_ten : 'Khách lẻ'}</td>
          <td>${dh.ngay_dat ? new Date(dh.ngay_dat).toLocaleDateString('vi-VN') : '-'}</td>
          <td class="font-bold">${formatVND(dh.tong_tien)}</td>
          <td>${getStatusBadge(dh.trang_thai)}</td>
        </tr>
      `).join('');
    }

    // Low stock
    const lowStockTbody = document.getElementById('dashboard-low-stock');
    if (!san_pham_sap_het_hang || san_pham_sap_het_hang.length === 0) {
      lowStockTbody.innerHTML = '<tr><td colspan="2" class="text-center text-success">Tất cả sản phẩm đều đủ hàng</td></tr>';
    } else {
      lowStockTbody.innerHTML = san_pham_sap_het_hang.map(sp => `
        <tr>
          <td><strong>${sp.ten_sanpham}</strong> (${sp._id})</td>
          <td class="text-right"><span class="badge badge-danger">${sp.min_ton_kho} cái</span></td>
        </tr>
      `).join('');
    }

    // Top selling
    const topTbody = document.getElementById('dashboard-top-selling');
    if (!top_san_pham_ban_chay || top_san_pham_ban_chay.length === 0) {
      topTbody.innerHTML = '<tr><td colspan="2" class="text-center">Chưa có số liệu bán chạy</td></tr>';
    } else {
      topTbody.innerHTML = top_san_pham_ban_chay.map(sp => `
        <tr>
          <td>${sp.ten_sanpham}</td>
          <td class="text-right font-bold" style="color:var(--accent);">${sp.tong_so_luong}</td>
        </tr>
      `).join('');
    }

  } catch (err) {
    console.error('Lỗi load dashboard:', err);
  }
}

function renderRevenueChart(monthlyData) {
  const ctx = document.getElementById('revenueChart');
  if (!ctx) return;

  if (revenueChartInstance) revenueChartInstance.destroy();

  const labels = monthlyData.map(m => `Tháng ${m._id.thang}/${m._id.nam}`);
  const data = monthlyData.map(m => m.doanh_thu);

  revenueChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels.length > 0 ? labels : ['Tháng 1', 'Tháng 2', 'Tháng 3'],
      datasets: [{
        label: 'Doanh thu (VNĐ)',
        data: data.length > 0 ? data : [0, 0, 0],
        backgroundColor: '#C9A46A',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (v) => v >= 1000000 ? (v / 1000000) + 'M' : v
          }
        }
      }
    }
  });
}

async function loadCategoryChart() {
  const ctx = document.getElementById('categoryChart');
  if (!ctx) return;

  try {
    const res = await ThongKeAPI.getSanPhamTheoDanhMuc();
    if (!res.success || !res.data) return;

    if (categoryChartInstance) categoryChartInstance.destroy();

    const labels = res.data.map(d => d.ten_danh_muc || d._id);
    const data = res.data.map(d => d.so_san_pham);

    categoryChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: [
            '#C9A46A', '#111111', '#4A5568', '#E2E8F0',
            '#319795', '#D69E2E', '#E53E3E', '#805AD5'
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
        }
      }
    });
  } catch (err) {
    console.error('Lỗi category chart:', err);
  }
}

// ================= TAB 2: PRODUCTS =================
async function loadProductsData() {
  const tbody = document.getElementById('products-table-body');
  tbody.innerHTML = '<tr><td colspan="8" class="text-center">Đang tải danh sách sản phẩm...</td></tr>';

  try {
    const res = await SanPhamAPI.getAll({ limit: 100 });
    if (res.success && res.data) {
      allProductsCache = res.data;
      renderProductsTable(allProductsCache);
    }
  } catch (err) {
    try {
      const localRes = await fetch('../database/sanpham_QuanLyBanQuanAo.json');
      allProductsCache = await localRes.json();
      renderProductsTable(allProductsCache);
    } catch (fallbackErr) {
      tbody.innerHTML = `<tr><td colspan="8" class="text-center text-danger">Lỗi: ${err.message}</td></tr>`;
    }
  }
}

function renderProductsTable(products) {
  const tbody = document.getElementById('products-table-body');
  if (!products || products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="text-center">Không tìm thấy sản phẩm nào</td></tr>';
    return;
  }

  tbody.innerHTML = products.map(sp => {
    const cat = categoriesCache.find(c => c._id === sp.danhmuc_id);
    const catName = cat ? cat.ten_danh_muc : sp.danhmuc_id;
    const totalStock = (sp.bien_the || []).reduce((sum, bt) => sum + (bt.ton_kho || 0), 0);
    const variantsDesc = (sp.bien_the || []).map(b => `${b.mau}/${b.size}:${b.ton_kho}`).join(', ');

    return `
      <tr>
        <td>
          <img src="${getProductImage(sp._id)}" alt="" style="width:40px; height:50px; object-fit:cover; border-radius:4px;"
               onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80'">
        </td>
        <td><strong>${sp._id}</strong></td>
        <td>
          <strong>${sp.ten_sanpham}</strong>
          <div style="font-size:11px; color:var(--text-muted);">${sp.mo_ta ? sp.mo_ta.substring(0, 40) + '...' : ''}</div>
        </td>
        <td>${catName}</td>
        <td class="font-bold" style="color:var(--accent);">${formatVND(sp.gia_ban)}</td>
        <td>
          <div><strong>${totalStock}</strong> cái</div>
          <div style="font-size:11px; color:var(--text-muted); max-width:200px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${variantsDesc}
          </div>
        </td>
        <td>${getProductStatusBadge(sp.trang_thai)}</td>
        <td class="text-right">
          <div style="display:flex; gap:6px; justify-content:flex-end;">
            <button class="action-btn edit" onclick="openEditProduct('${sp._id}')">Sửa</button>
            <button class="action-btn delete" onclick="deleteProduct('${sp._id}')">Xóa</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function filterProducts() {
  const search = document.getElementById('product-search-input').value.toLowerCase().trim();
  const cat = document.getElementById('product-cat-filter').value;
  const status = document.getElementById('product-status-filter').value;

  const filtered = allProductsCache.filter(sp => {
    const matchSearch = !search || sp.ten_sanpham.toLowerCase().includes(search) || sp._id.toLowerCase().includes(search);
    const matchCat = !cat || sp.danhmuc_id === cat;
    const matchStatus = !status || sp.trang_thai === status;
    return matchSearch && matchCat && matchStatus;
  });

  renderProductsTable(filtered);
}

function openProductModal() {
  editingProductId = null;
  document.getElementById('product-modal-title').textContent = 'Thêm sản phẩm mới';
  document.getElementById('product-form').reset();
  document.getElementById('sp-id').disabled = false;
  document.getElementById('variants-container').innerHTML = '';
  
  // Mặc định cho 1 variant mẫu
  addVariantRow('M', 'Đen', 20);
  addVariantRow('L', 'Đen', 20);

  document.getElementById('product-modal').classList.add('open');
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('open');
}

function addVariantRow(size = 'M', mau = 'Trắng', ton_kho = 10) {
  const container = document.getElementById('variants-container');
  const div = document.createElement('div');
  div.className = 'variant-row';
  div.innerHTML = `
    <input type="text" class="form-input var-size" placeholder="Size (S, M, L, XL)" value="${size}" required>
    <input type="text" class="form-input var-mau" placeholder="Màu sắc (Đen, Trắng, Be)" value="${mau}" required>
    <input type="number" class="form-input var-ton" placeholder="Tồn kho" value="${ton_kho}" min="0" required>
    <button type="button" class="action-btn delete" onclick="this.parentElement.remove()">✕</button>
  `;
  container.appendChild(div);
}

function openEditProduct(id) {
  const sp = allProductsCache.find(p => p._id === id);
  if (!sp) return;

  editingProductId = id;
  document.getElementById('product-modal-title').textContent = `Sửa sản phẩm: ${sp.ten_sanpham}`;
  document.getElementById('sp-id').value = sp._id;
  document.getElementById('sp-id').disabled = true;
  document.getElementById('sp-danhmuc').value = sp.danhmuc_id;
  document.getElementById('sp-ten').value = sp.ten_sanpham;
  document.getElementById('sp-gia').value = sp.gia_ban;
  document.getElementById('sp-trangthai').value = sp.trang_thai || 'Đang bán';
  document.getElementById('sp-mota').value = sp.mo_ta || '';

  const container = document.getElementById('variants-container');
  container.innerHTML = '';
  (sp.bien_the || []).forEach(b => {
    addVariantRow(b.size, b.mau, b.ton_kho);
  });

  document.getElementById('product-modal').classList.add('open');
}

async function handleSaveProduct(e) {
  e.preventDefault();

  const id = document.getElementById('sp-id').value.trim();
  const danhmuc_id = document.getElementById('sp-danhmuc').value;
  const ten_sanpham = document.getElementById('sp-ten').value.trim();
  const gia_ban = Number(document.getElementById('sp-gia').value);
  const trang_thai = document.getElementById('sp-trangthai').value;
  const mo_ta = document.getElementById('sp-mota').value.trim();

  if (!ten_sanpham || ten_sanpham.length < 2) {
    showToast('Tên sản phẩm phải có ít nhất 2 ký tự', 'warning');
    return;
  }

  if (isNaN(gia_ban) || gia_ban <= 0) {
    showToast('Giá bán sản phẩm phải lớn hơn 0', 'warning');
    return;
  }

  // Biến thể
  const varRows = document.querySelectorAll('#variants-container .variant-row');
  const bien_the = [];
  for (const row of varRows) {
    const size = row.querySelector('.var-size').value.trim();
    const mau = row.querySelector('.var-mau').value.trim();
    const ton_kho = Number(row.querySelector('.var-ton').value);
    if (!size || !mau) {
      showToast('Vui lòng nhập đầy đủ Size và Màu cho từng biến thể', 'warning');
      return;
    }
    if (isNaN(ton_kho) || ton_kho < 0) {
      showToast('Số lượng tồn kho không được là số âm', 'warning');
      return;
    }
    bien_the.push({ size, mau, ton_kho });
  }

  if (bien_the.length === 0) {
    showToast('Vui lòng thêm ít nhất một biến thể (size, màu, tồn kho)', 'warning');
    return;
  }

  const payload = {
    _id: id,
    danhmuc_id,
    ten_sanpham,
    gia_ban,
    trang_thai,
    mo_ta,
    bien_the
  };

  try {
    if (editingProductId) {
      await SanPhamAPI.update(editingProductId, payload);
      showToast('Cập nhật sản phẩm thành công!', 'success');
    } else {
      await SanPhamAPI.create(payload);
      showToast('Thêm sản phẩm thành công!', 'success');
    }
    closeProductModal();
    loadProductsData();
  } catch (err) {
    showToast(err.message || 'Lỗi khi lưu sản phẩm', 'error');
  }
}

async function deleteProduct(id) {
  showConfirmDialog({
    title: 'Xóa sản phẩm',
    message: `Bạn có chắc chắn muốn xóa sản phẩm ${id} không? Thao tác này không thể hoàn tác.`,
    confirmText: 'Xóa sản phẩm',
    cancelText: 'Hủy bỏ',
    onConfirm: async () => {
      try {
        await SanPhamAPI.delete(id);
        showToast('Đã xóa sản phẩm thành công', 'success');
        loadProductsData();
      } catch (err) {
        showToast(err.message || 'Lỗi khi xóa sản phẩm', 'error');
      }
    }
  });
}

// ================= TAB 3: ORDERS =================
async function loadOrdersData() {
  const tbody = document.getElementById('orders-table-body');
  tbody.innerHTML = '<tr><td colspan="8" class="text-center">Đang tải danh sách đơn hàng...</td></tr>';

  try {
    const res = await DonHangAPI.getAll({ limit: 100 });
    if (res.success && res.data) {
      allOrdersCache = res.data;
      renderOrdersTable(allOrdersCache);
    }
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center text-danger">Lỗi: ${err.message}</td></tr>`;
  }
}

function renderOrdersTable(orders) {
  const tbody = document.getElementById('orders-table-body');
  if (!orders || orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="text-center">Không có đơn hàng nào</td></tr>';
    return;
  }

  tbody.innerHTML = orders.map(dh => {
    const itemCount = (dh.chi_tiet || []).reduce((sum, item) => sum + (item.so_luong || 0), 0);
    const customerName = dh.ten_nguoi_nhan || (dh.khach_hang ? dh.khach_hang.ho_ten : 'Khách lẻ');
    const phone = dh.so_dien_thoai_nhan || (dh.khach_hang ? dh.khach_hang.so_dien_thoai : '-');
    const date = dh.ngay_dat ? new Date(dh.ngay_dat).toLocaleString('vi-VN') : '-';

    return `
      <tr>
        <td><strong style="color:var(--accent); font-size:15px;">${dh._id}</strong></td>
        <td><strong>${customerName}</strong></td>
        <td>${phone}</td>
        <td>${date}</td>
        <td>${itemCount} sp</td>
        <td class="font-bold">${formatVND(dh.tong_tien)}</td>
        <td>
          <select class="status-select" onchange="changeOrderStatus('${dh._id}', this.value)" style="${getStatusColorStyle(dh.trang_thai)}">
            <option value="Chờ xác nhận" ${dh.trang_thai === 'Chờ xác nhận' ? 'selected' : ''}>Chờ xác nhận</option>
            <option value="Đang giao" ${dh.trang_thai === 'Đang giao' ? 'selected' : ''}>Đang giao</option>
            <option value="Đã giao" ${dh.trang_thai === 'Đã giao' ? 'selected' : ''}>Đã giao</option>
            <option value="Đã hủy" ${dh.trang_thai === 'Đã hủy' ? 'selected' : ''}>Đã hủy</option>
          </select>
        </td>
        <td class="text-right">
          <button class="action-btn view" onclick="openOrderDetail('${dh._id}')">Chi tiết</button>
        </td>
      </tr>
    `;
  }).join('');
}

function filterOrders() {
  const search = document.getElementById('order-search-input').value.toLowerCase().trim();
  const status = document.getElementById('order-status-filter').value;

  const filtered = allOrdersCache.filter(dh => {
    const matchSearch = !search || dh._id.toLowerCase().includes(search);
    const matchStatus = !status || dh.trang_thai === status;
    return matchSearch && matchStatus;
  });

  renderOrdersTable(filtered);
}

async function changeOrderStatus(id, newStatus) {
  try {
    const res = await DonHangAPI.updateTrangThai(id, newStatus);
    if (res.success) {
      showToast(`Đã chuyển đơn ${id} sang "${newStatus}"`, 'success');
      loadOrdersData();
    }
  } catch (err) {
    showToast(err.message || 'Lỗi cập nhật trạng thái', 'error');
  }
}

async function openOrderDetail(id) {
  try {
    const res = await DonHangAPI.getById(id);
    if (!res.success || !res.data) return;

    const dh = res.data;
    document.getElementById('order-detail-title').textContent = `Chi tiết đơn hàng #${dh._id}`;

    const itemsHtml = (dh.chi_tiet || []).map(item => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border);">
        <div style="display:flex; gap:10px; align-items:center;">
          <img src="${getProductImage(item.sanpham_id)}" style="width:40px; height:50px; object-fit:cover; border-radius:4px;"
               onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80'">
          <div>
            <div style="font-weight:600; font-size:14px;">${item.ten_sanpham}</div>
            <div style="font-size:12px; color:var(--text-muted);">${item.so_luong} × ${formatVND(item.don_gia)}</div>
          </div>
        </div>
        <div class="font-bold">${formatVND(item.thanh_tien)}</div>
      </div>
    `).join('');

    document.getElementById('order-detail-content').innerHTML = `
      <div style="font-size:14px; margin-bottom:16px;">
        <div style="margin-bottom:8px;"><strong>Khách hàng:</strong> ${dh.ten_nguoi_nhan || (dh.khach_hang ? dh.khach_hang.ho_ten : 'Khách lẻ')}</div>
        <div style="margin-bottom:8px;"><strong>Số điện thoại:</strong> ${dh.so_dien_thoai_nhan || (dh.khach_hang ? dh.khach_hang.so_dien_thoai : '-')}</div>
        <div style="margin-bottom:8px;"><strong>Địa chỉ giao hàng:</strong> ${dh.dia_chi_giao || (dh.khach_hang ? dh.khach_hang.dia_chi : '-')}</div>
        <div style="margin-bottom:8px;"><strong>Ngày đặt:</strong> ${dh.ngay_dat ? new Date(dh.ngay_dat).toLocaleString('vi-VN') : '-'}</div>
        <div style="margin-bottom:8px;"><strong>Trạng thái:</strong> ${getStatusBadge(dh.trang_thai)}</div>
      </div>

      <h4 style="font-size:15px; font-weight:700; margin-bottom:10px; border-top:1px solid var(--border); padding-top:14px;">Danh sách sản phẩm:</h4>
      <div style="max-height:240px; overflow-y:auto; margin-bottom:16px;">
        ${itemsHtml}
      </div>

      <div style="border-top:1.5px solid var(--black); padding-top:12px; display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:16px; font-weight:700;">Tổng tiền thanh toán:</span>
        <span style="font-size:20px; font-weight:700; color:var(--accent);">${formatVND(dh.tong_tien)}</span>
      </div>
    `;

    document.getElementById('order-detail-modal').classList.add('open');
  } catch (err) {
    showToast('Không thể tải chi tiết đơn hàng', 'error');
  }
}

function closeOrderDetailModal() {
  document.getElementById('order-detail-modal').classList.remove('open');
}

// ================= TAB 4: CATEGORIES =================
async function loadCategoriesData() {
  const tbody = document.getElementById('categories-table-body');
  tbody.innerHTML = '<tr><td colspan="4" class="text-center">Đang tải danh mục...</td></tr>';

  try {
    const res = await DanhMucAPI.getAll();
    if (res.success && res.data) {
      categoriesCache = res.data;
      renderCategoriesTable(categoriesCache);
    }
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="4" class="text-center text-danger">Lỗi: ${err.message}</td></tr>`;
  }
}

function renderCategoriesTable(categories) {
  const tbody = document.getElementById('categories-table-body');
  if (!categories || categories.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="text-center">Chưa có danh mục nào</td></tr>';
    return;
  }

  tbody.innerHTML = categories.map(cat => `
    <tr>
      <td><strong>${cat._id}</strong></td>
      <td class="font-bold">${cat.ten_danh_muc}</td>
      <td>${cat.mo_ta || '-'}</td>
      <td class="text-right">
        <div style="display:flex; gap:6px; justify-content:flex-end;">
          <button class="action-btn edit" onclick="openEditCategory('${cat._id}')">Sửa</button>
          <button class="action-btn delete" onclick="deleteCategory('${cat._id}')">Xóa</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openCategoryModal() {
  editingCategoryId = null;
  document.getElementById('cat-modal-title').textContent = 'Thêm danh mục mới';
  document.getElementById('category-form').reset();
  document.getElementById('cat-id').disabled = false;
  document.getElementById('category-modal').classList.add('open');
}

function closeCategoryModal() {
  document.getElementById('category-modal').classList.remove('open');
}

function openEditCategory(id) {
  const cat = categoriesCache.find(c => c._id === id);
  if (!cat) return;

  editingCategoryId = id;
  document.getElementById('cat-modal-title').textContent = `Sửa danh mục: ${cat.ten_danh_muc}`;
  document.getElementById('cat-id').value = cat._id;
  document.getElementById('cat-id').disabled = true;
  document.getElementById('cat-ten').value = cat.ten_danh_muc;
  document.getElementById('cat-mota').value = cat.mo_ta || '';
  document.getElementById('category-modal').classList.add('open');
}

async function handleSaveCategory(e) {
  e.preventDefault();
  const id = document.getElementById('cat-id').value.trim();
  const ten = document.getElementById('cat-ten').value.trim();
  const mo_ta = document.getElementById('cat-mota').value.trim();

  try {
    if (editingCategoryId) {
      await DanhMucAPI.update(editingCategoryId, { ten_danh_muc: ten, mo_ta });
      showToast('Cập nhật danh mục thành công!', 'success');
    } else {
      await DanhMucAPI.create({ _id: id, ten_danh_muc: ten, mo_ta });
      showToast('Tạo danh mục thành công!', 'success');
    }
    closeCategoryModal();
    loadCategoriesData();
  } catch (err) {
    showToast(err.message || 'Lỗi khi lưu danh mục', 'error');
  }
}

async function deleteCategory(id) {
  showConfirmDialog({
    title: 'Xóa danh mục',
    message: `Bạn có chắc chắn muốn xóa danh mục ${id}?`,
    confirmText: 'Xóa danh mục',
    cancelText: 'Hủy bỏ',
    onConfirm: async () => {
      try {
        await DanhMucAPI.delete(id);
        showToast('Đã xóa danh mục thành công', 'success');
        loadCategoriesData();
      } catch (err) {
        showToast(err.message || 'Lỗi khi xóa danh mục', 'error');
      }
    }
  });
}

// ================= TAB 5: CUSTOMERS =================
async function loadCustomersData() {
  const tbody = document.getElementById('customers-table-body');
  tbody.innerHTML = '<tr><td colspan="7" class="text-center">Đang tải danh sách khách hàng...</td></tr>';

  try {
    const res = await KhachHangAPI.getAll({ limit: 100 });
    if (res.success && res.data) {
      allCustomersCache = res.data;
      renderCustomersTable(allCustomersCache);
    }
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-danger">Lỗi: ${err.message}</td></tr>`;
  }
}

function renderCustomersTable(customers) {
  const tbody = document.getElementById('customers-table-body');
  if (!customers || customers.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center">Không tìm thấy khách hàng nào</td></tr>';
    return;
  }

  tbody.innerHTML = customers.map(kh => `
    <tr>
      <td><strong>${kh._id}</strong></td>
      <td class="font-bold">${kh.ho_ten}</td>
      <td>${kh.email}</td>
      <td>${kh.so_dien_thoai}</td>
      <td style="max-width:240px; font-size:13px;">${kh.dia_chi}</td>
      <td>${getMemberBadge(kh.hang_tv)}</td>
      <td class="text-right">
        <button class="action-btn view" onclick="viewCustomerOrders('${kh._id}')">Lịch sử ĐH</button>
      </td>
    </tr>
  `).join('');
}

function filterCustomers() {
  const q = document.getElementById('customer-search-input').value.toLowerCase().trim();
  const filtered = allCustomersCache.filter(kh =>
    !q || kh.ho_ten.toLowerCase().includes(q) || kh.email.toLowerCase().includes(q) || kh.so_dien_thoai.includes(q)
  );
  renderCustomersTable(filtered);
}

async function viewCustomerOrders(khId) {
  try {
    const res = await KhachHangAPI.getById(khId);
    if (!res.success || !res.data) return;
    const kh = res.data;

    let ordersHtml = '';
    if (!kh.lich_su_don_hang || kh.lich_su_don_hang.length === 0) {
      ordersHtml = '<div style="padding:16px; text-align:center; color:var(--text-muted);">Khách hàng chưa có đơn hàng nào</div>';
    } else {
      ordersHtml = kh.lich_su_don_hang.map(dh => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border);">
          <div>
            <strong style="color:var(--accent);">${dh._id}</strong> - ${dh.ngay_dat ? new Date(dh.ngay_dat).toLocaleDateString('vi-VN') : '-'}
          </div>
          <div style="display:flex; gap:12px; align-items:center;">
            <span class="font-bold">${formatVND(dh.tong_tien)}</span>
            ${getStatusBadge(dh.trang_thai)}
          </div>
        </div>
      `).join('');
    }

    document.getElementById('order-detail-title').textContent = `Hồ sơ & Đơn hàng của ${kh.ho_ten}`;
    document.getElementById('order-detail-content').innerHTML = `
      <div style="margin-bottom:16px; font-size:14px;">
        <div><strong>Mã KH:</strong> ${kh._id} | <strong>Hạng:</strong> ${getMemberBadge(kh.hang_tv)}</div>
        <div><strong>Email:</strong> ${kh.email} | <strong>SĐT:</strong> ${kh.so_dien_thoai}</div>
        <div><strong>Địa chỉ:</strong> ${kh.dia_chi}</div>
      </div>
      <h4 style="font-size:15px; font-weight:700; margin-bottom:10px; border-top:1px solid var(--border); padding-top:14px;">Lịch sử đơn hàng (${kh.lich_su_don_hang ? kh.lich_su_don_hang.length : 0}):</h4>
      <div style="max-height:300px; overflow-y:auto;">
        ${ordersHtml}
      </div>
    `;

    document.getElementById('order-detail-modal').classList.add('open');
  } catch (err) {
    showToast('Lỗi xem lịch sử khách hàng', 'error');
  }
}

// ================= TAB 6: PROMOTIONS =================
async function loadPromotionsData() {
  const tbody = document.getElementById('promotions-table-body');
  tbody.innerHTML = '<tr><td colspan="7" class="text-center">Đang tải danh sách khuyến mãi...</td></tr>';

  try {
    const res = await KhuyenMaiAPI.getAll();
    if (res.success && res.data) {
      renderPromotionsTable(res.data);
    }
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-danger">Lỗi: ${err.message}</td></tr>`;
  }
}

function renderPromotionsTable(promos) {
  const tbody = document.getElementById('promotions-table-body');
  if (!promos || promos.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center">Chưa có mã khuyến mãi nào</td></tr>';
    return;
  }

  const now = new Date();

  tbody.innerHTML = promos.map(km => {
    const start = new Date(km.ngay_bat_dau);
    const end = new Date(km.ngay_ket_thuc);
    const isActive = now >= start && now <= end;

    return `
      <tr>
        <td><strong style="color:var(--accent); font-size:15px; letter-spacing:1px;">${km.ma_giam_gia}</strong></td>
        <td class="font-bold">${km.ten_chuong_trinh}</td>
        <td class="font-bold" style="color:var(--success);">- ${formatVND(km.gia_tri_giam)}</td>
        <td>${start.toLocaleDateString('vi-VN')}</td>
        <td>${end.toLocaleDateString('vi-VN')}</td>
        <td>
          <span class="badge ${isActive ? 'badge-success' : 'badge-danger'}">
            ${isActive ? 'Đang hiệu lực' : 'Đã hết hạn'}
          </span>
        </td>
        <td class="text-right">
          <button class="action-btn delete" onclick="deletePromotion('${km._id}')">Xóa</button>
        </td>
      </tr>
    `;
  }).join('');
}

function openPromoModal() {
  document.getElementById('promo-form').reset();
  document.getElementById('promo-modal').classList.add('open');
}

function closePromoModal() {
  document.getElementById('promo-modal').classList.remove('open');
}

async function handleSavePromo(e) {
  e.preventDefault();
  const _id = document.getElementById('km-id').value.trim();
  const ma_giam_gia = document.getElementById('km-code').value.trim().toUpperCase();
  const ten_chuong_trinh = document.getElementById('km-ten').value.trim();
  const gia_tri_giam = Number(document.getElementById('km-val').value);
  const ngay_bat_dau = document.getElementById('km-start').value;
  const ngay_ket_thuc = document.getElementById('km-end').value;

  try {
    await KhuyenMaiAPI.create({
      _id,
      ma_giam_gia,
      ten_chuong_trinh,
      gia_tri_giam,
      ngay_bat_dau,
      ngay_ket_thuc
    });
    showToast('Tạo khuyến mãi thành công!', 'success');
    closePromoModal();
    loadPromotionsData();
  } catch (err) {
    showToast(err.message || 'Lỗi tạo khuyến mãi', 'error');
  }
}

async function deletePromotion(id) {
  showConfirmDialog({
    title: 'Xóa mã khuyến mãi',
    message: `Bạn có chắc chắn muốn xóa khuyến mãi ${id}?`,
    confirmText: 'Xóa khuyến mãi',
    cancelText: 'Hủy bỏ',
    onConfirm: async () => {
      try {
        await KhuyenMaiAPI.delete(id);
        showToast('Đã xóa khuyến mãi thành công', 'success');
        loadPromotionsData();
      } catch (err) {
        showToast(err.message || 'Lỗi xóa khuyến mãi', 'error');
      }
    }
  });
}

// ================= HELPERS =================
function getStatusBadge(status) {
  if (status === 'Đã giao') return '<span class="badge badge-success">Đã giao</span>';
  if (status === 'Đang giao') return '<span class="badge badge-info">Đang giao</span>';
  if (status === 'Đã hủy') return '<span class="badge badge-danger">Đã hủy</span>';
  return '<span class="badge badge-warning">Chờ xác nhận</span>';
}

function getProductStatusBadge(status) {
  if (status === 'Đang bán') return '<span class="badge badge-success">Đang bán</span>';
  if (status === 'Ngừng bán') return '<span class="badge badge-danger">Ngừng bán</span>';
  return '<span class="badge badge-warning">Hết hàng</span>';
}

function getMemberBadge(rank) {
  if (rank === 'Kim Cương') return '<span class="badge badge-diamond">Kim Cương</span>';
  if (rank === 'Vàng') return '<span class="badge badge-gold">Vàng</span>';
  if (rank === 'Bạc') return '<span class="badge badge-silver">Bạc</span>';
  return '<span class="badge badge-secondary">Đồng</span>';
}

function getStatusColorStyle(status) {
  if (status === 'Đã giao') return 'background:#C6F6D5; color:#276749; border-color:#9ae6b4;';
  if (status === 'Đang giao') return 'background:#BEE3F8; color:#2A69AC; border-color:#90cdf4;';
  if (status === 'Đã hủy') return 'background:#FED7D7; color:#9B2C2C; border-color:#feb2b2;';
  return 'background:#FEFCBF; color:#975A16; border-color:#faf089;';
}

// ================= INIT =================
window.addEventListener('DOMContentLoaded', () => {
  checkAuth();
});
