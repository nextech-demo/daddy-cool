document.addEventListener("DOMContentLoaded", function () {
  /* ── 1. GSAP REGISTER (must be first) ── */
  gsap.registerPlugin(ScrollTrigger);

  /* ── 2. LENIS SMOOTH SCROLL ── */
  const lenis = new Lenis({ lerp: 0.08, smooth: true });
  // Connect Lenis ticker to GSAP ScrollTrigger
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  /* ── 2b. MOBILE NAVIGATION MENU TOGGLE ── */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const hamburgerLine1 = document.getElementById("hamburger-line-1");
  const hamburgerLine2 = document.getElementById("hamburger-line-2");
  const hamburgerLine3 = document.getElementById("hamburger-line-3");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
      const isOpen = !mobileMenu.classList.contains("hidden");

      if (isOpen) {
        // Transform to "X"
        hamburgerLine1.style.transform = "translateY(5px) rotate(45deg)";
        hamburgerLine2.style.opacity = "0";
        hamburgerLine3.style.transform = "translateY(-5px) rotate(-45deg)";
      } else {
        // Reset to Hamburger
        hamburgerLine1.style.transform = "none";
        hamburgerLine2.style.opacity = "1";
        hamburgerLine3.style.transform = "none";
      }
    });
  }

  /* ── 2c. SMOOTH SCROLL INTERCEPT FOR ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();

        // Close mobile menu if it is open
        if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
          mobileMenu.classList.add("hidden");
          hamburgerLine1.style.transform = "none";
          hamburgerLine2.style.opacity = "1";
          hamburgerLine3.style.transform = "none";
        }

        lenis.scrollTo(targetEl, {
          offset: -80, // Offset for sticky navbar
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    });
  });

  /* ── 3. HERO PARALLAX ── */
  gsap.to("#hero-bg-parallax", {
    yPercent: 20,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  /* ── 4. HERO H1 LINE REVEAL (on load) ── */
  // Set initial hidden state via GSAP, not CSS
  gsap.set(".hero-line-inner", { yPercent: 110, opacity: 0 });
  gsap.to(".hero-line-inner", {
    yPercent: 0,
    opacity: 1,
    duration: 1,
    ease: "power4.out",
    stagger: 0.15,
    delay: 0.1,
  });
  gsap.set(["#hero-desc", "#hero-btns"], { opacity: 0, y: 30 });
  gsap.to(["#hero-desc", "#hero-btns"], {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.2,
    delay: 0.7,
  });

  /* ── 5. SCROLL-IN ANIMATIONS FOR SECTIONS ── */
  gsap.utils.toArray(".gsap-fade-up").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none none",
      },
    });
  });

  /* ── 6. GALLERY STAGGER ── */
  gsap.set("#gallery-grid .gallery-card", { opacity: 0, y: 60 });
  gsap.to("#gallery-grid .gallery-card", {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.1,
    scrollTrigger: {
      trigger: "#gallery-grid",
      start: "top 85%",
    },
  });

  /* ── 7. REVIEWS STAGGER ── */
  gsap.from("#reviews-grid .review-card", {
    opacity: 0,
    y: 50,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.18,
    scrollTrigger: {
      trigger: "#reviews-grid",
      start: "top 85%",
    },
  });

  /* ── 8. SWIPER ── */
  new Swiper(".menuSwiper", {
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    slidesPerView: 1,
    spaceBetween: 24,
    navigation: {
      nextEl: ".swiper-button-next-custom",
      prevEl: ".swiper-button-prev-custom",
    },
    pagination: { el: ".swiper-pagination", clickable: true },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
      1280: { slidesPerView: 4 },
    },
    loop: true,
    lazy: true,
  });

  /* ── 9. GLIGHTBOX ── */
  GLightbox({
    selector: ".glightbox",
    touchNavigation: true,
    loop: true,
    zoomable: true,
    draggable: true,
    openEffect: "fade",
    closeEffect: "fade",
  });
});
