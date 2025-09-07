
<script src="https://unpkg.com/scrollreveal"></script>


// ===== Loader Spinner =====
  window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    setTimeout(() => {
      loader.style.display = "none";
    }, 4000);
  });

  // ===== Play Button Logic for YouTube Iframes =====
  const playIcons = document.querySelectorAll(".play-overlay");
  playIcons.forEach(icon => {
    icon.addEventListener("click", () => {
      const iframe = icon.nextElementSibling;
      const src = iframe.getAttribute("data-src");
      iframe.setAttribute("src", src + "?autoplay=1");
      icon.style.display = "none";
    });
  });

  // ===== Scroll to Top Button =====
  const scrollBtn = document.getElementById("scrollToTopBtn");
  window.onscroll = () => {
    if (document.documentElement.scrollTop > 400) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  };
  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ===== ScrollReveal Animations =====
  ScrollReveal({
    distance: '50px',
    duration: 1000,
    easing: 'ease-out',
    reset: false
  });

  ScrollReveal().reveal('.hero', { origin: 'top', delay: 200 });
  ScrollReveal().reveal('.intro-section', { origin: 'bottom', delay: 300 });
  ScrollReveal().reveal('.sermon-box', { interval: 150, origin: 'bottom' });
  ScrollReveal().reveal('.info-boxes', { origin: 'bottom', delay: 300 });
  ScrollReveal().reveal('footer', { origin: 'bottom', delay: 400 });

 // ========== DONATE MODAL ==========
const donateBtn = document.getElementById('donateBtn');
const sideDonateBtn = document.getElementById('sideDonateBtn');
const donateModal = document.getElementById('donateModal');
const closeModal = document.getElementById('closeModal');

donateBtn.addEventListener('click', (e) => {
  e.preventDefault();
  donateModal.style.display = 'flex';
});

sideDonateBtn.addEventListener('click', (e) => {
  e.preventDefault();
  donateModal.style.display = 'flex';
  document.getElementById('sideNav').style.right = '-100%'; // Close side nav if open
});

closeModal.addEventListener('click', () => {
  donateModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === donateModal) {
    donateModal.style.display = 'none';
  }
});


// ========== SIDE NAV ==========
const openNav = document.getElementById('openNav');
const closeNav = document.getElementById('closeNav');
const sideNav = document.getElementById('sideNav');

openNav.addEventListener('click', () => {
  sideNav.style.right = '0';
});

closeNav.addEventListener('click', () => {
  sideNav.style.right = '-100%';
});