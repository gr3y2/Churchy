// ========== LOADER LOGIC ==========
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const description = document.querySelector('.loader-description');

  setTimeout(() => {
    description.style.opacity = 1; // Show description at 3rd second
  }, 3000);

  setTimeout(() => {
    loader.style.opacity = 0;
    setTimeout(() => {
      loader.style.display = 'none';
    }, 500);
  }, 4000);
});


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


// ========== SCROLL TO TOP BUTTON ==========
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ========== FORM VALIDATION (DONATE) ==========
const donateForm = document.getElementById('donateForm');

donateForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailInput = donateForm.querySelector('input[type="email"]');
  const emailValue = emailInput.value.trim();

  if (emailValue === '') {
    alert('Please enter your email.');
    return;
  }

  // ✅ Placeholder for backend integration
  alert(`Thanks for subscribing: ${emailValue}`);
  donateForm.reset();
  donateModal.style.display = 'none';
});


// ========== SCROLL REVEAL ANIMATIONS ==========
const revealElements = document.querySelectorAll('.main-content, .intro-section, .hero, .info-boxes');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((el) => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.style.animation = 'fadeIn 1s ease forwards';
      el.style.opacity = 1;
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
