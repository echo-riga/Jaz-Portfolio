'use client';

import { useLayoutEffect, useRef } from 'react';

// Resets on a full reload, but survives client-side page navigation.
let homeRevealPlayed = false;

export default function Template({ children }) {
  const page = useRef(null);

  useLayoutEffect(() => {
    const node = page.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || typeof node.animate !== 'function') return;

    const home = node.querySelector('.hero');
    const animations = [];
    let disposed = false;
    if (home && homeRevealPlayed) return;

    function reveal(element, delay = 0, rise = false) {
      const frames = rise
        ? [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }]
        : [{ opacity: 0 }, { opacity: 1 }];
      const animation = element.animate(frames, {
        duration: home ? 500 : 300,
        delay,
        easing: 'ease-in-out',
        fill: 'backwards',
      });
      animations.push(animation);
      animation.finished.then(() => animation.cancel()).catch(() => {});
    }

    if (home) {
      const title = home.querySelector('h1');
      if (title) reveal(title, 0, true);
      home.querySelectorAll('.hero-copy > :not(h1), .hero-portrait').forEach((element, index) => {
        reveal(element, 120 + Math.min(index, 3) * 30, true);
      });
    } else {
      // Fade existing content in place so sticky and 3D carousel geometry stays intact.
      node.querySelectorAll('.section-layout, .carousel-heading, .carousel-window, .carousel-controls, .about-layout > h1, .about-overview, .contact-introduction, .contact-form, .services-heading, .service-feature:first-child, .stories-heading, .stories-grid, .careers-opening').forEach(element => reveal(element));
    }

    // Only count an opening that actually completed, not an interrupted render.
    if (home) {
      Promise.all(animations.map(animation => animation.finished)).then(() => {
        if (disposed || document.visibilityState === 'hidden') return;
        homeRevealPlayed = true;
      }).catch(() => {});
    }

    function stop() {
      animations.forEach(animation => animation.cancel());
    }
    motion.addEventListener('change', stop);
    return () => {
      disposed = true;
      stop();
      motion.removeEventListener('change', stop);
    };
  }, []);

  return <div className="page-entry" ref={page}>{children}</div>;
}
