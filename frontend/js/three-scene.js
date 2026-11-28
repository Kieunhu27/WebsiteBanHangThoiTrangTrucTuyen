/**
 * ============================================================================
 * THE C.I.U – "OFF THE RAIL" REAL CLOTHES RACK INTERACTIVE BANNER ENGINE
 * High-Fashion Gen-Z Apparel with Tactile Pendulum Physics & Direct Cart Integration
 * ============================================================================
 * Features:
 *  1. Realistic Clothes Rail horizontal pole with metal hangers
 *  2. Real THE C.I.U feminine garments mapped directly to MongoDB products (SP001-SP013)
 *  3. Interactive Physics:
 *     - Clicking ANY garment slides it to center and triggers tactile pendulum sway
 *     - Neighboring garments gently sway in response
 *     - Dragging horizontally slides the clothes rack with inertia
 *     - Next/Prev buttons & dot indicators
 *     - Direct Add-to-Cart without screen darkening
 *     - Direct link to product detail page
 * ============================================================================
 */

(function (window, document) {
  "use strict";

  console.log(
    "%c✦ THE C.I.U 'OFF THE RAIL' REAL CLOTHES RACK INITIALIZED ✦",
    "background:#18181B;color:#EB2F96;font-family:sans-serif;font-size:12px;font-weight:bold;padding:6px 14px;border:1px solid #EB2F96;border-radius:9999px;"
  );

  /* ==========================================================================
   * 1. REAL APPAREL GARMENTS DATA (Mapped to MongoDB IDs: SP001 - SP013)
   * ========================================================================== */
  const REAL_GARMENTS = [
    {
      id: "SP001",
      name: "Áo babydoll cổ sen Sajin Top",
      subtitle: "THE C.I.U · Tơ thêu hoa cổ trụ viền bèo",
      price: "255.000₫",
      priceNum: 255000,
      fabric: "Chất tơ thêu hoa cao cấp lót lụa mềm",
      img: "https://minio.theciu.vn/theciu-beta/350/images/LytrW3BvCS3iZ1G3d93wDvAVcoN5WHkIaWDimHrX.jpg",
      colors: ["#FFFFFF", "#FAD2E1", "#1A1A1C"],
      colorNames: ["Trắng kem", "Hồng pastel", "Đen tuyền"]
    },
    {
      id: "SP002",
      name: "Áo thun kiểu babyblue viền ren Lenka Top",
      subtitle: "THE C.I.U · Phong cách tiểu thư kẹo ngọt",
      price: "245.000₫",
      priceNum: 245000,
      fabric: "Cotton co giãn 4 chiều mềm mịn",
      img: "https://minio.theciu.vn/theciu-beta/350/images/xU10TVUSoJNlbYwwEtbJkbK77yXXsPcFnPuGro9o.jpg",
      colors: ["#A2D2FF", "#FFFFFF", "#1A1A1C"],
      colorNames: ["Xanh baby", "Trắng", "Đen tuyền"]
    },
    {
      id: "SP003",
      name: "Áo polo nữ Lexi Polo Top cổ sen phối ren",
      subtitle: "THE C.I.U · Trẻ trung & năng động",
      price: "305.000₫",
      priceNum: 305000,
      fabric: "Vải pique dệt tổ ong phối ren cổ",
      img: "https://minio.theciu.vn/theciu-beta/350/images/KHpapkN35zNvqMUpl1lJx8AlYEoBZaQ3aGzJowq4.jpg",
      colors: ["#FFFFFF", "#FFC6FF", "#333333"],
      colorNames: ["Trắng", "Hồng pastel", "Be nhạt"]
    },
    {
      id: "SP009",
      name: "Đầm xòe hai dây Kayla Dress nơ đi tiệc",
      subtitle: "THE C.I.U · Best Seller Lookbook 2026",
      price: "675.000₫",
      priceNum: 675000,
      fabric: "Tafta ánh kim cao cấp giữ phom xòe",
      img: "https://minio.theciu.vn/theciu-beta/350/images/Zh1cdja0h1oyDdbvzj4NY6n2Qkzu5eun2rtuomuB.png",
      colors: ["#FFFFFF", "#FFE5EC", "#1A1A1C"],
      colorNames: ["Trắng sữa", "Tím pastel", "Đen tuyền"]
    },
    {
      id: "SP011",
      name: "Chân váy chữ A Wendy Skirt đính nơ",
      subtitle: "THE C.I.U · Tôn dáng cạp cao cá tính",
      price: "335.000₫",
      priceNum: 335000,
      fabric: "Kaki tuyết mưa dày dặn cạp đai nơ",
      img: "https://minio.theciu.vn/theciu-beta/350/images/0KiDOdPKxxOgU7wY61mK74zBSmp5otxoZXVPV3jD.png",
      colors: ["#1A1A1C", "#E9ECEF", "#D4A373"],
      colorNames: ["Đen tuyền", "Xanh baby", "Be sáng"]
    },
    {
      id: "SP010",
      name: "Áo sơ mi cổ sen Suna Top phối ren",
      subtitle: "THE C.I.U · Ngọt ngào thanh lịch",
      price: "355.000₫",
      priceNum: 355000,
      fabric: "Tơ xô lót lụa habutai êm ái",
      img: "https://minio.theciu.vn/theciu-beta/350/images/5C2O0stDbIAvBcfAfb3wLJtW9lgTdUj48E7V0jVB.png",
      colors: ["#FFFFFF", "#F3C68F", "#1A1A1C"],
      colorNames: ["Trắng kem", "Hồng pastel", "Đen tuyền"]
    },
    {
      id: "SP013",
      name: "Đầm dáng A Celina Dress cổ vuông đính nơ",
      subtitle: "THE C.I.U · Xòe tiểu thư duyên dáng",
      price: "475.000₫",
      priceNum: 475000,
      fabric: "Vải bố dệt kim cao cấp tôn dáng",
      img: "https://minio.theciu.vn/theciu-beta/350/images/sVZricsYyd1Op17dxXzHUw7IKdbztmVS2pkL41ZG.png",
      colors: ["#FFFFFF", "#F8EDEB", "#1A1A1C"],
      colorNames: ["Trắng", "Đen nhám", "Hồng phấn"]
    }
  ];

  let activeIndex = 3; // Focus center garment (Kayla Dress SP009)
  let activeColorIndex = 0;
  const itemWidth = 316; // 260px width + 56px margin
  let isDragging = false;
  let dragStartX = 0;
  let currentTranslateX = 0;
  let startTranslateX = 0;

  function initRealClothesRack() {
    const track = document.getElementById("real-clothes-track");
    const viewport = document.getElementById("hero-rail-viewport");
    if (!track || !viewport) return;

    // Render Real Photographic Garments hanging on realistic metal/wood hangers
    track.innerHTML = REAL_GARMENTS.map((g, i) => `
      <div class="rack-garment-item ${i === activeIndex ? 'active' : 'dimmed'}" data-index="${i}" id="rack-item-${i}">
        <!-- Realistic Hanger Hook -->
        <div class="hanger-wrap">
          <div class="hanger-hook"></div>
          <div class="hanger-bar"></div>
        </div>
        <!-- Real Photograph Garment -->
        <div class="garment-photo-wrap">
          <img src="${g.img}" alt="${g.name}" class="garment-img" loading="eager" onerror="this.src='https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'">
          <button class="garment-quick-add-btn" data-index="${i}" title="Thêm thiết kế này vào giỏ hàng">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
            <span>+ Giỏ</span>
          </button>
        </div>
      </div>
    `).join('');

    buildDots();
    updateCardUI(activeIndex);
    positionTrack(activeIndex, false);

    // Initial subtle entrance swing
    triggerSwing(activeIndex);

    // Bind Click on Garments
    track.querySelectorAll(".rack-garment-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        // If quick add button clicked, handled separately
        if (e.target.closest(".garment-quick-add-btn")) return;
        const idx = parseInt(item.dataset.index, 10);
        focusGarment(idx);
      });
    });

    // Bind Quick Add button on Garments
    track.querySelectorAll(".garment-quick-add-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.index, 10);
        focusGarment(idx);
        addGarmentToCart(idx);
      });
    });

    // Prev / Next Buttons
    const prevBtn = document.getElementById("rail-prev-btn");
    const nextBtn = document.getElementById("rail-next-btn");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const nextIdx = (activeIndex - 1 + REAL_GARMENTS.length) % REAL_GARMENTS.length;
        focusGarment(nextIdx);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextIdx = (activeIndex + 1) % REAL_GARMENTS.length;
        focusGarment(nextIdx);
      });
    }

    // Add to Cart from Info Card Action Button
    const addCartBtn = document.getElementById("rail-add-cart-btn");
    if (addCartBtn) {
      addCartBtn.addEventListener("click", (e) => {
        e.preventDefault();
        addGarmentToCart(activeIndex);
      });
    }

    // Horizontal Dragging Interaction
    viewport.addEventListener("pointerdown", (e) => {
      // Don't drag if clicking buttons
      if (e.target.closest("button") || e.target.closest("a")) return;
      isDragging = true;
      dragStartX = e.clientX;
      startTranslateX = currentTranslateX;
      track.style.transition = "none";
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - dragStartX;
      currentTranslateX = startTranslateX + deltaX;
      track.style.transform = `translateX(${currentTranslateX}px)`;

      // Subtle tilt while dragging
      const activeEl = document.getElementById(`rack-item-${activeIndex}`);
      if (activeEl) {
        activeEl.style.transform = `rotate(${deltaX * -0.04}deg)`;
      }
    });

    window.addEventListener("pointerup", (e) => {
      if (!isDragging) return;
      isDragging = false;
      track.style.transition = "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)";

      const totalDelta = e.clientX - dragStartX;
      if (Math.abs(totalDelta) > 40) {
        if (totalDelta < 0 && activeIndex < REAL_GARMENTS.length - 1) {
          focusGarment(activeIndex + 1);
        } else if (totalDelta > 0 && activeIndex > 0) {
          focusGarment(activeIndex - 1);
        } else {
          positionTrack(activeIndex, true);
        }
      } else {
        positionTrack(activeIndex, true);
      }
    });
  }

  /* ==========================================================================
   * ADD TO CART HANDLER (Safe & Non-blocking)
   * ========================================================================== */
  async function addGarmentToCart(idx) {
    const g = REAL_GARMENTS[idx];
    if (!g) return;

    // Visual button feedback
    const addCartBtn = document.getElementById("rail-add-cart-btn");
    if (addCartBtn && typeof gsap !== "undefined") {
      gsap.fromTo(addCartBtn, { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
    }
    triggerSwing(idx, 9);

    // Get cart instance
    const cartManager = window.Cart || (typeof Cart !== "undefined" ? Cart : null);
    if (!cartManager || typeof cartManager.add !== "function") {
      console.error("Cart manager not available");
      if (typeof showToast === "function") showToast("Lỗi hệ thống giỏ hàng", "error");
      return;
    }

    // Try fetching full product from backend API if available
    let product = null;
    if (window.SanPhamAPI && typeof window.SanPhamAPI.getById === "function") {
      try {
        const res = await window.SanPhamAPI.getById(g.id);
        if (res && res.data) product = res.data;
      } catch (err) {
        console.warn("API getById error, using local data:", err);
      }
    }

    // Fallback product structure if API unavailable
    if (!product) {
      const colorName = (g.colorNames && g.colorNames[activeColorIndex]) || "Trắng kem";
      product = {
        _id: g.id,
        ten_sanpham: g.name,
        gia_ban: g.priceNum,
        hinh_anh: g.img,
        bien_the: [
          { size: "S", mau: colorName, ton_kho: 20 },
          { size: "M", mau: colorName, ton_kho: 25 },
          { size: "L", mau: colorName, ton_kho: 15 },
          { size: "Freesize", mau: colorName, ton_kho: 18 }
        ]
      };
    }

    // Determine variant (size and color)
    let selectedColor = (g.colorNames && g.colorNames[activeColorIndex]) || null;
    let selectedVariant = null;

    if (product.bien_the && product.bien_the.length > 0) {
      if (selectedColor) {
        selectedVariant = product.bien_the.find(bt => bt.mau === selectedColor && bt.ton_kho > 0);
      }
      if (!selectedVariant) {
        selectedVariant = product.bien_the.find(bt => bt.ton_kho > 0) || product.bien_the[0];
      }
    }

    const size = selectedVariant ? selectedVariant.size : "Freesize";
    const mau = selectedVariant ? selectedVariant.mau : (selectedColor || "Tiêu chuẩn");

    cartManager.add(product, size, mau, 1);
  }

  /* ==========================================================================
   * MOVEMENT & REALISTIC SWINGING PHYSICS
   * ========================================================================== */
  function positionTrack(idx, animate = true) {
    const track = document.getElementById("real-clothes-track");
    if (!track) return;

    // Centering formula: offset so index `idx` is perfectly centered at `left: 50%`
    const targetOffset = -(idx * itemWidth + itemWidth / 2);
    currentTranslateX = targetOffset;

    if (!animate) {
      track.style.transition = "none";
      track.style.transform = `translateX(${targetOffset}px)`;
      requestAnimationFrame(() => {
        track.style.transition = "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)";
      });
    } else {
      track.style.transform = `translateX(${targetOffset}px)`;
    }

    // Update active / dimmed classes
    track.querySelectorAll(".rack-garment-item").forEach((item, i) => {
      item.classList.toggle("active", i === idx);
      item.classList.toggle("dimmed", i !== idx);
    });
  }

  /**
   * Realistic pendulum clothes hanger swing
   */
  function triggerSwing(idx, angle = 8) {
    const item = document.getElementById(`rack-item-${idx}`);
    if (!item) return;

    if (typeof gsap !== "undefined") {
      gsap.killTweensOf(item);
      const tl = gsap.timeline();
      tl.to(item, { rotation: angle, duration: 0.25, ease: "power2.out" })
        .to(item, { rotation: -angle * 0.7, duration: 0.35, ease: "sine.inOut" })
        .to(item, { rotation: angle * 0.4, duration: 0.35, ease: "sine.inOut" })
        .to(item, { rotation: -angle * 0.2, duration: 0.3, ease: "sine.inOut" })
        .to(item, { rotation: 0, duration: 0.35, ease: "elastic.out(1.2, 0.3)" });
    } else {
      item.classList.remove("garment-swinging");
      void item.offsetWidth;
      item.classList.add("garment-swinging");
    }

    // Subtle sympathetic nudge to neighbors
    const leftNeighbor = document.getElementById(`rack-item-${idx - 1}`);
    const rightNeighbor = document.getElementById(`rack-item-${idx + 1}`);
    if (leftNeighbor && typeof gsap !== "undefined") {
      gsap.to(leftNeighbor, { rotation: angle * 0.35, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut" });
    }
    if (rightNeighbor && typeof gsap !== "undefined") {
      gsap.to(rightNeighbor, { rotation: -angle * 0.35, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut" });
    }
  }

  function focusGarment(targetIndex) {
    if (targetIndex < 0 || targetIndex >= REAL_GARMENTS.length) return;

    const prevIndex = activeIndex;
    activeIndex = targetIndex;
    activeColorIndex = 0; // reset color index for new garment

    positionTrack(activeIndex, true);

    // Directional swing: if moving right, swing to the left first, and vice versa
    const swingDirection = targetIndex >= prevIndex ? -1 : 1;
    triggerSwing(activeIndex, swingDirection * 9);

    updateCardUI(activeIndex);
  }

  /* ==========================================================================
   * UI SYNCHRONIZATION
   * ========================================================================== */
  function updateCardUI(idx) {
    const data = REAL_GARMENTS[idx];
    if (!data) return;

    const nameEl = document.getElementById("rail-item-name");
    const priceEl = document.getElementById("rail-item-price");
    const fabricEl = document.getElementById("rail-item-fabric");
    const colorPicker = document.getElementById("rail-color-picker");
    const detailBtn = document.getElementById("rail-detail-btn");

    if (nameEl) {
      if (typeof gsap !== "undefined") {
        gsap.fromTo(nameEl, { opacity: 0.2, y: 5 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
      }
      nameEl.innerHTML = `<a href="product-detail.html?id=${data.id}" style="color:inherit;text-decoration:none;">${data.name}</a>`;
    }

    if (priceEl) priceEl.textContent = data.price;
    if (fabricEl) fabricEl.textContent = data.fabric;

    if (detailBtn) {
      detailBtn.href = `product-detail.html?id=${data.id}`;
    }

    if (colorPicker) {
      colorPicker.innerHTML = data.colors.map((c, i) => `
        <button class="rail-color-dot ${i === activeColorIndex ? 'active' : ''}" data-color="${c}" data-cindex="${i}" style="background:${c}" title="Màu ${data.colorNames?.[i] || c}"></button>
      `).join('');

      colorPicker.querySelectorAll(".rail-color-dot").forEach((dot) => {
        dot.addEventListener("click", (e) => {
          e.stopPropagation();
          colorPicker.querySelectorAll(".rail-color-dot").forEach(d => d.classList.remove("active"));
          dot.classList.add("active");
          activeColorIndex = parseInt(dot.dataset.cindex, 10) || 0;
          triggerSwing(activeIndex, 5);
        });
      });
    }

    // Update dots
    const dots = document.querySelectorAll(".rail-dot");
    dots.forEach((d, i) => {
      d.classList.toggle("active", i === idx);
    });
  }

  function buildDots() {
    const dotsContainer = document.getElementById("rail-dots");
    if (!dotsContainer) return;

    dotsContainer.innerHTML = REAL_GARMENTS.map((_, i) => `
      <div class="rail-dot ${i === activeIndex ? 'active' : ''}" data-index="${i}"></div>
    `).join('');

    dotsContainer.querySelectorAll(".rail-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.dataset.index, 10);
        focusGarment(idx);
      });
    });
  }

  // Init on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRealClothesRack);
  } else {
    initRealClothesRack();
  }

  window.VelourRealRail = {
    focusGarment: focusGarment,
    triggerSwing: triggerSwing,
    addGarmentToCart: addGarmentToCart
  };

})(window, document);