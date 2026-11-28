/**
 * ============================================================================
 * VELOUR LUXURY FASHION – CREATIVE GSAP & LENIS SMOOTH SCROLL ENGINE
 * Designed for Awwwards-Level Luxury Minimalist & Editorial Fashion E-Commerce
 * ============================================================================
 * Core Features:
 *  1. Smooth Scrolling (Lenis) seamlessly synchronized with GSAP ScrollTrigger
 *  2. Luxury Preloader with editorial progress line & curtain reveal
 *  3. [Effect #1] Hero Image Reveal with clip-path mask & image scale
 *  4. [Effect #2] Multi-layer Parallax Scroll for images & floating typography
 *  5. [Effect #3] Stagger Product Reveal with smooth 3D hover interactions
 *  6. [Effect #4] Editorial Text Mask Animation (Vogue/Saint Laurent style)
 *  7. [Effect #5] Smooth Cart Drawer powered by GSAP Timeline & badge bounce
 *  8. Animated Number Counters (0 -> 28+, 0 -> 20+, 0 -> 50+)
 *  9. Full compatibility with REST API & MongoDB QuanLyBanQuanAo
 * ============================================================================
 */

(function () {
  "use strict";

  if (typeof gsap === "undefined") {
    console.warn("⚠️ [VELOUR] GSAP CDN not loaded.");
    return;
  }

  // Register GSAP plugins
  if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
  if (typeof Flip !== "undefined") gsap.registerPlugin(Flip);

  console.log("%c✦ VELOUR AWWWARDS LUXURY GSAP ENGINE INITIALIZED ✦", "background: #171717; color: #B69B72; font-family: serif; font-size: 13px; font-weight: bold; padding: 6px 14px; border: 1px solid #B69B72; border-radius: 2px;");

  const EASE_OUT = "power3.out";
  const EASE_EXPO = "expo.out";
  const EASE_POWER4 = "power4.out";
  const EASE_BACK = "back.out(1.7)";

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return [...(ctx || document).querySelectorAll(sel)]; }

  /* ──────────────────────────────────────────────────────────────────────────
   * 1. LENIS SMOOTH SCROLL SYNCHRONIZATION
   * ────────────────────────────────────────────────────────────────────────── */
  let lenisInstance = null;

  function initSmoothScroll() {
    if (typeof Lenis === "undefined") return;

    lenisInstance = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    if (typeof ScrollTrigger !== "undefined") {
      lenisInstance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 2. LUXURY PRELOADER
   * ────────────────────────────────────────────────────────────────────────── */
  function initPreloader() {
    const preloader = $("#luxury-preloader");
    if (!preloader) {
      initHeroAnimations();
      return;
    }

    const bar = $("#preloader-bar");
    const count = $("#preloader-count");
    const brand = $(".preloader-brand", preloader);
    const sub = $(".preloader-sub", preloader);

    const tl = gsap.timeline({
      onComplete: () => {
        // Curtain lift reveal
        gsap.to(preloader, {
          yPercent: -100,
          duration: 1.1,
          ease: "power4.inOut",
          onComplete: () => {
            preloader.remove();
            if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
          }
        });
        // Kích hoạt chuỗi animation Hero ngay khi rèm bắt đầu mở
        initHeroAnimations();
      }
    });

    // Brand and subtitle subtle fade
    tl.from([brand, sub], {
      opacity: 0,
      y: 18,
      stagger: 0.15,
      duration: 0.6,
      ease: EASE_OUT
    });

    // Progress bar fill & counter
    const progressObj = { val: 0 };
    tl.to(progressObj, {
      val: 100,
      duration: 1.1,
      ease: "power2.inOut",
      onUpdate: () => {
        const rounded = Math.floor(progressObj.val);
        if (bar) bar.style.width = rounded + "%";
        if (count) count.innerText = (rounded < 10 ? "0" + rounded : rounded) + "%";
      }
    }, "-=0.2");
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 3. [EFFECT #1 & #4] HERO IMAGE REVEAL & TEXT MASK ANIMATION
   * ────────────────────────────────────────────────────────────────────────── */
  function initHeroAnimations() {
    const hero = $(".hero-luxury");
    if (!hero) return;

    const tl = gsap.timeline({ delay: 0.1 });

    // [Effect #4] Text Mask Animation: Dòng chữ trượt lên từ mặt nạ
    const textLines = $$(".hero-editorial-title .text-mask-line", hero);
    if (textLines.length) {
      tl.fromTo(textLines, 
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: EASE_POWER4
        }
      );
    }

    // Editorial Tag & Description
    const tag = $(".hero-editorial-tag", hero);
    const desc = $(".hero-editorial-desc", hero);
    const actionBtns = $$(".hero-editorial-actions > *", hero);
    const stats = $$(".hero-editorial-stats .stat-item-luxury", hero);

    if (tag) {
      tl.fromTo(tag, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: EASE_OUT }, "-=0.9");
    }
    if (desc) {
      tl.fromTo(desc, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.8, ease: EASE_OUT }, "-=0.8");
    }
    if (actionBtns.length) {
      tl.fromTo(actionBtns, 
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.6,
          ease: EASE_BACK
        }, 
        "-=0.6"
      );
    }
    if (stats.length) {
      tl.fromTo(stats, 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: EASE_OUT
        }, 
        "-=0.5"
      );
    }

    // [Effect #1] Hero Image Reveal với Clip-path
    const mask = $("#hero-mask");
    const img = $("#hero-img");
    const badge = $("#hero-badge");

    const heroFrame = $("#hero-frame");
    if (heroFrame) {
      tl.fromTo(heroFrame,
        { opacity: 0, scale: 0.96, y: 24 },
        { opacity: 1, scale: 1, y: 0, duration: 1.0, ease: "power3.out" },
        "-=0.9"
      );
    }

    if (badge) {
      tl.fromTo(badge, 
        { opacity: 0, y: 35, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: EASE_BACK
        }, 
        "-=0.8"
      );
    }

    // Kích hoạt bộ đếm số
    initCounterAnimation();
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 4. ANIMATED NUMBER COUNTERS (0 -> 28+, 0 -> 20+, 0 -> 50+)
   * ────────────────────────────────────────────────────────────────────────── */
  function initCounterAnimation() {
    const stats = [
      { id: "stat-sanpham", target: 28, suffix: "+" },
      { id: "stat-khachhang", target: 20, suffix: "+" },
      { id: "stat-donhang", target: 50, suffix: "+" }
    ];

    stats.forEach(item => {
      const el = document.getElementById(item.id);
      if (!el) return;
      const counter = { val: 0 };
      gsap.to(counter, {
        val: item.target,
        duration: 2.0,
        ease: "power2.out",
        delay: 0.5,
        onUpdate: () => {
          el.innerText = Math.floor(counter.val) + item.suffix;
        }
      });
    });
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 5. [EFFECT #2] PARALLAX SCROLLING
   * ────────────────────────────────────────────────────────────────────────── */
  function initParallax() {
    if (typeof ScrollTrigger === "undefined") return;

    // Parallax cho Hero visual
    const heroVisual = $("#hero-frame");
    if (heroVisual) {
      gsap.to(heroVisual, {
        scrollTrigger: {
          trigger: heroVisual,
          start: "top center",
          end: "bottom top",
          scrub: 1.2
        },
        y: 60,
        ease: "none"
      });
    }

    // Parallax cho các element có thuộc tính data-parallax
    $$("[data-parallax]").forEach(el => {
      const speed = parseFloat(el.dataset.parallax || 0.1);
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5
        },
        y: speed * 250,
        ease: "none"
      });
    });
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 6. [EFFECT #3] STAGGER PRODUCT REVEAL & INTERACTIVE CARDS
   * ────────────────────────────────────────────────────────────────────────── */
  function animateCardsStagger(container) {
    if (!container) return;
    const cards = $$(".product-card:not(.gsap-revealed), .category-card:not(.gsap-revealed)", container);
    if (!cards.length) return;

    cards.forEach(c => c.classList.add("gsap-revealed"));

    gsap.fromTo(cards,
      {
        opacity: 0,
        y: 45,
        scale: 0.95
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.08,
        duration: 0.75,
        ease: EASE_OUT,
        clearProps: "transform,opacity",
        onComplete: () => {
          if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
        }
      }
    );

    // Gắn hiệu ứng tương tác cao cấp
    initLuxuryCardHovers(cards);
  }

  function initCardsObserver() {
    const grids = [
      "#featured-products",
      "#new-products",
      "#categories-grid",
      "#products-grid",
      ".products-grid"
    ];

    grids.forEach(sel => {
      const el = $(sel);
      if (!el) return;

      const observer = new MutationObserver(() => {
        animateCardsStagger(el);
      });
      observer.observe(el, { childList: true, subtree: true });

      // Nếu đã có DOM sẵn
      animateCardsStagger(el);
    });
  }

  function initLuxuryCardHovers(cards) {
    cards.forEach(card => {
      if (card.dataset.luxuryHover) return;
      card.dataset.luxuryHover = "true";

      const img = $("img", card);
      const addBtn = $(".product-card-add", card);

      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -8,
          boxShadow: "0 18px 40px rgba(23, 23, 23, 0.1)",
          duration: 0.4,
          ease: EASE_OUT
        });
        if (img) {
          gsap.to(img, { scale: 1.08, duration: 0.6, ease: EASE_OUT });
        }
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          boxShadow: "0 2px 6px rgba(23, 23, 23, 0.04)",
          duration: 0.4,
          ease: EASE_OUT
        });
        if (img) {
          gsap.to(img, { scale: 1.0, duration: 0.6, ease: EASE_OUT });
        }
      });

      if (addBtn) {
        addBtn.addEventListener("mouseenter", () => {
          gsap.to(addBtn, { scale: 1.2, rotate: 90, duration: 0.25, ease: EASE_BACK });
        });
        addBtn.addEventListener("mouseleave", () => {
          gsap.to(addBtn, { scale: 1, rotate: 0, duration: 0.25, ease: EASE_OUT });
        });
        addBtn.addEventListener("click", () => {
          triggerCartBadgeBounce();
        });
      }
    });
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 7. [EFFECT #5] SMOOTH CART DRAWER POWERED BY GSAP
   * ────────────────────────────────────────────────────────────────────────── */
  let cartTimeline = null;

  function initSmoothCartDrawer() {
    const overlay = $("#cart-overlay");
    const drawer = $("#cart-drawer");
    const openBtn = $("#cart-btn");
    const closeBtn = $("#cart-close");

    if (!overlay || !drawer) return;

    // Thiết lập vị trí ban đầu bằng GSAP
    gsap.set(drawer, { xPercent: 100 });
    gsap.set(overlay, { opacity: 0, display: "none" });

    function openDrawer() {
      if (cartTimeline) cartTimeline.kill();

      if (typeof window.renderCart === "function") window.renderCart();

      overlay.style.display = "block";

      cartTimeline = gsap.timeline();
      cartTimeline
        .to(overlay, { opacity: 1, duration: 0.4, ease: "power2.out" })
        .to(drawer, { xPercent: 0, duration: 0.65, ease: EASE_EXPO }, "-=0.35");

      const cartItemEls = document.querySelectorAll("#cart-items .cart-item");
      if (cartItemEls.length > 0) {
        cartTimeline.from(cartItemEls, {
          opacity: 0,
          x: 30,
          stagger: 0.06,
          duration: 0.45,
          ease: EASE_OUT
        }, "-=0.3");
      }
    }

    function closeDrawer() {
      if (cartTimeline) cartTimeline.kill();

      cartTimeline = gsap.timeline({
        onComplete: () => {
          overlay.style.display = "none";
        }
      });

      cartTimeline
        .to(drawer, { xPercent: 100, duration: 0.5, ease: "power3.in" })
        .to(overlay, { opacity: 0, duration: 0.35, ease: "power2.in" }, "-=0.25");
    }

    if (openBtn) {
      openBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openDrawer();
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (overlay) overlay.addEventListener("click", closeDrawer);

    // Xuất ra global để các trang khác có thể gọi
    window.VelourCartDrawer = { open: openDrawer, close: closeDrawer };
  }

  function triggerCartBadgeBounce() {
    const badge = $("#cart-badge");
    if (!badge) return;
    gsap.fromTo(badge,
      { scale: 0.4 },
      { scale: 1.4, duration: 0.22, ease: EASE_BACK, yoyo: true, repeat: 1 }
    );
  }

  // Tự động kết nối với giỏ hàng Cart.updateBadge
  if (window.Cart && typeof window.Cart.updateBadge === "function") {
    const originalUpdateBadge = window.Cart.updateBadge;
    window.Cart.updateBadge = function () {
      originalUpdateBadge.apply(this, arguments);
      triggerCartBadgeBounce();
    };
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 8. BRAND STORY & LOOKBOOK SCROLL REVEALS
   * ────────────────────────────────────────────────────────────────────────── */
  function initEditorialSections() {
    if (typeof ScrollTrigger === "undefined") return;

    // Brand story reveal
    const brandStory = $(".brand-story-section");
    if (brandStory) {
      gsap.from($(".brand-story-img-wrap", brandStory), {
        scrollTrigger: {
          trigger: brandStory,
          start: "top 80%"
        },
        opacity: 0,
        x: -50,
        duration: 1.0,
        ease: EASE_EXPO
      });

      gsap.from($(".brand-story-content > *", brandStory), {
        scrollTrigger: {
          trigger: brandStory,
          start: "top 75%"
        },
        opacity: 0,
        y: 35,
        stagger: 0.12,
        duration: 0.8,
        ease: EASE_OUT
      });
    }

    // Lookbook cards cascade
    const lookbook = $("#lookbook");
    if (lookbook) {
      gsap.from($(".lookbook-card", lookbook), {
        scrollTrigger: {
          trigger: lookbook,
          start: "top 78%"
        },
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.9,
        ease: EASE_EXPO
      });
    }

    // Section headers reveal
    $$(".section-header").forEach(sh => {
      gsap.from(sh.children, {
        scrollTrigger: {
          trigger: sh,
          start: "top 85%"
        },
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.7,
        ease: EASE_OUT
      });
    });
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * 9. NAVBAR SCROLL INTERACTION (Smart Hide/Show on scroll)
   * ────────────────────────────────────────────────────────────────────────── */
  function initSmartNavbar() {
    const header = $("#header");
    if (!header) return;

    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

      // Giữ cố định header luôn luôn hiển thị và thêm nền mờ bóng nhẹ khi cuộn
      if (currentScroll > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }

      // Đảm bảo header luôn hiển thị 100%, không bị ẩn đi khi cuộn xuống
      gsap.set(header, { yPercent: 0 });
    }, { passive: true });
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * BOOTSTRAP
   * ────────────────────────────────────────────────────────────────────────── */
  function boot() {
    initSmoothScroll();
    initPreloader();
    initParallax();
    initCardsObserver();
    initSmoothCartDrawer();
    initEditorialSections();
    initSmartNavbar();

    window.addEventListener("load", () => {
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  // Export to global for direct API invocation
  window.VelourLuxury = {
    lenis: () => lenisInstance,
    refresh: () => typeof ScrollTrigger !== "undefined" && ScrollTrigger.refresh(),
    triggerCartBounce: triggerCartBadgeBounce
  };
})();
