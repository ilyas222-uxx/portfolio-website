const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const sections = document.querySelectorAll('section[id]');
const animatedItems = document.querySelectorAll('.animate-item');

function handleScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(5, 9, 23, 0.92)';
    navbar.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.25)';
  } else {
    navbar.style.background = 'rgba(5, 9, 23, 0.72)';
    navbar.style.boxShadow = 'none';
  }
}

function closeMobileMenu() {
  navMenu?.classList.remove('open');
  hamburger?.classList.remove('open');
}

hamburger?.addEventListener('click', () => {
  navMenu?.classList.toggle('open');
  hamburger.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    closeMobileMenu();
  });
});

window.addEventListener('scroll', () => {
  handleScroll();
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 140;
    if (window.pageYOffset >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    const linkTarget = link.getAttribute('href');
    link.classList.toggle('active', linkTarget === `#${currentSection}`);
  });
});

const observerOptions = {
  threshold: 0.18,
  rootMargin: '0px 0px -80px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('skill-card')) {
        entry.target.querySelectorAll('.progress-fill').forEach(fill => {
          const parent = fill.closest('.skill-progress');
          const percent = parent?.dataset.progress || '0';
          fill.style.width = `${percent}%`;
        });
      }
    }
  });
}, observerOptions);

animatedItems.forEach(item => revealObserver.observe(item));

window.addEventListener('load', () => {
  handleScroll();
});
