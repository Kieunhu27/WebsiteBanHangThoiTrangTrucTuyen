// ============================================================
// Utilities - Hàm tiện ích dùng chung
// ============================================================

// Format tiền VND
function formatVND(amount) {
  if (amount === null || amount === undefined) return '0 ₫';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// Format ngày giờ
function formatDate(dateStr) {
  if (!dateStr) return '--';
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatDateTime(dateStr) {
  if (!dateStr) return '--';
  const d = new Date(dateStr);
  return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// Render sao đánh giá
function renderStars(rating, maxStars = 5) {
  let html = '';
  for (let i = 1; i <= maxStars; i++) {
    html += `<span class="star ${i <= Math.round(rating) ? 'filled' : ''}">★</span>`;
  }
  return html;
}

// Toast notification with clean SVGs
function showToast(message, type = 'success', duration = 3000) {
  const container = document.getElementById('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = {
    success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#48bb78" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    error: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f56565" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ecc94b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4299e1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };
  toast.innerHTML = `<span class="toast-icon" style="display:flex;align-items:center;">${icons[type] || icons.info}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

function createToastContainer() {
  const div = document.createElement('div');
  div.id = 'toast-container';
  document.body.appendChild(div);
  return div;
}

// Thông báo thêm vào giỏ hàng đẹp mắt, không làm tối mờ màn hình
function showCartSuccessToast(product, size, mau) {
  const container = document.getElementById('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = 'toast toast-cart-success';
  const imgUrl = (product && product.hinh_anh) || (typeof getProductImage === 'function' ? getProductImage(product ? product._id : '') : '');
  const pName = (product && product.ten_sanpham) || 'Sản phẩm THE C.I.U';
  
  toast.innerHTML = `
    <div class="cart-toast-inner">
      <div class="cart-toast-thumb">
        <img src="${imgUrl}" alt="${pName}" onerror="this.src='https://api.theciu.vn/img/apple-touch-icon.png'">
      </div>
      <div class="cart-toast-info">
        <div class="cart-toast-status">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          <span>Đã thêm vào giỏ hàng!</span>
        </div>
        <div class="cart-toast-title" title="${pName}">${pName}</div>
        <div class="cart-toast-meta">${size ? 'Size: ' + size : ''}${size && mau ? ' · ' : ''}${mau ? 'Màu: ' + mau : ''}</div>
      </div>
      <a href="cart.html" class="cart-toast-btn">Xem giỏ</a>
    </div>
  `;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3500);

  // Hiệu ứng nhảy số cart badge trên header
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.classList.remove('badge-pop');
    void badge.offsetWidth;
    badge.classList.add('badge-pop');
  }
}
window.showCartSuccessToast = showCartSuccessToast;

// Skeleton loading HTML
function skeletonCard() {
  return `<div class="skeleton-card">
    <div class="skeleton skeleton-img"></div>
    <div class="skeleton skeleton-text"></div>
    <div class="skeleton skeleton-text short"></div>
    <div class="skeleton skeleton-price"></div>
  </div>`;
}

function skeletonRow() {
  return `<tr><td colspan="10"><div class="skeleton skeleton-text"></div></td></tr>`;
}

// Debounce
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
}

// Tạo badge trạng thái đơn hàng
function trangThaiBadge(tt) {
  const map = {
    'Chờ xác nhận': 'badge-warning',
    'Đang giao': 'badge-info',
    'Đã giao': 'badge-success',
    'Đã hủy': 'badge-danger'
  };
  return `<span class="badge ${map[tt] || 'badge-secondary'}">${tt}</span>`;
}

// Tạo badge hạng thành viên
function hangTVBadge(hang) {
  const map = {
    'Thường': 'badge-secondary',
    'Bạc': 'badge-silver',
    'Vàng': 'badge-gold',
    'Kim cương': 'badge-diamond'
  };
  return `<span class="badge ${map[hang] || 'badge-secondary'}">${hang}</span>`;
}

// Kiểm tra điện thoại Việt Nam
function isValidPhone(phone) {
  return /^(0[35789]\d{8})$/.test(phone.replace(/\s/g, ''));
}

// Kiểm tra email
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Pagination HTML
function renderPagination(pagination, onPageChange) {
  if (!pagination || pagination.totalPages <= 1) return '';
  const { page, totalPages } = pagination;
  let html = '<div class="pagination">';
  if (page > 1) html += `<button class="page-btn" onclick="${onPageChange}(${page - 1})">‹</button>`;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 2 && i <= page + 2)) {
      html += `<button class="page-btn ${i === page ? 'active' : ''}" onclick="${onPageChange}(${i})">${i}</button>`;
    } else if (i === page - 3 || i === page + 3) {
      html += `<span class="page-dots">...</span>`;
    }
  }
  if (page < totalPages) html += `<button class="page-btn" onclick="${onPageChange}(${page + 1})">›</button>`;
  html += '</div>';
  return html;
}

// Anh sản phẩm mapping - dùng unsplash với query phù hợp
const PRODUCT_IMAGE_MAP = {
  "SP001": "https://minio.theciu.vn/theciu-beta/350/images/LytrW3BvCS3iZ1G3d93wDvAVcoN5WHkIaWDimHrX.jpg",
  "SP002": "https://minio.theciu.vn/theciu-beta/350/images/xU10TVUSoJNlbYwwEtbJkbK77yXXsPcFnPuGro9o.jpg",
  "SP003": "https://minio.theciu.vn/theciu-beta/350/images/KHpapkN35zNvqMUpl1lJx8AlYEoBZaQ3aGzJowq4.jpg",
  "SP004": "https://minio.theciu.vn/theciu-beta/350/images/7OwcXwWERC32sDihQnHsCwaRW8p2ElwtGrXsxUWk.jpg",
  "SP005": "https://minio.theciu.vn/theciu-beta/350/images/xGA2jefr50PX6lXqReigwMyyLPy9cKXsckyhqi9V.jpg",
  "SP006": "https://minio.theciu.vn/theciu-beta/350/images/xK2dNKaLz7icKoHQ4yimyYQvJglJf7pXCGA078u6.jpg",
  "SP007": "https://minio.theciu.vn/theciu-beta/350/images/YIkfM7pCxKssjeiB5r4nc4Ruqm9icwsiNYbtP0ug.jpg",
  "SP008": "https://minio.theciu.vn/theciu-beta/350/images/97XjXdG6X48THPbwBMw64HKHj2CDOfrxMBwJkpRy.png",
  "SP009": "https://minio.theciu.vn/theciu-beta/350/images/Zh1cdja0h1oyDdbvzj4NY6n2Qkzu5eun2rtuomuB.png",
  "SP010": "https://minio.theciu.vn/theciu-beta/350/images/5C2O0stDbIAvBcfAfb3wLJtW9lgTdUj48E7V0jVB.png",
  "SP011": "https://minio.theciu.vn/theciu-beta/350/images/0KiDOdPKxxOgU7wY61mK74zBSmp5otxoZXVPV3jD.png",
  "SP012": "https://minio.theciu.vn/theciu-beta/350/images/vNMZH5MtfKTv4pqW44MAaZ19Z6uj2hhdbhwQyZSv.png",
  "SP013": "https://minio.theciu.vn/theciu-beta/350/images/sVZricsYyd1Op17dxXzHUw7IKdbztmVS2pkL41ZG.png",
  "SP014": "https://minio.theciu.vn/theciu-beta/350/images/YFwxGHWhBV2gbnJjlYhMyVhrywOa7zAPbDJTHhBz.png",
  "SP015": "https://minio.theciu.vn/theciu-beta/350/images/TgzbZixC5bq6nF0ioxAOgIJRnz3Yo9C6JZHHIlsk.png",
  "SP016": "https://minio.theciu.vn/theciu-beta/350/images/r1lprnHp10bBkWIqU360C2ROoLZOzKDTIz0M2see.png",
  "SP017": "https://minio.theciu.vn/theciu-beta/350/images/mljTqncm6wc0jHHiBugfu87RgczWboXBxeMmNfKl.png",
  "SP018": "https://minio.theciu.vn/theciu-beta/350/images/cXwLUrSkJBHnvsyNWzM9s9mJfnjAbvpxmDS5Ggw9.png",
  "SP019": "https://minio.theciu.vn/theciu-beta/350/images/FtvKPEWZCuC2SJQMZ6rsBLwfHVpUsMasSgpFIAw9.png",
  "SP020": "https://minio.theciu.vn/theciu-beta/350/images/6kNpj5dCZTuTaQ6xXif8CIcSBZHKLq4oII6ZzNbd.png",
  "SP021": "https://minio.theciu.vn/theciu-beta/350/images/PgcvAPgdRCb9MmAIiILQ20WobQIIHdVqeqmdn1hX.jpg",
  "SP022": "https://minio.theciu.vn/theciu-beta/350/images/7eFA3WnRiAfSCk174jUMSPIZnMvHcssnnHO04Hpj.jpg",
  "SP023": "https://minio.theciu.vn/theciu-beta/350/images/D8yhG7hTaT5ybbvVsAFmHf1jSmazNTObO8MT7SyM.jpg",
  "SP024": "https://minio.theciu.vn/theciu-beta/350/images/4d9yA2geJdYec9hSq7qSTqn5xKlkohtbLNy24jIn.jpg",
  "SP025": "https://minio.theciu.vn/theciu-beta/350/images/lVkbp6jXPTTLFz9oHAJB9jSZXHsDjadNqYRcWY6e.jpg",
  "SP026": "https://minio.theciu.vn/theciu-beta/350/images/uv08kPN52jSBUi8um5P8ANOK5FWjklxwTmj20VZU.png",
  "SP027": "https://minio.theciu.vn/theciu-beta/350/images/JQoTn2GWXGyYRMJyRC5DHYwTUn08JJwI4Aur60QX.png",
  "SP028": "https://minio.theciu.vn/theciu-beta/350/images/YU9Lj7LddmWFaAUVP3DJi7X5Zybzz9SXta5Cqz2Y.jpg",
  "SP029": "https://minio.theciu.vn/theciu-beta/350/images/6oTK2wwXyRWcrI4Q3O71rKn7i8iV6oADCuVVuHao.jpg",
  "SP030": "https://minio.theciu.vn/theciu-beta/350/images/VxYuIjw8LQ2Brd2STW7w7t3OW2pCa3EtUPsTnwmm.jpg",
  "SP031": "https://minio.theciu.vn/theciu-beta/350/images/UslpPcoyLDMckDfUoUPZb2sAcTeeyZx7HJLqyS6F.jpg",
  "SP032": "https://minio.theciu.vn/theciu-beta/350/images/1jibMzNVKHVGE6Ugng5aoXEs8rKfQo59AOr1jX9y.jpg",
  "SP033": "https://minio.theciu.vn/theciu-beta/350/images/ADdV1JK0Hfk2yd69AlEKIcarm4ovfiACGmKXmS95.jpg",
  "SP034": "https://minio.theciu.vn/theciu-beta/350/images/HKF3VTOAhkBsOT1MygwfPSGx246MGVKpNrPPHRft.jpg",
  "SP035": "https://minio.theciu.vn/theciu-beta/350/images/Z9KgnAm9hUQ6BMmP0mWJGWaOvru6UflszE75j0fD.jpg",
  "SP036": "https://minio.theciu.vn/theciu-beta/350/images/GOdDfuQv1L6yGqcOwBw0J5HgNpFIljOULxg5GcFz.jpg",
  "SP037": "https://minio.theciu.vn/theciu-beta/350/images/8NbJDNEkwH3M7hpNoB83eLOcfWhPkMc0lArqK2E1.jpg",
  "SP038": "https://minio.theciu.vn/theciu-beta/350/images/6CWGCB3ixtVWzPnZCfDgkJNwU4j5UBZ5wkzqrSG4.jpg",
  "SP039": "https://minio.theciu.vn/theciu-beta/350/images/UW3RTamZICZNEqXNGdou7djw347mWSMViPwusTNz.jpg",
  "SP040": "https://minio.theciu.vn/theciu-beta/350/images/Z3fqkvVQbQPIJfqfyYTb5xVspK2a9fpQ2m5o5uQf.jpg",
  "SP041": "https://minio.theciu.vn/theciu-beta/350/images/iYmDbm192DJ27AByBus02xSGxO3h7D6OAMXbqPLs.jpg",
  "SP042": "https://minio.theciu.vn/theciu-beta/350/images/sKPs9OUq4YCinCHKERRj1H5zX5Qvm94ssAGEAoTl.jpg",
  "SP043": "https://minio.theciu.vn/theciu-beta/350/images/CIcmjT2MBCkxsG72VSBo4NQEdKkrWLUpOUUdtV4h.jpg",
  "SP044": "https://minio.theciu.vn/theciu-beta/350/images/3z0pPkgWDQeRkUxpoDfNPRT8rWQ2X28VEelLtCSA.jpg",
  "SP045": "https://minio.theciu.vn/theciu-beta/350/images/boZqa2ha13XNXBLr4eih7xSpTMHP8E60UydWcYk3.jpg",
  "SP046": "https://minio.theciu.vn/theciu-beta/350/images/Fx86JKpVWyWP4Cgffa3rnlqv3YITbCe0EER1L0II.png",
  "SP047": "https://minio.theciu.vn/theciu-beta/350/images/C7gjx081qaBIs6PnyozzwqOEMN5yTbosZNDyAaiz.png",
  "SP048": "https://minio.theciu.vn/theciu-beta/350/images/wJw1xkm0g6N2Wad2hPyybiVkSTON9YMDWRb6ipi6.png",
  "SP049": "https://minio.theciu.vn/theciu-beta/350/images/zxwN39wMVZ4wZkrhLoTFP3c9aMSf2YQdyFdbA21D.png",
  "SP050": "https://minio.theciu.vn/theciu-beta/350/images/g8kqVAWGlETeIeXEjdqc3DjzqQWkiNaaYr2UJn9r.png",
  "SP051": "https://minio.theciu.vn/theciu-beta/350/images/UiDuaVZV3DL8ecGl6pNw71gfrtUAdmLxEIi77dOA.png",
  "SP052": "https://minio.theciu.vn/theciu-beta/350/images/49YCv57f1VDKMwBooMEcjscv9XuiUHL3pUIqVEEa.png",
  "SP053": "https://minio.theciu.vn/theciu-beta/350/images/EdEHY7XO5V04UEuD9DPN0Fssi0BtokdZLE8UleUu.png",
  "SP054": "https://minio.theciu.vn/theciu-beta/350/images/z0PmugrENm539jj1Wmr5sSdCjZE61yKQTvF7ZE3F.png",
  "SP055": "https://minio.theciu.vn/theciu-beta/350/images/AT3VQ6Y70X5NPMQPHFTdA05oWLOFWPfoSbtr0rqA.png",
  "SP056": "https://minio.theciu.vn/theciu-beta/350/images/I4HCVbSDLrPRreXdLOnm9FrdFy8XyuUX43FPMBbx.png",
  "SP057": "https://minio.theciu.vn/theciu-beta/350/images/OYDTYkFUti13hDWAqgxgUDbwCk8JjDiN3eHn6sCs.png",
  "SP058": "https://minio.theciu.vn/theciu-beta/350/images/LCL7me6LzOXKw4kYKCbpAmWRIP2uNRsgRGsWp0i0.png",
  "SP059": "https://minio.theciu.vn/theciu-beta/350/images/hKCCgZeBRZAoJQ3Gkks7MvcFTe6SzdJaFyo5hj1q.jpg",
  "SP060": "https://minio.theciu.vn/theciu-beta/350/images/VfJCxzrKQTKruTWLcoiGGGrLnKls7S7R6elBmCtk.jpg",
  "SP061": "https://minio.theciu.vn/theciu-beta/350/images/BGvsKeoNpZgJ6IUwxnnWxPzIY9eR8tIyZiiZW4tw.jpg",
  "SP062": "https://minio.theciu.vn/theciu-beta/350/images/pIduMPEdCWxiZYjndu8k79UEveMEq2VYfAlYCQiI.jpg",
  "SP063": "https://minio.theciu.vn/theciu-beta/350/images/SetVFtK2fYWlCQZBg7CYuVcWuH9xpQLxQl8xjMC7.jpg",
  "SP064": "https://minio.theciu.vn/theciu-beta/350/images/B404Nakyj9MDBwSnSS76vTm7xP8cGfE18PK8rzm0.jpg",
  "SP065": "https://minio.theciu.vn/theciu-beta/350/images/T24oCwK2gzYlcgpkGjEFxWr85F1weWEUVWAbDkId.jpg",
  "SP066": "https://minio.theciu.vn/theciu-beta/350/images/F6uq2RZkWSGVUwvEJlGkQPVRHyUFEgRQBvauigaX.jpg",
  "SP067": "https://minio.theciu.vn/theciu-beta/350/images/Bbvm7SUmnMRur1XefoaN1Jp1oVr6KAh3clWwaHoH.jpg",
  "SP068": "https://minio.theciu.vn/theciu-beta/350/images/SqGg9xbevkLOn6fah8VlnblFBwnHCrzO2FXF12BX.jpg",
  "SP069": "https://minio.theciu.vn/theciu-beta/350/images/7Rpphcj32jXdycOmkMkru8PLX6pnH4niItTeNS1m.jpg",
  "SP070": "https://minio.theciu.vn/theciu-beta/350/images/E5Trcbs843vpmUakDFgoafLagjodLnF1C7XFRUhe.jpg",
  "SP071": "https://minio.theciu.vn/theciu-beta/350/images/aDklzOG6MasIZX9xXz451Z6qyjQXOvlA8yyS1Y0O.png",
  "SP072": "https://minio.theciu.vn/theciu-beta/350/images/hGA9ZK1yuLSfSUUKF1wuzRfiWDiW7YL6YClkkRHo.jpg",
  "SP073": "https://minio.theciu.vn/theciu-beta/350/images/j5Ujcr9cQrxFp0Hz2X7nhA6q4fP9bhng956A5ykD.png",
  "SP074": "https://minio.theciu.vn/theciu-beta/350/images/SwAFGTXW7BBAN6g7C9wP5GydFtrvBFb7XibDh3yE.jpg",
  "SP075": "https://minio.theciu.vn/theciu-beta/350/images/Zd7RPnyAP1ryFuitVhr3IHbQuoZcWyzurdLgpYEW.jpg",
  "SP076": "https://minio.theciu.vn/theciu-beta/350/images/lamvsCSKVpxEO3MegP7HOHSsAP0qSFjP44KW57GN.jpg",
  "SP077": "https://minio.theciu.vn/theciu-beta/350/images/RtoKKcT2ceCTPOk9tFtJ4gQcasAtmlTPN2xVpB0M.jpg",
  "SP078": "https://minio.theciu.vn/theciu-beta/350/images/xytyko403G7ypPYkbcpRQITLt5GVSYuOnwGIzH1R.jpg",
  "SP079": "https://minio.theciu.vn/theciu-beta/350/images/7LHPZWbPMjRVMZin1VDt4DiixxBrxxPFtitnLcJT.jpg",
  "SP080": "https://minio.theciu.vn/theciu-beta/350/images/bumA7KUtLP4vyrSTgYmF84u7wkxvYG0hoZzbQq3O.png",
  "SP081": "https://minio.theciu.vn/theciu-beta/350/images/6F2oArhu5bsTHPsZJyiHl8ZNUL0ccHcHmtytk7jH.png",
  "SP082": "https://minio.theciu.vn/theciu-beta/350/images/qIaoO3qX7ht7Lr4f1MgcdDvvPRfaB1EtKS7wqPKO.png",
  "SP083": "https://minio.theciu.vn/theciu-beta/350/images/WPYHAplnoOqrxtXtnYLvW8iiUG7rUFTc3aUGmwLc.png",
  "SP084": "https://minio.theciu.vn/theciu-beta/350/images/3tkz6xyuhUmo5630bmXoJDduEi7A7C27o1X25zkk.jpg",
  "SP085": "https://minio.theciu.vn/theciu-beta/350/images/8Q5abmLD6rmk8YvA8lij3XYnTVdqqLKmVzlS9aAP.png",
  "SP086": "https://minio.theciu.vn/theciu-beta/350/images/kpvPwn71Z0szpwjeovTON6ylHXmocUw3qT9iFlSX.png",
  "SP087": "https://minio.theciu.vn/theciu-beta/350/images/DkKNX7Re1LB6DRlryEF3fyS2SudYoFD8cWC1yXTn.png",
  "SP088": "https://minio.theciu.vn/theciu-beta/350/images/ylaRmkd6o38coAuzzv1MK95x6vzo4jxEPRLLM5nk.png",
  "SP089": "https://minio.theciu.vn/theciu-beta/350/images/9UPtpllGqY9iLReRdTJbCex6lqZEWR5QdIrd1jLz.png",
  "SP090": "https://minio.theciu.vn/theciu-beta/350/images/F9er5YIeEzJHCwpe3uwAn5ZHvguOEIsvaLfuuc49.png",
  "SP091": "https://minio.theciu.vn/theciu-beta/350/images/2sAlZWn8ZdNDm8qG09IslKSTyTt6gOtFixFR0TFT.jpg",
  "SP092": "https://minio.theciu.vn/theciu-beta/350/images/KumqFE7einjy0eHsg7FsNJ5KqpVS2iqjKZD0OxFh.jpg",
  "SP093": "https://minio.theciu.vn/theciu-beta/350/images/nBMq9ckaZvEH1V1MgGu86GPTkrncjjfJwblnkT1L.jpg",
  "SP094": "https://minio.theciu.vn/theciu-beta/350/images/Q28cRNm7091lWIe8ngIMkOuDuF0HzWhTkYKA3JM0.jpg",
  "SP095": "https://minio.theciu.vn/theciu-beta/350/images/yv89vM5TKZcDJGiz5lvS9rUXS74fy3Ih9qXFwVcy.jpg",
  "SP096": "https://minio.theciu.vn/theciu-beta/350/images/RyAYueGkHdoOz0ZPyPu6MNGmzHN1PJN7Rdzto8ia.jpg",
  "SP097": "https://minio.theciu.vn/theciu-beta/350/images/PboLk1AxfXQlDQ9G756EG5GAgoVh10c7EI3Mvgpd.jpg",
  "SP098": "https://minio.theciu.vn/theciu-beta/350/images/2oIiGq6CgPP6vqceZ3U32MxbPnwWcEy9CR0Bx8hs.png",
  "SP099": "https://minio.theciu.vn/theciu-beta/350/images/2Jv4iUIHlS9HTuTuMnTOlZZgkjGDdcppIdoeMiPS.jpg",
  "SP100": "https://minio.theciu.vn/theciu-beta/350/images/BXvus9Ahjk7f17DwHvNDvfmK18utdx2tsg8JRDPL.jpg",
  "SP101": "images/zara/SP101.jpg",
  "SP102": "images/zara/SP102.jpg",
  "SP103": "images/zara/SP103.jpg",
  "SP104": "images/zara/SP104.jpg",
  "SP105": "images/zara/SP105.jpg",
  "SP106": "images/zara/SP106.jpg",
  "SP107": "images/zara/SP107.jpg",
  "SP108": "images/zara/SP108.jpg",
  "SP109": "images/zara/SP109.jpg",
  "SP110": "images/zara/SP110.jpg",
  "SP111": "images/zara/SP111.jpg",
  "SP112": "images/zara/SP112.jpg",
  "SP113": "images/zara/SP113.jpg",
  "SP114": "images/zara/SP114.jpg",
  "SP115": "images/zara/SP115.jpg"
};

function getProductImage(spIdOrProduct, fallback = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80') {
  if (typeof spIdOrProduct === 'object' && spIdOrProduct) {
    return spIdOrProduct.hinh_anh || PRODUCT_IMAGE_MAP[spIdOrProduct._id] || fallback;
  }
  return PRODUCT_IMAGE_MAP[spIdOrProduct] || fallback;
}

// Hình ảnh danh mục phong cách thời trang cao cấp
const CATEGORY_IMAGE_MAP = {
  'DM01': 'https://minio.theciu.vn/theciu-beta/350/images/xU10TVUSoJNlbYwwEtbJkbK77yXXsPcFnPuGro9o.jpg',
  'DM02': 'https://minio.theciu.vn/theciu-beta/350/images/LytrW3BvCS3iZ1G3d93wDvAVcoN5WHkIaWDimHrX.jpg',
  'DM03': 'https://minio.theciu.vn/theciu-beta/350/images/pIduMPEdCWxiZYjndu8k79UEveMEq2VYfAlYCQiI.jpg',
  'DM04': 'https://minio.theciu.vn/theciu-beta/350/images/Me7K1kFatUP4y0XHgvntTk5shAi3GnDr6bRpfatQ.jpg',
  'DM05': 'https://minio.theciu.vn/theciu-beta/350/images/Zh1cdja0h1oyDdbvzj4NY6n2Qkzu5eun2rtuomuB.png',
  'DM06': 'https://minio.theciu.vn/theciu-beta/350/images/0KiDOdPKxxOgU7wY61mK74zBSmp5otxoZXVPV3jD.png',
  'DM07': 'https://minio.theciu.vn/theciu-beta/350/images/OYDTYkFUti13hDWAqgxgUDbwCk8JjDiN3eHn6sCs.png',
  'DM08': 'https://minio.theciu.vn/theciu-beta/350/images/I4HCVbSDLrPRreXdLOnm9FrdFy8XyuUX43FPMBbx.png'
};

function getCategoryImage(dmId, fallback = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80') {
  return CATEGORY_IMAGE_MAP[dmId] || fallback;
}

// ============================================================
// LUỒNG XÁC THỰC KHÁCH HÀNG (CUSTOMER AUTH MODAL & PROFILE)
// ============================================================
function initCustomerAuthUI() {
  // Chỉ chạy trên các trang giao diện khách hàng, bỏ qua trang admin
  if (window.location.pathname.includes('admin.html')) return;

  injectCustomerModal();
  updateHeaderUserBtn();
}

function updateHeaderUserBtn() {
  const headerActions = document.querySelector('.header-actions');
  if (!headerActions) return;

  let userBtn = document.getElementById('user-btn');
  if (!userBtn) {
    userBtn = document.createElement('button');
    userBtn.id = 'user-btn';
    userBtn.className = 'icon-btn';
    userBtn.type = 'button';
    // Chèn trước nút giỏ hàng hoặc nút đầu tiên
    const cartBtn = document.getElementById('cart-btn') || headerActions.querySelector('a[href="cart.html"]');
    if (cartBtn) {
      headerActions.insertBefore(userBtn, cartBtn);
    } else {
      headerActions.prepend(userBtn);
    }
  }

  const customer = (typeof CustomerSession !== 'undefined') ? CustomerSession.get() : null;

  if (customer && customer.ho_ten) {
    const firstName = customer.ho_ten.split(' ').pop();
    userBtn.className = 'btn btn-secondary btn-sm user-logged-btn';
    userBtn.style.display = 'inline-flex';
    userBtn.style.alignItems = 'center';
    userBtn.style.gap = '6px';
    userBtn.style.padding = '6px 12px';
    userBtn.style.borderRadius = '20px';
    userBtn.style.fontSize = '13px';
    userBtn.title = `Tài khoản: ${customer.ho_ten} (${customer.hang_tv || 'Thường'})`;
    userBtn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span>${firstName}</span>
    `;
    userBtn.onclick = () => openCustomerProfileModal();
  } else {
    userBtn.className = 'icon-btn';
    userBtn.style.display = 'inline-flex';
    userBtn.style.padding = '';
    userBtn.style.borderRadius = '';
    userBtn.title = 'Đăng nhập / Đăng ký Khách hàng';
    userBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    `;
    userBtn.onclick = () => {
      const page = window.location.pathname.split('/').pop() || 'index.html';
      if (page === 'auth.html') return;
      const redirectParam = (page !== 'index.html') ? `?redirect=${encodeURIComponent(page + window.location.search)}` : '';
      window.location.href = `auth.html${redirectParam}`;
    };
  }
}

function injectCustomerModal() {
  if (document.getElementById('customer-modal-overlay')) return;

  const modalHtml = `
    <div id="customer-modal-overlay" class="modal-overlay" style="display:none; align-items:center; justify-content:center; z-index:9999;">
      <div class="split-auth-container" style="position:relative; max-height:92vh; overflow-y:auto;">
        <button type="button" onclick="closeCustomerModal()" style="position:absolute; top:18px; right:18px; background:none; border:none; cursor:pointer; color:var(--text-muted); font-size:18px; padding:4px; z-index:10;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <!-- CỘT TRÁI: ẢNH THỜI TRANG CAO CẤP -->
        <div class="split-auth-visual" id="cust-modal-visual">
          <div class="split-auth-visual-content">
            <div class="split-auth-brand">THE C.I.U<span>.</span></div>
            <div class="split-auth-quote">"Thời trang nữ trẻ trung, năng động và tỏa sáng phong cách Gen-Z."</div>
            <div style="font-size:13px; opacity:0.8; margin-top:6px;">— Yves Saint Laurent</div>
          </div>
          <div class="split-auth-visual-content split-auth-features">
            <div style="display:flex; align-items:center; gap:10px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <span>Cam kết chất lượng chuẩn may đo cao cấp</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>Tích điểm nâng hạng: Bạc, Vàng, Kim Cương</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="13" x="1" y="6" rx="2"/><circle cx="16" cy="18" r="2"/><circle cx="6" cy="18" r="2"/><path d="M17 9h4l2 4v5h-2"/></svg>
              <span>Miễn phí vận chuyển và đổi trả trong 7 ngày</span>
            </div>
          </div>
        </div>

        <!-- CỘT PHẢI: FORM ĐĂNG NHẬP / ĐĂNG KÝ -->
        <div class="split-auth-form-side">

          <!-- TAB SWITCH CHO ĐĂNG NHẬP / ĐĂNG KÝ -->
          <div class="split-auth-tabs" id="cust-modal-tabs">
            <button type="button" class="split-auth-tab-btn active" id="tab-btn-login" onclick="switchCustomerAuthTab('login')">
              Đăng nhập
            </button>
            <button type="button" class="split-auth-tab-btn" id="tab-btn-register" onclick="switchCustomerAuthTab('register')">
              Đăng ký tài khoản
            </button>
          </div>

          <!-- VIEW 1: ĐĂNG NHẬP KHÁCH HÀNG -->
          <div id="customer-view-login">
            <div style="margin-bottom:20px;">
              <h3 style="font-family:var(--font-display); font-size:22px; font-weight:700; color:var(--black); margin-bottom:4px;">Chào mừng trở lại</h3>
              <p style="font-size:13px; color:var(--text-secondary);">Nhập thông tin tài khoản của bạn để tiếp tục mua sắm</p>
            </div>

            <form onsubmit="handleCustomerLoginSubmit(event)">
              <div class="form-group" style="margin-bottom:14px;">
                <label class="form-label required" style="font-size:13px;">Email hoặc Số điện thoại</label>
                <input type="text" id="cust-login-identifier" class="form-input" placeholder="kh001@example.com hoặc SĐT" required>
              </div>
              <div class="form-group" style="margin-bottom:12px;">
                <label class="form-label required" style="font-size:13px;">Mật khẩu</label>
                <input type="password" id="cust-login-password" class="form-input" placeholder="Nhập mật khẩu" required>
              </div>

              <!-- Gợi ý tài khoản mẫu 1 chạm -->
              <div style="background:#F8F9FA; border:1px dashed var(--border); border-radius:8px; padding:10px 14px; font-size:12px; color:var(--text-secondary); margin-bottom:20px; display:flex; align-items:center; justify-content:space-between;">
                <span>Tài khoản mẫu: <strong>kh001@example.com</strong></span>
                <button type="button" onclick="fillSampleCustomer('kh001@example.com', '123456')" class="btn btn-secondary btn-sm" style="padding:3px 10px; font-size:11px;">
                  Điền nhanh
                </button>
              </div>

              <button type="submit" id="btn-cust-login" class="btn btn-primary w-full" style="padding:14px; font-weight:700; margin-bottom:16px;">
                Đăng nhập tài khoản
              </button>

              <div style="text-align:center; font-size:13px; color:var(--text-secondary);">
                Chưa có tài khoản thành viên? 
                <a href="javascript:void(0)" onclick="switchCustomerAuthTab('register')" style="color:var(--accent); font-weight:600;">Đăng ký ngay</a>
              </div>
            </form>
          </div>

          <!-- VIEW 2: ĐĂNG KÝ TÀI KHOẢN KHÁCH HÀNG -->
          <div id="customer-view-register" style="display:none;">
            <div style="margin-bottom:18px;">
              <h3 style="font-family:var(--font-display); font-size:22px; font-weight:700; color:var(--black); margin-bottom:4px;">Tạo tài khoản mới</h3>
              <p style="font-size:13px; color:var(--text-secondary);">Trở thành hội viên THE C.I.U để nhận đặc quyền mua sắm</p>
            </div>

            <form onsubmit="handleCustomerRegisterSubmit(event)">
              <div class="form-group" style="margin-bottom:10px;">
                <label class="form-label required" style="font-size:12px;">Họ và tên</label>
                <input type="text" id="cust-reg-name" class="form-input" placeholder="Ví dụ: Nguyễn Văn A" required style="padding:10px 14px;">
              </div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
                <div class="form-group">
                  <label class="form-label required" style="font-size:12px;">Email</label>
                  <input type="email" id="cust-reg-email" class="form-input" placeholder="vidu@gmail.com" required style="padding:10px 14px;">
                </div>
                <div class="form-group">
                  <label class="form-label required" style="font-size:12px;">Số điện thoại</label>
                  <input type="tel" id="cust-reg-phone" class="form-input" placeholder="0912345678" required style="padding:10px 14px;">
                </div>
              </div>
              <div class="form-group" style="margin-bottom:10px;">
                <label class="form-label required" style="font-size:12px;">Mật khẩu (tối thiểu 6 ký tự)</label>
                <input type="password" id="cust-reg-pass" class="form-input" placeholder="••••••••" minlength="6" required style="padding:10px 14px;">
              </div>
              <div class="form-group" style="margin-bottom:16px;">
                <label class="form-label" style="font-size:12px;">Địa chỉ giao hàng</label>
                <input type="text" id="cust-reg-address" class="form-input" placeholder="Số nhà, tên đường, phường/xã, quận/huyện, TP" style="padding:10px 14px;">
              </div>

              <button type="submit" id="btn-cust-reg" class="btn btn-primary w-full" style="padding:12px; font-weight:700; margin-bottom:14px;">
                Hoàn tất đăng ký
              </button>

              <div style="text-align:center; font-size:13px; color:var(--text-secondary);">
                Đã có tài khoản? 
                <a href="javascript:void(0)" onclick="switchCustomerAuthTab('login')" style="color:var(--accent); font-weight:600;">Đăng nhập</a>
              </div>
            </form>
          </div>

          <!-- VIEW 3: HỒ SƠ & LỊCH SỬ ĐƠN HÀNG KHÁCH HÀNG -->
          <div id="customer-view-profile" style="display:none;">
            <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px; border-bottom:1px solid var(--border); padding-bottom:16px;">
              <div style="width:52px; height:52px; border-radius:50%; background:var(--accent); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:20px;" id="cust-profile-avatar">
                U
              </div>
              <div>
                <div style="font-size:16px; font-weight:700; color:var(--black);" id="cust-profile-name">Khách hàng</div>
                <div style="display:flex; align-items:center; gap:8px; margin-top:4px;">
                  <span class="badge badge-info" id="cust-profile-id" style="font-size:11px;">KH000</span>
                  <span class="badge badge-gold" id="cust-profile-rank" style="font-size:11px;">Thường</span>
                </div>
              </div>
            </div>

            <div style="font-size:13px; line-height:2; margin-bottom:20px; color:var(--text-secondary);">
              <div><strong>Email:</strong> <span id="cust-profile-email">-</span></div>
              <div><strong>Số điện thoại:</strong> <span id="cust-profile-phone">-</span></div>
              <div><strong>Địa chỉ:</strong> <span id="cust-profile-address">-</span></div>
            </div>

            <!-- Lịch sử đơn hàng rút gọn -->
            <div style="border-top:1px solid var(--border); padding-top:16px; margin-bottom:20px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <strong style="font-size:14px; color:var(--black);">Đơn hàng gần đây</strong>
                <a href="order-tracking.html" style="font-size:12px; color:var(--accent); font-weight:600;">Tra cứu chi tiết →</a>
              </div>
              <div id="cust-profile-orders" style="max-height:160px; overflow-y:auto; display:flex; flex-direction:column; gap:8px;">
                <div style="font-size:12px; color:var(--text-muted); text-align:center; padding:12px;">Đang tải lịch sử đơn...</div>
              </div>
            </div>

            <div style="display:flex; gap:10px;">
              <a href="cart.html" class="btn btn-secondary w-full" style="text-align:center; padding:10px; font-size:13px;">Giỏ hàng</a>
              <button type="button" onclick="handleCustomerLogout()" class="btn btn-outline w-full" style="padding:10px; font-size:13px; color:var(--danger); border-color:var(--danger);">
                Đăng xuất
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function openCustomerAuthModal(tab = 'login') {
  const overlay = document.getElementById('customer-modal-overlay');
  if (!overlay) return;
  overlay.style.display = 'flex';
  setTimeout(() => overlay.classList.add('open'), 10);
  switchCustomerAuthTab(tab);
}

function openCustomerProfileModal() {
  const overlay = document.getElementById('customer-modal-overlay');
  if (!overlay) return;
  overlay.style.display = 'flex';
  setTimeout(() => overlay.classList.add('open'), 10);
  switchCustomerAuthTab('profile');

  const customer = CustomerSession.get();
  if (customer) {
    document.getElementById('cust-profile-name').textContent = customer.ho_ten || 'Khách hàng';
    document.getElementById('cust-profile-avatar').textContent = (customer.ho_ten || 'K').charAt(0).toUpperCase();
    document.getElementById('cust-profile-id').textContent = customer._id || '-';
    document.getElementById('cust-profile-rank').textContent = customer.hang_tv || 'Thường';
    document.getElementById('cust-profile-email').textContent = customer.email || '-';
    document.getElementById('cust-profile-phone').textContent = customer.so_dien_thoai || '-';
    document.getElementById('cust-profile-address').textContent = customer.dia_chi || 'Chưa cập nhật';

    // Tải danh sách đơn hàng
    CustomerAuthAPI.getMe().then(res => {
      const ordersContainer = document.getElementById('cust-profile-orders');
      if (res.success && res.data && res.data.orders && res.data.orders.length > 0) {
        ordersContainer.innerHTML = res.data.orders.slice(0, 5).map(o => `
          <div style="display:flex; justify-content:space-between; align-items:center; background:#fafafa; border:1px solid var(--border); border-radius:6px; padding:8px 10px; font-size:12px;">
            <div>
              <a href="order-tracking.html?orderId=${o._id}" style="font-weight:700; color:var(--accent);">${o._id}</a>
              <div style="color:var(--text-muted); font-size:11px;">${formatDate(o.ngay_dat || o.createdAt)}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:700;">${formatVND(o.tong_tien)}</div>
              <span class="badge ${o.trang_thai === 'Đã giao' ? 'badge-success' : o.trang_thai === 'Đã hủy' ? 'badge-danger' : 'badge-warning'}" style="font-size:10px; padding:2px 6px;">
                ${o.trang_thai}
              </span>
            </div>
          </div>
        `).join('');
      } else {
        ordersContainer.innerHTML = '<div style="font-size:12px; color:var(--text-muted); text-align:center; padding:12px;">Bạn chưa có đơn hàng nào</div>';
      }
    }).catch(() => {
      document.getElementById('cust-profile-orders').innerHTML = '<div style="font-size:12px; color:var(--text-muted); text-align:center; padding:12px;">Không thể tải lịch sử đơn</div>';
    });
  }
}

function switchCustomerAuthTab(tab) {
  const loginView = document.getElementById('customer-view-login');
  const regView = document.getElementById('customer-view-register');
  const profileView = document.getElementById('customer-view-profile');
  const tabs = document.getElementById('cust-modal-tabs');
  const visual = document.getElementById('cust-modal-visual');

  if (loginView) loginView.style.display = tab === 'login' ? 'block' : 'none';
  if (regView) regView.style.display = tab === 'register' ? 'block' : 'none';
  if (profileView) profileView.style.display = tab === 'profile' ? 'block' : 'none';

  if (tabs) tabs.style.display = tab === 'profile' ? 'none' : 'flex';
  if (visual) visual.style.display = tab === 'profile' ? 'none' : 'flex';

  const loginBtn = document.getElementById('tab-btn-login');
  const regBtn = document.getElementById('tab-btn-register');
  if (loginBtn) loginBtn.classList.toggle('active', tab === 'login');
  if (regBtn) regBtn.classList.toggle('active', tab === 'register');
}

function closeCustomerModal() {
  const overlay = document.getElementById('customer-modal-overlay');
  if (overlay) {
    overlay.classList.remove('open');
    setTimeout(() => { overlay.style.display = 'none'; }, 200);
  }
}

// ============================================================
// HỘP THOẠI XÁC NHẬN CHUYÊN NGHIỆP (HIỂN THỊ CHÍNH GIỮA)
// ============================================================
function showConfirmDialog({
  title = 'Xác nhận hành động',
  message = 'Bạn có chắc chắn muốn thực hiện hành động này không?',
  confirmText = 'Đồng ý',
  cancelText = 'Hủy bỏ',
  onConfirm
}) {
  let overlay = document.getElementById('confirm-dialog-overlay');
  if (!overlay) {
    const html = `
      <div id="confirm-dialog-overlay" class="confirm-dialog-overlay">
        <div class="confirm-dialog-box">
          <div class="confirm-dialog-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
          </div>
          <div class="confirm-dialog-title" id="confirm-dialog-title">Xác nhận</div>
          <div class="confirm-dialog-msg" id="confirm-dialog-msg">Bạn có chắc chắn muốn tiếp tục?</div>
          <div class="confirm-dialog-actions">
            <button type="button" class="confirm-dialog-btn confirm-btn-cancel" id="btn-confirm-cancel">Hủy bỏ</button>
            <button type="button" class="confirm-dialog-btn confirm-btn-confirm" id="btn-confirm-ok">Đồng ý</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
    overlay = document.getElementById('confirm-dialog-overlay');
  }

  document.getElementById('confirm-dialog-title').textContent = title;
  document.getElementById('confirm-dialog-msg').textContent = message;
  const okBtn = document.getElementById('btn-confirm-ok');
  const cancelBtn = document.getElementById('btn-confirm-cancel');
  okBtn.textContent = confirmText;
  cancelBtn.textContent = cancelText;

  const closeDialog = () => {
    overlay.classList.remove('open');
  };

  okBtn.onclick = () => {
    closeDialog();
    if (typeof onConfirm === 'function') onConfirm();
  };

  cancelBtn.onclick = () => {
    closeDialog();
  };

  overlay.onclick = (e) => {
    if (e.target === overlay) closeDialog();
  };

  setTimeout(() => overlay.classList.add('open'), 10);
}

function fillSampleCustomer(email, pass) {
  document.getElementById('cust-login-identifier').value = email;
  document.getElementById('cust-login-password').value = pass;
}

async function handleCustomerLoginSubmit(e) {
  e.preventDefault();
  const identifier = document.getElementById('cust-login-identifier').value.trim();
  const password = document.getElementById('cust-login-password').value;
  const btn = document.getElementById('btn-cust-login');

  btn.disabled = true;
  btn.textContent = 'Đang đăng nhập...';

  try {
    const res = await CustomerAuthAPI.login(identifier, password);
    if (res.success && res.data) {
      CustomerSession.set(res.data.token, res.data.customer);
      showToast(`Đăng nhập thành công, xin chào ${res.data.customer.ho_ten}!`, 'success');
      closeCustomerModal();
      updateHeaderUserBtn();

      // Nếu đang ở trang checkout, tự động điền form
      if (typeof autoFillCheckoutCustomer === 'function') {
        autoFillCheckoutCustomer();
      }
    } else {
      showToast(res.message || 'Đăng nhập thất bại', 'error');
    }
  } catch (err) {
    showToast(err.message || 'Lỗi đăng nhập', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Đăng nhập tài khoản';
  }
}

async function handleCustomerRegisterSubmit(e) {
  e.preventDefault();
  const ho_ten = document.getElementById('cust-reg-name').value.trim();
  const email = document.getElementById('cust-reg-email').value.trim();
  const so_dien_thoai = document.getElementById('cust-reg-phone').value.trim();
  const mat_khau = document.getElementById('cust-reg-pass').value;
  const dia_chi = document.getElementById('cust-reg-address').value.trim();
  const btn = document.getElementById('btn-cust-reg');

  btn.disabled = true;
  btn.textContent = 'Đang tạo tài khoản...';

  try {
    const res = await CustomerAuthAPI.register({ ho_ten, email, so_dien_thoai, mat_khau, dia_chi });
    if (res.success && res.data) {
      CustomerSession.set(res.data.token, res.data.customer);
      showToast(`Chào mừng thành viên mới ${res.data.customer.ho_ten}!`, 'success');
      closeCustomerModal();
      updateHeaderUserBtn();

      if (typeof autoFillCheckoutCustomer === 'function') {
        autoFillCheckoutCustomer();
      }
    } else {
      showToast(res.message || 'Đăng ký thất bại', 'error');
    }
  } catch (err) {
    showToast(err.message || 'Lỗi đăng ký tài khoản', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Tạo tài khoản thành viên';
  }
}

function handleCustomerLogout(redirectHome = true) {
  if (typeof CustomerSession !== 'undefined') {
    CustomerSession.clear();
  } else {
    localStorage.removeItem('customerToken');
    localStorage.removeItem('customerInfo');
  }
  showToast('Đã đăng xuất thành công. Đang chuyển về trang chủ...', 'info');
  if (typeof closeCustomerModal === 'function') closeCustomerModal();
  if (typeof updateHeaderUserBtn === 'function') updateHeaderUserBtn();

  if (redirectHome) {
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 600);
  }
}

// Tự động khởi tạo giao diện khách hàng khi tải trang
window.addEventListener('DOMContentLoaded', () => {
  initCustomerAuthUI();
});
