/* ============================================
   INDEX.JS — Starfield + Image Sequence + Nav
   + Scroll Reveal + Counter Animation
   ============================================ */

(function () {
  'use strict';

  // ─── STARFIELD ─────────────────────────────
  const starCanvas = document.getElementById('starfield-canvas');
  const starCtx    = starCanvas.getContext('2d');

  let stars = [];
  const STAR_COUNT = 420;

  function resizeStarfield() {
    starCanvas.width  = window.innerWidth;
    starCanvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height,
        radius: Math.random() * 1.6 + 0.2,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.015 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        hue: Math.random() > 0.85 ? (Math.random() > 0.5 ? 190 : 270) : 0,
        saturation: Math.random() > 0.85 ? 60 : 0,
      });
    }
  }

  function drawNebula(time) {
    const nebulae = [
      { x: starCanvas.width * 0.75, y: starCanvas.height * 0.3, r: 350, h: 260, s: 50, a: 0.025 },
      { x: starCanvas.width * 0.2,  y: starCanvas.height * 0.7, r: 280, h: 300, s: 40, a: 0.018 },
      { x: starCanvas.width * 0.6,  y: starCanvas.height * 0.8, r: 200, h: 190, s: 60, a: 0.015 },
    ];

    nebulae.forEach((n, i) => {
      const offset = Math.sin(time * 0.0003 + i) * 20;
      const gradient = starCtx.createRadialGradient(
        n.x + offset, n.y + offset, 0,
        n.x + offset, n.y + offset, n.r
      );
      gradient.addColorStop(0, `hsla(${n.h}, ${n.s}%, 50%, ${n.a})`);
      gradient.addColorStop(0.5, `hsla(${n.h}, ${n.s}%, 30%, ${n.a * 0.5})`);
      gradient.addColorStop(1, 'transparent');
      starCtx.fillStyle = gradient;
      starCtx.fillRect(0, 0, starCanvas.width, starCanvas.height);
    });
  }

  function drawStars(time) {
    starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    drawNebula(time);

    stars.forEach(star => {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset);
      const alpha   = star.alpha * (0.6 + 0.4 * twinkle);
      const radius  = star.radius * (0.85 + 0.15 * twinkle);

      starCtx.beginPath();
      starCtx.arc(star.x, star.y, radius, 0, Math.PI * 2);

      if (star.hue > 0) {
        starCtx.fillStyle = `hsla(${star.hue}, ${star.saturation}%, 80%, ${alpha})`;
      } else {
        starCtx.fillStyle = `rgba(230, 230, 245, ${alpha})`;
      }
      starCtx.fill();

      if (star.radius > 1.0) {
        starCtx.beginPath();
        starCtx.arc(star.x, star.y, radius * 2.5, 0, Math.PI * 2);
        starCtx.fillStyle = star.hue > 0
          ? `hsla(${star.hue}, ${star.saturation}%, 70%, ${alpha * 0.08})`
          : `rgba(200, 200, 240, ${alpha * 0.06})`;
        starCtx.fill();
      }
    });
  }

  function animateStarfield(time) {
    drawStars(time);
    requestAnimationFrame(animateStarfield);
  }

  resizeStarfield();
  createStars();
  requestAnimationFrame(animateStarfield);

  window.addEventListener('resize', () => {
    resizeStarfield();
    createStars();
  });


  // ─── IMAGE SEQUENCE PLAYER ────────────────
  const monsterDisplay = document.getElementById('monster-display');

  const FRAME_PREFIX = 'imagens/Armored_alien_retracts_helmet_re…_202605221558_';
  const FRAME_COUNT  = 80;
  const FRAME_RATE   = 24;
  const FRAME_INTERVAL = 1000 / FRAME_RATE;

  let frames        = [];
  let loadedCount   = 0;
  let currentFrame  = 0;
  let lastFrameTime = 0;
  let sequencePlaying = false;

  function padNumber(num, length) {
    return String(num).padStart(length, '0');
  }

  function loadFrames() {
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `${FRAME_PREFIX}${padNumber(i, 3)}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === 1) {
          monsterDisplay.src = img.src;
          monsterDisplay.classList.add('loaded');
        }
        if (loadedCount === FRAME_COUNT && !sequencePlaying) {
          sequencePlaying = true;
          requestAnimationFrame(playSequence);
        }
      };
      frames[i] = img;
    }
  }

  function playSequence(timestamp) {
    if (!lastFrameTime) lastFrameTime = timestamp;
    const elapsed = timestamp - lastFrameTime;

    if (elapsed >= FRAME_INTERVAL) {
      currentFrame = (currentFrame + 1) % FRAME_COUNT;
      monsterDisplay.src = frames[currentFrame].src;
      lastFrameTime = timestamp - (elapsed % FRAME_INTERVAL);
    }

    requestAnimationFrame(playSequence);
  }

  loadFrames();


  // ─── NAVIGATION ────────────────────────────
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Active link handling
  const allNavLinks = document.querySelectorAll('.nav__link');
  allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      allNavLinks.forEach(l => l.classList.remove('nav__link--active'));
      e.currentTarget.classList.add('nav__link--active');
    });
  });


  // ─── PARALLAX (subtle mouse-based) ────────
  const heroContent = document.querySelector('.hero__content');

  document.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 768) return;

    const x = (e.clientX / window.innerWidth  - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    if (heroContent) {
      heroContent.style.transform = `translate(${x * -8}px, ${y * -5}px)`;
    }
  });


  // ─── SCROLL REVEAL ────────────────────────
  const revealElements = document.querySelectorAll('.noticia-card, .noticias__header, .stat, .galeria__header, .galeria__item, .downloads__inner');

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });


  // ─── COUNTER ANIMATION ────────────────────
  const statNumbers = document.querySelectorAll('.stat__number');

  function formatNumber(n) {
    return n.toLocaleString('pt-BR');
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out-quart
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * target);
      el.textContent = formatNumber(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));


  // ─── CTA BUTTON ────────────────────────────
  const ctaBtn = document.getElementById('hero-cta');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      document.getElementById('noticias').scrollIntoView({ behavior: 'smooth' });
    });
  }


  // ─── LIGHTBOX ──────────────────────────────
  const lightbox    = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.galeria__item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.galeria__img');
      const cap = item.querySelector('.galeria__caption');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCap.textContent = cap ? cap.textContent : '';
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });


  // ─── SCROLL SPY (active nav link) ──────────
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        allNavLinks.forEach(l => l.classList.remove('nav__link--active'));
        const activeLink = document.querySelector(`.nav__link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('nav__link--active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

})();
