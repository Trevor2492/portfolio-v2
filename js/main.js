/**
 * main.js — nav scroll behavior, burger menu, scroll animations, footer year
 */

// ── Clean URL (strip .html / index.html from address bar) ────
const cleanPath = location.pathname.replace(/(\/index)?\.html$/, '') || '/';
if (cleanPath !== location.pathname) {
  history.replaceState(null, '', cleanPath + location.search + location.hash);
}

// ── Hero video (half speed; poster only for reduced motion) ──
const heroVideo = document.getElementById('heroVideo');
if (heroVideo && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroVideo.playbackRate = 0.5;
  heroVideo.defaultPlaybackRate = 0.5;
  heroVideo.play().catch(() => {});
}

// ── Footer year ──────────────────────────────────────────────
const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── Nav scroll effect ────────────────────────────────────────
const nav = document.getElementById('nav');
const onScroll = () => {
  nav?.classList.toggle('scrolled', window.scrollY > 20);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Burger menu ──────────────────────────────────────────────
const burger = document.getElementById('navBurger');
const navLinks = document.querySelector('.nav__links');

burger?.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  navLinks?.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});

// Close on link click (mobile)
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger?.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Intersection Observer — fade-in on scroll ────────────────
const observer = new IntersectionObserver(
  entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Also observe featured card and section headings
document.querySelectorAll('.featured__card, .section-title, .contact__title').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ── Lightbox — any <a data-lightbox href="image"> opens the image full width ──
const lightboxLinks = document.querySelectorAll('a[data-lightbox]');
if (lightboxLinks.length) {
  const lightbox = document.createElement('dialog');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button type="button" class="lightbox__close" aria-label="Close image">&times;</button>
    <img class="lightbox__img" alt="" />`;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('.lightbox__img');
  lightbox.querySelector('.lightbox__close').addEventListener('click', () => lightbox.close());
  // Clicking the backdrop (outside the image) closes it
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });

  lightboxLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      lightboxImg.src = link.href;
      lightboxImg.alt = link.querySelector('img')?.alt || '';
      lightbox.showModal();
    });
  });
}
