// ========= UTIL: helpers =========
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// ========= 1) PRELOADER =========
(function preloader() {
  const pre = $('#preloader');
  const body = document.body;

  if (!pre) return;

  // Prevent scroll while loader is up
  body.style.overflow = 'hidden';

  // 3s: reveal text
  setTimeout(() => {
    pre.classList.add('show-text'); // CSS already fades .loader-text
  }, 3000);

  // 4s: hide loader + allow page
  setTimeout(() => {
    pre.style.opacity = '0';
    pre.style.transition = 'opacity 500ms ease';
    pre.addEventListener('transitionend', () => {
      pre.remove();
    }, { once: true });
    body.style.overflow = ''; // restore scroll
  }, 4000);
})();

// ========= 2) NAV / SIDE NAV =========
(function navAndSideNav() {
  const hamburger = $('.hamburger');
  const sideNav = $('#sideNav');
  const closeBtn = sideNav ? sideNav.querySelector('.close-btn') : null;

  const openSide = () => sideNav && sideNav.classList.add('active');
  const closeSide = () => sideNav && sideNav.classList.remove('active');

  if (hamburger && sideNav) hamburger.addEventListener('click', openSide);
  if (closeBtn) closeBtn.addEventListener('click', closeSide);

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSide();
  });

  // Close when clicking outside panel
  document.addEventListener('click', (e) => {
    if (!sideNav) return;
    const withinPanel = sideNav.contains(e.target);
    const isHamburger = hamburger && hamburger.contains(e.target);
    if (!withinPanel && !isHamburger && sideNav.classList.contains('active')) {
      closeSide();
    }
  });

  // Close when a side-nav link is clicked
  $$('#sideNav a').forEach(a => a.addEventListener('click', closeSide));
})();

// ========= 3) SMOOTH SCROLL + ACTIVE LINK HIGHLIGHT =========
(function smoothScrollAndActive() {
  // Smooth scroll only for hash links pointing to IDs on this page
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', `#${id}`);
      }
    });
  });

  // Active link based on section visibility
  const navLinks = $$('.nav-links a');
  const sideLinks = $$('#sideNav a');
  const allLinks = [...navLinks, ...sideLinks];

  const sectionIds = [...new Set(
    allLinks
      .map(a => a.getAttribute('href'))
      .filter(href => href && href.startsWith('#'))
      .map(href => href.slice(1))
  )];

  const sections = sectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const setActive = (id) => {
    allLinks.forEach(link => {
      const match = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', match);
    });
  };

  // Observe sections; mark the one most in-view as active
  const observer = new IntersectionObserver((entries) => {
    // Pick the entry with greatest intersection ratio
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActive(visible.target.id);
  }, { threshold: [0.3, 0.6, 0.9] });

  sections.forEach(sec => observer.observe(sec));
})();

// ========= 4) HERO BUTTONS =========
(function heroButtons() {
  const hero = $('.hero');
  if (!hero) return;
  const learnBtn = hero.querySelector('.hero-right button:nth-child(1)');
  const liveBtn = hero.querySelector('.hero-right button:nth-child(2)');

  if (learnBtn) {
    learnBtn.addEventListener('click', () => {
      const about = $('#about');
      if (about) about.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (liveBtn) {
    liveBtn.addEventListener('click', () => {
      // Placeholder action — open a dummy live link or scroll to sermons
      const sermons = $('#sermons');
      if (sermons) sermons.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Or open a placeholder stream:
      // window.open('https://www.youtube.com/@example/live', '_blank');
    });
  }
})();

// ========= 5) SCROLL-TO-TOP (appears after About enters view) =========
(function scrollToTop() {
  const btn = $('#scrollTop');
  const about = $('#about');
  if (!btn || !about) return;

  const show = () => { btn.style.display = 'flex'; };
  const hide = () => { btn.style.display = 'none'; };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) show();
      else hide();
    });
  }, { threshold: 0.1 });

  obs.observe(about);

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ========= 6) SERMONS SLIDER CONTROLS =========
// ========= SERMONS SLIDER =========
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector('.sermon-slider');
  const items = document.querySelectorAll('.sermon-item');
  const prev = document.querySelector('.prev');
  const next = document.querySelector('.next');
  let index = 0;

  // ===== Function to update slider position =====
  function updateSlider() {
    slider.style.transform = `translateX(-${index * 100}%)`;
  }

  // ===== Next button =====
  next.addEventListener('click', () => {
    index = (index + 1) % items.length;
    updateSlider();
  });

  // ===== Previous button =====
  prev.addEventListener('click', () => {
    index = (index - 1 + items.length) % items.length;
    updateSlider();
  });

  // ===== Click-to-play YouTube iframe =====
  items.forEach((item) => {
    const ytId = item.dataset.yt;

    item.addEventListener('click', () => {
      // Prevent re-embedding
      if (item.dataset.playing === '1') return;

      const iframe = document.createElement('iframe');
      iframe.width = '100%';
      iframe.height = '100%';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.src = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;

      // Replace thumbnail with video
      item.innerHTML = '';
      item.appendChild(iframe);
      item.dataset.playing = '1';
    });
  });
});

const sliderTrack = document.querySelector(".slider-track");
const dots = document.querySelectorAll(".dot");
const totalSlides = dots.length;

let currentSlide = 0;
let interval;

// Move to a specific slide
function goToSlide(index) {
  sliderTrack.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");

  currentSlide = index;
}

// Auto slide every 4 seconds
function startAutoSlide() {
  interval = setInterval(() => {
    let nextSlide = (currentSlide + 1) % totalSlides;
    goToSlide(nextSlide);
  }, 4000);
}

// Pause on hover
function stopAutoSlide() {
  clearInterval(interval);
}

// Dot click event
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    goToSlide(Number(dot.dataset.index));
    stopAutoSlide();
    startAutoSlide();
  });
});

// Hover events
sliderTrack.addEventListener("mouseenter", stopAutoSlide);
sliderTrack.addEventListener("mouseleave", startAutoSlide);

// Start on page load
goToSlide(0);
startAutoSlide();


// ========= 8) SCROLL-REVEAL & SCALE-UP (inline styles; no extra CSS needed) =========
(function scrollReveal() {
  // Elements to animate: about image & text boxes, leaders, info boxes, contact, form, sermons, etc.
  const targets = [
    ...$$('.about-container > *'),
    ...$$('.sermon-item'),
    ...$$('.leader-card'),
    ...$$('.form-section form, .form-section h2'),
    ...$$('.contact'),
    ...$$('.info-boxes > *'),
    ...$$('section h2')
  ];

  // Set initial inline styles
  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px) scale(0.98)';
    el.style.transition = 'transform 600ms ease, opacity 600ms ease';
    el.style.willChange = 'transform, opacity';
  });

  // About-specific scale-up a touch more
  $$('.about-container > *').forEach(el => {
    el.style.transform = 'translateY(24px) scale(0.94)';
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) scale(1)';
        io.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.2 });

  targets.forEach(el => io.observe(el));
})();