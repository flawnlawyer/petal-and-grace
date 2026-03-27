/* ============================================================
   PETAL & GRACE — Floating Petals
   ============================================================ */

(function () {
  'use strict';

  const container = document.getElementById('petals');
  if (!container) return;

  // Reduce petals on low-power devices
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const COUNT = window.innerWidth < 600 ? 10 : 18;

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'petal';

    const size     = 8 + Math.random() * 11;
    const duration = 7 + Math.random() * 11;
    const delay    = Math.random() * 14;
    const left     = Math.random() * 100;
    const opacity  = 0.35 + Math.random() * 0.45;
    const hue      = Math.random() > 0.5 ? 'rgba(240,214,220,0.65)' : 'rgba(212,130,154,0.4)';

    p.style.cssText = `
      left:             ${left}%;
      width:            ${size}px;
      height:           ${size * 1.45}px;
      animation-duration:  ${duration}s;
      animation-delay:  ${delay}s;
      opacity:          ${opacity};
      background: radial-gradient(ellipse at 40% 40%, ${hue}, rgba(181,83,106,0.15));
    `;

    container.appendChild(p);
  }
})();
