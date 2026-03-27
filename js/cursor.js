/* ============================================================
   PETAL & GRACE — Custom Cursor
   Only active on devices with a real pointer (not touch-only)
   ============================================================ */

(function () {
  'use strict';

  // Skip on touch-only devices
  if (!window.matchMedia('(hover: hover)').matches) return;

  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursorRing');
  if (!cursor || !ring) return;

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx, ry = my;
  let rafId;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  function animate() {
    // Dot snaps immediately
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';

    // Ring follows with spring lag
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    rafId = requestAnimationFrame(animate);
  }

  animate();

  // Hover states on interactive elements
  const interactables = 'a, button, [role="button"], input, textarea, label';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactables)) {
      cursor.classList.add('hovered');
      ring.classList.add('hovered');
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactables)) {
      cursor.classList.remove('hovered');
      ring.classList.remove('hovered');
    }
  });

  // Hide when mouse leaves window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    ring.style.opacity   = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    ring.style.opacity   = '1';
  });
})();
