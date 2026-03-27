/* ============================================================
   PETAL & GRACE — Scroll Reveal
   ============================================================ */

(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    // Skip animations — show everything immediately
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Small stagger for grid siblings
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, Number(delay));
        io.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  // Add auto-stagger delays to grid children
  document.querySelectorAll('.products-grid, .testi-grid').forEach(grid => {
    grid.querySelectorAll('.reveal').forEach((card, i) => {
      card.dataset.delay = i * 90;
    });
  });

  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
    io.observe(el);
  });
})();
