// ============================================================
// Cart Manager - Quản lý giỏ hàng localStorage
// ============================================================

const Cart = {
  STORAGE_KEY: 'qlbqa_cart',

  // Lấy giỏ hàng
  get() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
    } catch { return []; }
  },

  // Lưu giỏ hàng
  save(items) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    this.updateBadge();
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { items } }));
  },

  // Thêm sản phẩm vào giỏ
  add(product, size, mau, soLuong = 1) {
    if (!product) return false;

    // Ràng buộc: Sản phẩm đã hết hàng hoặc ngừng bán
    if (product.trang_thai === 'Hết hàng' || product.trang_thai === 'Ngừng bán') {
      showToast(`Sản phẩm "${product.ten_sanpham}" đã hết hàng, không thể đặt mua!`, 'warning');
      return false;
    }

    const items = this.get();
    const existingIdx = items.findIndex(
      item => item.sanpham_id === product._id && item.size === size && item.mau === mau
    );

    // Tìm biến thể để kiểm tra tồn kho
    const bienThe = (product.bien_the && Array.isArray(product.bien_the))
      ? product.bien_the.find(bt => bt.size === size && bt.mau === mau)
      : null;

    // Ràng buộc: Biến thể hết hàng (tồn kho <= 0)
    if (bienThe && bienThe.ton_kho <= 0) {
      showToast(`Sản phẩm (${size} · ${mau}) đã hết hàng trong kho!`, 'warning');
      return false;
    }

    const maxTonKho = bienThe ? bienThe.ton_kho : (product.ton_kho !== undefined ? product.ton_kho : 0);
    if (maxTonKho <= 0) {
      showToast(`Sản phẩm "${product.ten_sanpham}" đã hết hàng trong kho!`, 'warning');
      return false;
    }

    if (existingIdx >= 0) {
      const newSoLuong = items[existingIdx].so_luong + soLuong;
      if (newSoLuong > maxTonKho) {
        showToast(`Chỉ còn ${maxTonKho} sản phẩm trong kho (bạn đã có ${items[existingIdx].so_luong} trong giỏ)`, 'warning');
        return false;
      }
      items[existingIdx].so_luong = newSoLuong;
    } else {
      if (soLuong > maxTonKho) {
        showToast(`Chỉ còn ${maxTonKho} sản phẩm trong kho`, 'warning');
        return false;
      }
      items.push({
        sanpham_id: product._id,
        ten_sanpham: product.ten_sanpham,
        gia_ban: product.gia_ban,
        size,
        mau,
        so_luong: soLuong,
        ton_kho: maxTonKho,
        hinh_anh: product.hinh_anh || (typeof getProductImage === 'function' ? getProductImage(product._id) : '')
      });
    }
    this.save(items);
    if (typeof showCartSuccessToast === 'function') {
      showCartSuccessToast(product, size, mau);
    } else if (typeof showToast === 'function') {
      showToast('Đã thêm sản phẩm vào giỏ hàng', 'success');
    }
    return true;
  },

  // Cập nhật số lượng
  updateQuantity(sanpham_id, size, mau, soLuong) {
    const items = this.get();
    const idx = items.findIndex(
      item => item.sanpham_id === sanpham_id && item.size === size && item.mau === mau
    );
    if (idx < 0) return;
    if (soLuong <= 0) {
      items.splice(idx, 1);
    } else if (soLuong > items[idx].ton_kho) {
      showToast(`Chỉ còn ${items[idx].ton_kho} sản phẩm trong kho`, 'warning');
      return;
    } else {
      items[idx].so_luong = soLuong;
    }
    this.save(items);
  },

  // Xóa sản phẩm
  remove(sanpham_id, size, mau) {
    const items = this.get().filter(
      item => !(item.sanpham_id === sanpham_id && item.size === size && item.mau === mau)
    );
    this.save(items);
    showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'info');
  },

  // Xóa toàn bộ
  clear() {
    this.save([]);
  },

  // Tính tổng
  getTotal() {
    return this.get().reduce((sum, item) => sum + item.gia_ban * item.so_luong, 0);
  },

  // Đếm số mặt hàng
  getCount() {
    return this.get().reduce((sum, item) => sum + item.so_luong, 0);
  },

  // Cập nhật badge trên header
  updateBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
      const count = this.getCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
      badge.classList.remove('badge-pop');
      void badge.offsetWidth;
      badge.classList.add('badge-pop');
    }
  },

  // Đồng bộ tồn kho thời gian thực từ cơ sở dữ liệu MongoDB
  async syncWithServer() {
    const items = this.get();
    if (!items || items.length === 0) return { items: [], hasChanges: false, outOfStockCount: 0 };
    
    let hasChanges = false;
    let outOfStockCount = 0;
    const updatedItems = [];

    for (const item of items) {
      try {
        if (typeof SanPhamAPI !== 'undefined' && SanPhamAPI.getById) {
          const res = await SanPhamAPI.getById(item.sanpham_id);
          const sp = res.data;
          if (!sp || sp.trang_thai === 'Hết hàng' || sp.trang_thai === 'Ngừng bán') {
            item.ton_kho = 0;
            item.isOutOfStock = true;
            outOfStockCount++;
            hasChanges = true;
          } else {
            const bt = (sp.bien_the || []).find(b => b.size === item.size && b.mau === item.mau);
            const currentTonKho = bt ? bt.ton_kho : 0;
            if (item.ton_kho !== currentTonKho) {
              item.ton_kho = currentTonKho;
              hasChanges = true;
            }
            if (currentTonKho <= 0) {
              item.isOutOfStock = true;
              outOfStockCount++;
              hasChanges = true;
            } else {
              item.isOutOfStock = false;
              if (item.so_luong > currentTonKho) {
                item.so_luong = currentTonKho;
                hasChanges = true;
              }
            }
          }
        }
      } catch (e) {
        // Giữ nguyên nếu offline
      }
      updatedItems.push(item);
    }

    if (hasChanges) {
      this.save(updatedItems);
    }
    return { items: updatedItems, hasChanges, outOfStockCount };
  }
};

// ============================================================
// Wishlist Manager - Quản lý sản phẩm yêu thích localStorage
// ============================================================
const Wishlist = {
  STORAGE_KEY: 'qlbqa_wishlist',

  get() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
    } catch { return []; }
  },

  save(items) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    this.updateUI();
    window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: { items } }));
  },

  has(productId) {
    return this.get().some(item => item.sanpham_id === productId || item._id === productId);
  },

  toggle(product) {
    let items = this.get();
    const id = product.sanpham_id || product._id;
    const exists = items.some(item => (item.sanpham_id || item._id) === id);

    if (exists) {
      items = items.filter(item => (item.sanpham_id || item._id) !== id);
      this.save(items);
      showToast('Đã xóa khỏi danh sách yêu thích', 'info');
      return false;
    } else {
      items.push({
        sanpham_id: id,
        _id: id,
        ten_sanpham: product.ten_sanpham,
        gia_ban: product.gia_ban,
        danhmuc_id: product.danhmuc_id,
        hinh_anh: product.hinh_anh || (typeof getProductImage === 'function' ? getProductImage(id) : '')
      });
      this.save(items);
      showToast('Đã lưu vào danh sách yêu thích ♥', 'success');
      return true;
    }
  },

  remove(productId) {
    let items = this.get().filter(item => (item.sanpham_id || item._id) !== productId);
    this.save(items);
    showToast('Đã xóa khỏi danh sách yêu thích', 'info');
  },

  getCount() {
    return this.get().length;
  },

  updateUI() {
    // Cập nhật các icon tim trên trang
    const items = this.get();
    const ids = new Set(items.map(i => i.sanpham_id || i._id));
    document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
      const id = btn.getAttribute('data-wishlist-id');
      const isFav = ids.has(id);
      btn.classList.toggle('active', isFav);
      const icon = btn.querySelector('svg');
      if (icon) {
        icon.setAttribute('fill', isFav ? '#e53e3e' : 'none');
        icon.setAttribute('stroke', isFav ? '#e53e3e' : 'currentColor');
      }
    });

    const badge = document.getElementById('wishlist-badge');
    if (badge) {
      const count = items.length;
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }
};

window.Cart = Cart;
window.Wishlist = Wishlist;
