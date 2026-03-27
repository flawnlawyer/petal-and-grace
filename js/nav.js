/* ============================================================
   PETAL & GRACE — Mobile Navigation
   ============================================================ */

(function () {
  'use strict';

  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const backdrop    = document.getElementById('menuBackdrop');
  const nav         = document.getElementById('mainNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
  let isOpen = false;

  // ── Toggle open / close ──
  function openMenu() {
    isOpen = true;
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    backdrop.classList.add('visible');
    document.body.classList.add('menu-locked');
    nav.classList.add('menu-open');
  }

  function closeMenu() {
    isOpen = false;
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    backdrop.classList.remove('visible');
    document.body.classList.remove('menu-locked');
    nav.classList.remove('menu-open');
  }

  // Hamburger click
  hamburger.addEventListener('click', () => {
    isOpen ? closeMenu() : openMenu();
  });

  // Backdrop click — close
  backdrop.addEventListener('click', closeMenu);

  // Close on nav link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) closeMenu();
  });

  // ── Scroll: add .scrolled to nav ──
  let lastY = 0;

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    lastY = y;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial check
})();
