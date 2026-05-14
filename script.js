/* =========================================================
   VRUSHAB — AI Visuals Creative Specialist
   Portfolio Script — script.js
   ========================================================= */

// ==================== CONFIGURATION ====================
// 🔴 EDIT THIS — Add / remove your asset filenames here
// All files must be inside the /ASSETS/ folder
const ASSETS = [
  { file: "shot 1 (2).mp4",                                          type: "video", title: "Shot 1" },
  { file: "shot 3.mp4",                                               type: "video", title: "Shot 3" },
  { file: "shot 4(A).mp4",                                            type: "video", title: "Shot 4" },
  { file: "shot 6.mp4",                                               type: "video", title: "Shot 6" },
  { file: "extra shot 1 (1).mp4",                                     type: "video", title: "Extra Shot 1" },
  { file: "Slow_zoom_in_motion_202605012354.mp4",                     type: "video", title: "Slow Zoom In" },
  { file: "Slow_zoom_out_motion_202605021701.mp4",                    type: "video", title: "Slow Zoom Out" },
  { file: "Slow_orbit_around_mace_202605021052.mp4",                  type: "video", title: "Orbit Around Mace" },
  { file: "Static_cinematic_slow_push_in_202605021702.mp4",           type: "video", title: "Cinematic Push In" },
  { file: "Slow_orbit_motion_202605072225.mp4",                       type: "video", title: "Slow Orbit" },
  { file: "Slow_push_out_motion_202605072225.mp4",                    type: "video", title: "Slow Push Out" },
  { file: "Convert_image_sketch_cartoon_style_202605071407.mp4",      type: "video", title: "Sketch to Cartoon" },
  { file: "Plane_declining_motion_unstable_…_202605081553.mp4",       type: "video", title: "Plane Declining" },
  { file: "2852badb-4cb7-4654-b7d4-3e7a8bc22591.mp4",               type: "video", title: "Cinematic Scene I" },
  { file: "34b44b63-9732-42a4-9f3e-3ccb7c1dcb21.mp4",               type: "video", title: "Cinematic Scene II" },
  { file: "7cc7ca9f-4158-4cb7-8e04-621766d517a3.mp4",               type: "video", title: "Cinematic Scene III" },
  { file: "d80c210f-5fe9-4f2a-b067-86013de5e0d5.mp4",               type: "video", title: "Visual Study" },
  { file: "video_urls.mp4",                                           type: "video", title: "Reel Preview" },
];
// ==================== END CONFIGURATION ====================


// ==================== GSAP SETUP ====================
gsap.registerPlugin(ScrollTrigger);


// ==================== LENIS SMOOTH SCROLL ====================
const lenis = new Lenis({ lerp: 0.08, smooth: true });

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);


// ==================== LOADER ====================
(function initLoader() {
  const loader    = document.getElementById('loader');
  const loaderBar = document.getElementById('loader-bar');
  const loaderPct = document.getElementById('loader-pct');

  let pct = 0;
  const tick = setInterval(() => {
    pct = Math.min(pct + Math.floor(Math.random() * 8) + 3, 100);
    loaderBar.style.width = pct + '%';
    loaderPct.textContent = pct + '%';

    if (pct >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        gsap.to(loader, {
          yPercent: -100,
          duration: 1.2,
          ease: 'power4.inOut',
          onComplete: () => {
            loader.style.display = 'none';
            startHeroAnim();
          }
        });
      }, 400);
    }
  }, 40);
})();


// ==================== HERO ANIMATION ====================
function startHeroAnim() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to('.hero-label', { opacity: 1, y: 0, duration: 0.8 })
    .to('#hl1', { y: '0%', opacity: 1, duration: 0.9 }, '-=0.4')
    .to('#hl2', { y: '0%', opacity: 1, duration: 0.9 }, '-=0.7')
    .to('#hl3', { y: '0%', opacity: 1, duration: 0.9 }, '-=0.7')
    .to('#hero-sub', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
    .to('#cta-btn', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5');
}


// ==================== CURSOR ====================
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function lerp() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(lerp);
  })();

  document.querySelectorAll('a, button, .g-item, [data-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
})();


// ==================== SCROLL PROGRESS BAR ====================
window.addEventListener('scroll', () => {
  const prog = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  document.getElementById('scroll-progress').style.width = (prog * 100) + '%';
});


// ==================== NAVBAR ====================
(function initNav() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  // Scrolled class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Active link on scroll
  const sectionIds = ['hero', 'about', 'work', 'contact'];
  const navMap = {
    hero:    document.getElementById('nav-home'),
    about:   document.getElementById('nav-about'),
    work:    document.getElementById('nav-work'),
    contact: document.getElementById('nav-contact'),
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        sectionIds.forEach(s => navMap[s] && navMap[s].classList.remove('active'));
        const id = e.target.id;
        if (navMap[id]) navMap[id].classList.add('active');
      }
    });
  }, { threshold: 0.3 });

  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();


// ==================== THREE.JS SCENE ====================
(function initThree() {
  const canvas = document.getElementById('webgl-canvas');
  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 14;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // ── Torus Knot — main hero 3D model ──
  const geoKnot = new THREE.TorusKnotGeometry(3.2, 0.85, 350, 24);
  const matKnot = new THREE.PointsMaterial({
    size: 0.022,
    color: 0x00FFD1,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const knot = new THREE.Points(geoKnot, matKnot);
  scene.add(knot);

  // ── Inner Wireframe Ring ──
  const geoRing = new THREE.TorusGeometry(4.5, 0.015, 4, 120);
  const matRing = new THREE.MeshBasicMaterial({ color: 0xFFD166, transparent: true, opacity: 0.2 });
  const ring = new THREE.Mesh(geoRing, matRing);
  ring.rotation.x = Math.PI / 2;
  scene.add(ring);

  // ── Background Starfield ──
  const isMobile = window.innerWidth <= 768;
  const starGeo = new THREE.BufferGeometry();
  const starCount = isMobile ? 800 : 2500; // Fewer stars on mobile for performance
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) {
    starPos[i] = (Math.random() - 0.5) * 50;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.012,
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // ── Mouse parallax ──
  let tX = 0, tY = 0;
  document.addEventListener('mousemove', e => {
    tX = (e.clientX / window.innerWidth  - 0.5) * 0.6;
    tY = (e.clientY / window.innerHeight - 0.5) * 0.4;
  });

  // ── Resize ──
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ── Render loop ──
  const clock = new THREE.Clock();
  (function animate() {
    const t = clock.getElapsedTime();

    knot.rotation.y = t * 0.18 + tX * 0.5;
    knot.rotation.x = t * 0.10 + tY * 0.4;
    ring.rotation.z = t * 0.06;
    stars.rotation.y = t * 0.02;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  })();

  // ── GSAP ScrollTrigger scroll continuity ──
  // Hero → About: knot shrinks and moves right
  gsap.to(knot.position, {
    x: 5, y: 1.5, z: -4,
    ease: 'none',
    scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'top top', scrub: 1.5 }
  });
  gsap.to(knot.scale, {
    x: 0.45, y: 0.45, z: 0.45,
    ease: 'none',
    scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'top top', scrub: 1.5 }
  });

  // About → Work: shrinks further, shifts
  gsap.to(knot.position, {
    x: -3, y: 2, z: -7,
    ease: 'none',
    scrollTrigger: { trigger: '#work', start: 'top bottom', end: 'top top', scrub: 1.5 }
  });

  // Work → Contact: grows back, centered
  gsap.to(knot.position, {
    x: 0, y: 0, z: 0,
    ease: 'none',
    scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'top top', scrub: 1.5 }
  });
  gsap.to(knot.scale, {
    x: 1.2, y: 1.2, z: 1.2,
    ease: 'none',
    scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'top top', scrub: 1.5 }
  });

  // Colour shift to gold in gallery section
  gsap.to(matKnot.color, {
    r: 1, g: 0.82, b: 0.4,
    ease: 'none',
    scrollTrigger: { trigger: '#work', start: 'top bottom', end: 'center center', scrub: 1 }
  });
  gsap.to(matKnot.color, {
    r: 0, g: 1, b: 0.82,
    ease: 'none',
    scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'top top', scrub: 1 }
  });
})();


// ==================== ABOUT HORIZONTAL SCROLL ====================
(function initHorizontalScroll() {
  if (window.innerWidth <= 768) return; // Skip on mobile
  const wrap = document.getElementById('h-scroll-wrap');
  if (!wrap) return;

  const totalWidth = wrap.scrollWidth - window.innerWidth;

  gsap.to(wrap, {
    x: () => -totalWidth,
    ease: 'none',
    scrollTrigger: {
      trigger: '#about',
      start: 'top top',
      end: () => '+=' + (totalWidth + window.innerWidth),
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
    }
  });
})();


// ==================== HERO PARALLAX ====================
gsap.to('.hero-content', {
  y: 180,
  opacity: 0,
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  }
});


// ==================== REEL ZOOM REVEAL ====================
(function initReel() {
  // Pick the first video for reel — use the largest/best one
  const reelSrc = 'ASSETS/' + ASSETS[0].file;
  const reelVid = document.getElementById('reel-video');
  reelVid.src = reelSrc;

  gsap.fromTo('#reel-inner',
    { scale: 0.65 },
    {
      scale: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: '#reel',
        start: 'top bottom',
        end: 'center center',
        scrub: true,
      }
    }
  );
})();


// ==================== GALLERY BUILDER ====================
(function buildGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  ASSETS.forEach((asset, i) => {
    const item = document.createElement('div');
    item.className = 'g-item';
    item.setAttribute('data-index', i);
    item.setAttribute('data-type', asset.type);

    // Video element — using poster-less lazy approach
    const media = document.createElement('video');
    media.src        = 'ASSETS/' + asset.file;
    media.muted      = true;
    media.loop       = true;
    media.playsInline = true;
    media.preload    = 'metadata'; // Only load metadata first — saves bandwidth
    media.setAttribute('playsinline', '');

    // Overlay
    const overlay = document.createElement('div');
    overlay.className = 'g-overlay';
    overlay.innerHTML = `
      <div>
        <p class="g-title">${asset.title}</p>
        <span class="g-type-tag">AI VIDEO</span>
      </div>
    `;

    // Play icon
    const playIcon = document.createElement('div');
    playIcon.className = 'g-play-icon';
    playIcon.innerHTML = `<svg width="18" height="20" viewBox="0 0 18 20" fill="none"><path d="M1 1L17 10L1 19V1Z" fill="#00FFD1"/></svg>`;

    item.appendChild(media);
    item.appendChild(overlay);
    item.appendChild(playIcon);
    grid.appendChild(item);
  });

  // ── Lazy autoplay on IntersectionObserver ──
  const ioPlay = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const vid = entry.target.querySelector('video');
      if (!vid) return;
      if (entry.isIntersecting) {
        vid.play().catch(() => {}); // Silently ignore autoplay block
      } else {
        vid.pause();
      }
    });
  }, { rootMargin: '100px 0px', threshold: 0.1 });

  document.querySelectorAll('.g-item').forEach(item => ioPlay.observe(item));

  // ── Stagger entrance animation ──
  const ioReveal = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseFloat(el.getAttribute('data-delay') || 0);
        gsap.to(el, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          delay: delay,
          ease: 'power3.out',
        });
        ioReveal.unobserve(el);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.g-item').forEach((item, i) => {
    gsap.set(item, { y: 50, scale: 0.95, opacity: 0 });
    item.setAttribute('data-delay', (i % 3) * 0.08);
    ioReveal.observe(item);
  });

  // ── 3D Tilt on hover (desktop only) ──
  if (window.innerWidth > 768) {
    document.querySelectorAll('.g-item').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r    = card.getBoundingClientRect();
        const cx   = (e.clientX - r.left) / r.width  - 0.5;
        const cy   = (e.clientY - r.top)  / r.height - 0.5;
        card.style.transform =
          `perspective(1000px) rotateY(${cx * 14}deg) rotateX(${-cy * 10}deg) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
      });
    });
  }

  // ── Gallery Filter ──
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.g-item').forEach(item => {
        const type = item.getAttribute('data-type');
        if (filter === 'all' || type === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
})();


// ==================== LIGHTBOX ====================
(function initLightbox() {
  const lb       = document.getElementById('lightbox');
  const lbMedia  = document.getElementById('lb-media');
  const lbCap    = document.getElementById('lb-caption');
  const lbClose  = document.getElementById('lb-close');
  const lbPrev   = document.getElementById('lb-prev');
  const lbNext   = document.getElementById('lb-next');
  const lbBack   = document.getElementById('lb-backdrop');

  let current = 0;

  function openLb(idx) {
    current = ((idx % ASSETS.length) + ASSETS.length) % ASSETS.length;
    const a = ASSETS[current];
    lbMedia.innerHTML = '';

    const vid = document.createElement('video');
    vid.src = 'ASSETS/' + a.file;
    vid.controls = true;
    vid.autoplay = true;
    vid.muted = false;
    vid.style.maxWidth = '90vw';
    vid.style.maxHeight = '82vh';
    lbMedia.appendChild(vid);

    lbCap.textContent = a.title;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lb.classList.remove('open');
    lbMedia.innerHTML = '';
    document.body.style.overflow = '';
  }

  // Attach click to gallery items
  document.getElementById('gallery-grid').addEventListener('click', e => {
    const item = e.target.closest('.g-item');
    if (!item) return;
    openLb(parseInt(item.getAttribute('data-index')));
  });

  lbClose.addEventListener('click', closeLb);
  lbBack.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', () => openLb(current - 1));
  lbNext.addEventListener('click', () => openLb(current + 1));

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openLb(current - 1);
    if (e.key === 'ArrowRight') openLb(current + 1);
  });

  // ── Swipe gestures for mobile ──
  let touchStartX = 0;
  lb.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) { // Minimum swipe distance
      dx < 0 ? openLb(current + 1) : openLb(current - 1);
    }
  }, { passive: true });
})();
