const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const backToTop = document.querySelector('.back-to-top');
const revealItems = document.querySelectorAll('.section-reveal');
const sections = document.querySelectorAll('main section[id]');
const heroSlides = document.querySelectorAll('.hero-slide');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (heroSlides.length > 1 && !prefersReducedMotion) {
  let heroIndex = 0;
  window.setInterval(() => {
    heroSlides[heroIndex].classList.remove('is-active');
    heroIndex = (heroIndex + 1) % heroSlides.length;
    heroSlides[heroIndex].classList.add('is-active');
  }, 4200);
}

function closeMenu() {
  body.classList.remove('menu-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

document.addEventListener('click', (event) => {
  if (!body.classList.contains('menu-open')) return;
  if (navMenu?.contains(event.target) || menuToggle?.contains(event.target)) return;
  closeMenu();
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

revealItems.forEach((item) => {
  if (revealObserver) {
    revealObserver.observe(item);
  } else {
    item.classList.add('visible');
  }
});

const sectionObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
        navLinks.forEach((link) => link.classList.remove('active'));
        activeLink?.classList.add('active');
      });
    }, {
      rootMargin: '-42% 0px -48% 0px',
      threshold: 0
    })
  : null;

sections.forEach((section) => sectionObserver?.observe(section));

function updateBackToTop() {
  backToTop?.classList.toggle('visible', window.scrollY > 520);
}

updateBackToTop();
window.addEventListener('scroll', updateBackToTop, { passive: true });
