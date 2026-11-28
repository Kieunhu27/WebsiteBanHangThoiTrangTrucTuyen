/**
 * ============================================================================
 * VELOUR – LUXURY GSAP PAGE TRANSITION & NAVIGATION ROUTER
 * Designed for Awwwards-Level Luxury Editorial Fashion E-Commerce
 * ============================================================================
 * Features:
 *  1. Fullscreen Curtain Transition (#171717 overlay with power4.inOut easing)
 *  2. Giai đoạn 1 (Exit): Content opacity 0.85, images scale 0.98, overlay slides up (0.6s)
 *  3. Giai đoạn 2 (Loading): Brand logo text reveal, fetch without fake delays
 *  4. Giai đoạn 3 (Enter): Overlay slides off (-100%), Hero image clip-path reveal,
 *     Heading staggered mask reveal, content fade-up with power3.out easing
 *  5. Shared Image Transition (GSAP Flip) from product card to product detail
 *  6. Category Switch: Fade + Subtle Slide for product catalog
 *  7. Fullscreen Editorial Search Reveal modal with keyboard ESC & shortcut support
 *  8. Smooth Side Drawer for Cart
 *  9. Browser Back/Forward (popstate) handled without page reloads
 * 10. Concurrency locking, prefers-reduced-motion support, & graceful error fallback
 * ============================================================================
 */

(function (window, document) {
  "use strict";

  if (typeof gsap === "undefined") {
    console.warn("[VELOUR PageTransition] GSAP CDN required.");
    return;
  }

  // Register GSAP Flip plugin if present
  if (typeof Flip !== "undefined") {
    gsap.registerPlugin(Flip);
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 0. SYSTEM STATE & CONFIGURATION
   * ────────────────────────────────────────────────────────────────────────── */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  const CONFIG = {
    overlayBg: "#171717",
    exitDuration: prefersReducedMotion ? 0.2 : 0.6,
    enterDuration: prefersReducedMotion ? 0.2 : 0.65,
    easeCurtain: prefersReducedMotion ? "none" : "power4.inOut",
    easeContent: prefersReducedMotion ? "none" : "power3.out",
    timeoutFallbackMs: 4000
  };

  let isTransitioning = false;
  let activeSharedFlipData = null; // Lưu trữ element card ảnh khi click sang trang chi tiết

  console.log(
    "%c✦ VELOUR LUXURY GSAP PAGE TRANSITION ENGINE ✦",
    "background:#171717;color:#B69B72;font-family:serif;font-size:12px;font-weight:bold;padding:6px 14px;border:1px solid #B69B72;border-radius:2px;"
  );

  /* ──────────────────────────────────────────────────────────────────────────
   * 1. TRANSITION OVERLAY ROOT INJECTION (Đặt tại root layout để không unmount)
   * ────────────────────────────────────────────────────────────────────────── */
  function ensureTransitionOverlay() {
    return null; // Đã bỏ hiệu ứng màn đen
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 2. FULLSCREEN EDITORIAL SEARCH OVERLAY INJECTION
   * ────────────────────────────────────────────────────────────────────────── */
  function ensureSearchOverlay() {
    let searchOverlay = document.getElementById("luxury-search-overlay");
    if (searchOverlay) return searchOverlay;

    searchOverlay = document.createElement("div");
    searchOverlay.id = "luxury-search-overlay";
    searchOverlay.innerHTML = `
      <div class="search-overlay-inner">
        <button class="search-overlay-close" id="search-overlay-close" title="Đóng tìm kiếm (Esc)">✕</button>
        <div class="search-overlay-label">TÌM KIẾM BỘ SƯU TẬP MÙA HÈ THE C.I.U</div>
        <div class="search-overlay-input-wrap">
          <input type="text" class="search-overlay-input" id="search-modal-input" placeholder="Tìm kiếm babydoll, baby tee, đầm xòe, chân váy, croptop..." autocomplete="off">
        </div>
        <div class="search-trending-title">Xu hướng tìm kiếm Mùa Hè 2026</div>
        <div class="search-trending-tags">
          <span class="search-chip" data-search="Babydoll">Áo babydoll Sajin Top</span>
          <span class="search-chip" data-search="Baby tee">Áo thun Baby Tee Lenka</span>
          <span class="search-chip" data-search="Đầm xòe">Đầm xòe Kayla Dress</span>
          <span class="search-chip" data-search="Chân váy">Chân váy xếp ly Wendy</span>
          <span class="search-chip" data-search="Polo">Áo polo Lexi</span>
          <span class="search-chip" data-search="Croptop">Áo croptop hai dây</span>
        </div>
      </div>
    `;

    document.body.appendChild(searchOverlay);

    // Event listeners cho Search Modal
    const closeBtn = searchOverlay.querySelector("#search-overlay-close");
    const input = searchOverlay.querySelector("#search-modal-input");
    const chips = searchOverlay.querySelectorAll(".search-chip");

    if (closeBtn) {
      closeBtn.addEventListener("click", closeSearch);
    }

    searchOverlay.addEventListener("click", (e) => {
      if (e.target === searchOverlay) closeSearch();
    });

    if (input) {
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const q = input.value.trim();
          if (q) {
            closeSearch();
            PageTransition.push(`products.html?search=${encodeURIComponent(q)}`);
          }
        }
      });
    }

    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        const query = chip.dataset.search || chip.textContent.trim();
        closeSearch();
        PageTransition.push(`products.html?search=${encodeURIComponent(query)}`);
      });
    });

    // Keyboard shortcut ESC
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchOverlay.style.display === "flex") {
        closeSearch();
      }
      // Ctrl + K hoặc Cmd + K để mở tìm kiếm
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    });

    return searchOverlay;
  }

  function openSearch() {
    const overlay = ensureSearchOverlay();
    const inner = overlay.querySelector(".search-overlay-inner");
    const input = overlay.querySelector("#search-modal-input");
    const chips = overlay.querySelectorAll(".search-chip");

    overlay.style.display = "flex";

    if (prefersReducedMotion) {
      overlay.style.opacity = "1";
      if (input) input.focus();
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(overlay, 
      { opacity: 0 }, 
      { opacity: 1, duration: 0.45, ease: "power2.out" }
    )
    .fromTo(inner,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
      "-=0.25"
    )
    .fromTo(chips,
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.04, duration: 0.4, ease: "power3.out" },
      "-=0.2"
    );

    setTimeout(() => { if (input) input.focus(); }, 150);
  }

  function closeSearch() {
    const overlay = document.getElementById("luxury-search-overlay");
    if (!overlay || overlay.style.display !== "flex") return;

    if (prefersReducedMotion) {
      overlay.style.display = "none";
      overlay.style.opacity = "0";
      return;
    }

    gsap.to(overlay, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        overlay.style.display = "none";
        const input = overlay.querySelector("#search-modal-input");
        if (input) input.value = "";
      }
    });
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 3. GIAI ĐOẠN 1: EXIT ANIMATION
   * ────────────────────────────────────────────────────────────────────────── */
  function runExitAnimation(onComplete) {
    const overlay = ensureTransitionOverlay();
    const logoText = overlay.querySelector(".transition-logo-text");
    const subText = overlay.querySelector(".transition-sub-text");
    const progLine = overlay.querySelector(".transition-progress-line");

    const mainContainer = document.querySelector("main") || 
                          document.querySelector(".auth-page-wrapper") || 
                          document.body;
    const allImages = mainContainer.querySelectorAll("img");

    overlay.style.pointerEvents = "all";

    const tl = gsap.timeline({ onComplete: onComplete });

    if (prefersReducedMotion) {
      tl.to(mainContainer, { opacity: 0, duration: 0.2 });
      return tl;
    }

    // 1. Giảm opacity nhẹ nội dung trang hiện tại & scale hình ảnh xuống 0.98
    tl.to(mainContainer, {
      opacity: 0.82,
      scale: 0.99,
      duration: 0.45,
      ease: "power3.inOut"
    }, 0);

    if (allImages.length) {
      tl.to(allImages, {
        scale: 0.98,
        duration: 0.45,
        ease: "power3.inOut"
      }, 0);
    }

    // 2. Lớp overlay màu #171717 trượt từ dưới lên, che toàn bộ màn hình (0.5 - 0.7s)
    tl.fromTo(overlay,
      { yPercent: 100 },
      { yPercent: 0, duration: CONFIG.exitDuration, ease: CONFIG.easeCurtain },
      0.08
    );

    // 3. Giai đoạn 2: Logo thương hiệu hiển thị chính giữa overlay (fade & text reveal)
    tl.fromTo(logoText,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
      "-=0.22"
    );

    tl.fromTo(subText,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" },
      "-=0.25"
    );

    tl.fromTo(progLine,
      { width: "0%" },
      { width: "100%", duration: 0.45, ease: "power2.inOut" },
      "-=0.3"
    );

    return tl;
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 4. GIAI ĐOẠN 2: LOADING & DOM SWAP (Không dùng thời gian chờ giả)
   * ────────────────────────────────────────────────────────────────────────── */
  async function fetchAndSwapPage(url) {
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Page load timeout")), CONFIG.timeoutFallbackMs)
    );

    const response = await Promise.race([
      fetch(url, { headers: { "X-Requested-With": "VELOUR-PJAX" } }),
      timeoutPromise
    ]);

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const htmlText = await response.text();
    const parser = new DOMParser();
    const newDoc = parser.parseFromString(htmlText, "text/html");

    // Cập nhật Document Title
    if (newDoc.title) {
      document.title = newDoc.title;
    }

    // Cập nhật Main Container
    const currentMain = document.querySelector("main") || document.querySelector(".auth-page-wrapper");
    const newMain = newDoc.querySelector("main") || newDoc.querySelector(".auth-page-wrapper");

    // Nếu trang có page-banner riêng ngoài main (như products.html)
    const currentBanner = document.querySelector(".page-banner");
    const newBanner = newDoc.querySelector(".page-banner");

    if (currentBanner && newBanner) {
      currentBanner.replaceWith(newBanner);
    } else if (currentBanner && !newBanner) {
      currentBanner.remove();
    } else if (!currentBanner && newBanner && currentMain) {
      currentMain.parentNode.insertBefore(newBanner, currentMain);
    }

    if (currentMain && newMain) {
      currentMain.replaceWith(newMain);
    }

    // Cập nhật Header Active Nav Link
    const targetPath = url.split("?")[0].split("#")[0].split("/").pop() || "index.html";
    document.querySelectorAll(".header-nav .nav-link").forEach(link => {
      const href = link.getAttribute("href") || "";
      const linkPath = href.split("?")[0].split("#")[0].split("/").pop() || "index.html";
      link.classList.toggle("active", linkPath === targetPath);
    });

    // Reset scroll vị trí lên đầu trang
    if (window.lenis && typeof window.lenis.scrollTo === "function") {
      window.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    // Khởi tạo lại chức năng trang đích
    reinitializePageScripts(targetPath, newDoc);

    return true;
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 5. GIAI ĐOẠN 3: ENTER ANIMATION
   * ────────────────────────────────────────────────────────────────────────── */
  function runEnterAnimation(onComplete) {
    const overlay = document.getElementById("luxury-transition-overlay");
    if (!overlay) { if (onComplete) onComplete(); return; }

    const logoText = overlay.querySelector(".transition-logo-text");
    const subText = overlay.querySelector(".transition-sub-text");
    const progLine = overlay.querySelector(".transition-progress-line");

    const mainContainer = document.querySelector("main") || 
                          document.querySelector(".auth-page-wrapper") || 
                          document.body;

    const tl = gsap.timeline({
      onComplete: () => {
        overlay.style.pointerEvents = "none";
        gsap.set(overlay, { yPercent: 100 });
        if (progLine) gsap.set(progLine, { width: "0%" });
        isTransitioning = false;
        if (onComplete) onComplete();
      }
    });

    if (prefersReducedMotion) {
      tl.to(overlay, { opacity: 0, duration: 0.2 })
        .set(overlay, { yPercent: 100, opacity: 1 });
      return tl;
    }

    // 1. Logo ẩn nhẹ lên trên
    tl.to([logoText, subText], {
      y: -15,
      opacity: 0,
      duration: 0.25,
      ease: "power2.in"
    });

    // 2. Overlay trượt lên khỏi màn hình (-100%), để lộ trang mới
    tl.fromTo(overlay,
      { yPercent: 0 },
      { yPercent: -100, duration: CONFIG.enterDuration, ease: CONFIG.easeCurtain },
      "-=0.1"
    );

    // 3. Hero image xuất hiện bằng clip-path reveal
    const heroImage = document.querySelector(".hero-visual-frame img, .product-main-img img, .auth-visual-column");
    if (heroImage) {
      tl.fromTo(heroImage,
        { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)", scale: 1.06 },
        { clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 0%)", scale: 1.0, duration: 0.95, ease: CONFIG.easeContent },
        "-=0.45"
      );
    }

    // 4. Heading xuất hiện từng dòng bằng GSAP stagger
    const textMaskLines = document.querySelectorAll(".hero-editorial-title .text-mask-line, .page-banner .section-title, .product-detail-name");
    if (textMaskLines.length) {
      tl.fromTo(textMaskLines,
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.85, ease: CONFIG.easeContent },
        "-=0.6"
      );
    }

    // 5. Nội dung fade-up nhẹ
    const contentCards = document.querySelectorAll(".hero-editorial-desc, .hero-editorial-actions, .filter-sidebar, .products-layout, .product-card, .cart-layout, .checkout-layout, .auth-form-column");
    if (contentCards.length) {
      tl.fromTo(Array.from(contentCards).slice(0, 10),
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.05, duration: 0.75, ease: CONFIG.easeContent, clearProps: "transform,opacity" },
        "-=0.65"
      );
    }

    // 6. Reset main container
    gsap.set(mainContainer, { opacity: 1, scale: 1, clearProps: "transform,opacity" });

    return tl;
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 6. SHARED IMAGE TRANSITION (GSAP FLIP) PRODUCT CARD -> DETAIL
   * ────────────────────────────────────────────────────────────────────────── */
  function setupSharedImageFlip() {
    document.addEventListener("click", (e) => {
      const cardLink = e.target.closest("a[href*='product-detail.html']");
      if (!cardLink) return;

      const card = cardLink.closest(".product-card");
      if (!card) return;

      const cardImg = card.querySelector("img");
      if (cardImg && typeof Flip !== "undefined") {
        // Lưu trạng thái hình ảnh để Flip sang trang chi tiết
        activeSharedFlipData = {
          src: cardImg.src,
          rect: cardImg.getBoundingClientRect()
        };
      }
    }, true);
  }

  function executeSharedFlipOnDetail() {
    if (!activeSharedFlipData) return;
    const detailImg = document.getElementById("product-img");
    if (!detailImg) { activeSharedFlipData = null; return; }

    const clone = document.createElement("img");
    clone.src = activeSharedFlipData.src;
    clone.className = "flip-clone-active";
    clone.style.top = activeSharedFlipData.rect.top + "px";
    clone.style.left = activeSharedFlipData.rect.left + "px";
    clone.style.width = activeSharedFlipData.rect.width + "px";
    clone.style.height = activeSharedFlipData.rect.height + "px";
    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      const targetRect = detailImg.getBoundingClientRect();
      gsap.to(clone, {
        top: targetRect.top,
        left: targetRect.left,
        width: targetRect.width,
        height: targetRect.height,
        duration: 0.75,
        ease: "power3.inOut",
        onComplete: () => {
          clone.remove();
          activeSharedFlipData = null;
        }
      });
    });
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 7. CATEGORY FILTER TRANSITION (Fade + Subtle Slide)
   * ────────────────────────────────────────────────────────────────────────── */
  function hookCategoryTransitions() {
    const originalSetFilter = window.setFilter;
    if (typeof originalSetFilter === "function" && !window.setFilter.__hooked) {
      window.setFilter = function (key, value) {
        const grid = document.getElementById("products-grid");
        if (grid) {
          gsap.to(grid, {
            opacity: 0.3,
            x: -16,
            duration: 0.22,
            ease: "power2.in",
            onComplete: () => {
              originalSetFilter(key, value);
              setTimeout(() => {
                gsap.fromTo(grid,
                  { opacity: 0, x: 20 },
                  { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }
                );
              }, 60);
            }
          });
        } else {
          originalSetFilter(key, value);
        }
      };
      window.setFilter.__hooked = true;
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 8. SCRIPT RE-INITIALIZATION PER PAGE
   * ────────────────────────────────────────────────────────────────────────── */
  function reinitializePageScripts(pageName, newDoc) {
    // 1. Cập nhật Badge giỏ hàng
    if (typeof Cart !== "undefined" && typeof Cart.updateBadge === "function") {
      Cart.updateBadge();
    }

    // 2. Kích hoạt logic từng trang cụ thể
    if (pageName.includes("products.html")) {
      hookCategoryTransitions();
      if (typeof window.initFromURL === "function") window.initFromURL();
      if (typeof window.loadCategoryFilters === "function") window.loadCategoryFilters();
      if (typeof window.loadProducts === "function") window.loadProducts();
    } else if (pageName.includes("product-detail.html")) {
      if (typeof window.loadProduct === "function") {
        window.loadProduct();
        setTimeout(executeSharedFlipOnDetail, 100);
      }
    } else if (pageName.includes("cart.html")) {
      if (typeof window.renderFullCart === "function") window.renderFullCart();
    } else if (pageName.includes("favorites.html")) {
      if (typeof window.renderFavoritesPage === "function") window.renderFavoritesPage();
    } else if (pageName.includes("checkout.html")) {
      if (typeof window.initCheckout === "function") window.initCheckout();
    } else if (pageName.includes("auth.html")) {
      if (typeof window.checkLoggedInState === "function") window.checkLoggedInState();
    } else if (pageName.includes("index.html") || pageName === "" || pageName === "/") {
      if (typeof window.loadCategories === "function") window.loadCategories();
      if (typeof window.loadFeatured === "function") window.loadFeatured();
      if (typeof window.loadNew === "function") window.loadNew();
      if (typeof window.loadPromos === "function") window.loadPromos();
    }

    // 3. Refresh GSAP ScrollTrigger
    if (typeof ScrollTrigger !== "undefined") {
      setTimeout(() => ScrollTrigger.refresh(), 200);
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 9. MAIN NAVIGATION COORDINATOR: PageTransition.push()
   * ────────────────────────────────────────────────────────────────────────── */
  async function navigate(url, options = {}) {
    if (isTransitioning) return;
    isTransitioning = true;

    try {
      // Giai đoạn 1: Exit Animation (Curtain trượt lên, content thu nhẹ)
      await new Promise(resolve => runExitAnimation(resolve));

      // Giai đoạn 2: Loading & DOM Swap (Nạp trang song song, không fake delay)
      await fetchAndSwapPage(url);

      // Cập nhật lịch sử URL nếu không phải popstate
      if (!options.isPopState) {
        history.pushState({ url }, "", url);
      }

      // Giai đoạn 3: Enter Animation (Curtain trượt khỏi màn hình, Hero & Content reveal)
      await new Promise(resolve => runEnterAnimation(resolve));

    } catch (err) {
      console.warn("[VELOUR PageTransition] Client transition error, falling back to direct navigation:", err);
      // Fallback khi điều hướng lỗi hoặc tải trang chậm
      window.location.href = url;
    } finally {
      isTransitioning = false;
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 10. INTERCEPT LINKS & BROWSER EVENTS
   * ────────────────────────────────────────────────────────────────────────── */
  function shouldIntercept(anchor) {
    // Tắt hoàn toàn hiệu ứng màn đen che màn hình khi chuyển trang theo yêu cầu người dùng
    return false;
  }

  function handleDocumentClick(e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (isTransitioning) {
      e.preventDefault();
      return;
    }

    // Nếu click vào ô tìm kiếm header -> mở Fullscreen Search Overlay
    const searchInput = e.target.closest("#header-search-input");
    if (searchInput) {
      e.preventDefault();
      openSearch();
      return;
    }



    const anchor = e.target.closest("a[href]");
    if (!anchor || !shouldIntercept(anchor)) return;

    const href = anchor.getAttribute("href");
    const currentPath = location.pathname.split("/").pop() || "index.html";
    const targetPath = href.split("?")[0].split("#")[0].split("/").pop() || "index.html";

    // Nếu cùng trang và không có query mới thì bỏ qua
    if (targetPath === currentPath && !href.includes("?")) {
      return;
    }

    e.preventDefault();
    navigate(href);
  }

  // Xử lý nút Back/Forward của trình duyệt
  window.addEventListener("popstate", () => {
    navigate(window.location.href, { isPopState: true });
  });

  /* ──────────────────────────────────────────────────────────────────────────
   * 11. INITIALIZATION ON DOM READY
   * ────────────────────────────────────────────────────────────────────────── */
  function init() {
    ensureTransitionOverlay();
    ensureSearchOverlay();
    setupSharedImageFlip();
    hookCategoryTransitions();

    // Event delegation bắt tất cả link nội bộ
    document.addEventListener("click", handleDocumentClick, true);

    // Initial Enter Animation cho trang tải đầu tiên (nếu không có preloader)
    const hasPreloader = document.getElementById("luxury-preloader");
    if (!hasPreloader) {
      const heroImage = document.querySelector(".hero-visual-frame img, .product-main-img img");
      if (heroImage) {
        gsap.fromTo(heroImage,
          { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" },
          { clipPath: "polygon(0 0%, 100% 0%, 100% 0%, 0 0%)", duration: 1.0, ease: "power3.out", delay: 0.1 }
        );
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 12. EXPORT GLOBAL API (Tương đương PageTransitionProvider Context)
   * ────────────────────────────────────────────────────────────────────────── */
  window.PageTransition = {
    push: (url) => navigate(url),
    back: () => window.history.back(),
    openSearch: openSearch,
    closeSearch: closeSearch,
    isTransitioning: () => isTransitioning
  };

})(window, document);