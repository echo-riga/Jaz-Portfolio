'use client';

import { useLayoutEffect, useRef } from 'react';
import { motionChangeEvent, reducedMotion } from './motion-preference';

// Resets on a full reload, but survives client-side page navigation.
let homeRevealPlayed = false;

export default function Template({ children }) {
  const page = useRef(null);

  useLayoutEffect(() => {
    const node = page.current;
    if (reducedMotion() || typeof node.animate !== 'function') return;

    const home = node.querySelector('.hero');
    const animations = [];
    let revealObserver = null;
    const pendingReveals = new Map();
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
      node.querySelectorAll('.carousel-heading, .carousel-window, .carousel-controls, .services-heading, .stories-heading, .careers-opening > h1').forEach(element => reveal(element));
    }

    function showContent(section) {
      const pending = pendingReveals.get(section);
      if (!pending) return;
      pending.forEach(animation => animation.play());
      pendingReveals.delete(section);
      revealObserver?.unobserve(section);
    }

    // Reveal content after it reaches the lower third of the viewport.
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) showContent(entry.target); });
      }, { threshold: 0, rootMargin: '0px 0px -35% 0px' });
      node.querySelectorAll('.service-feature').forEach((section, index) => {
        const pending = [];
        section.querySelectorAll('.service-photo, .service-feature-copy').forEach((element, part) => {
          const direction = (index % 2 === 0 ? 1 : -1) * (part === 0 ? -1 : 1);
          const animation = element.animate([
            { opacity: 0, transform: `translateX(${direction * 40}px)` },
            { opacity: 1, transform: 'translateX(0)' },
          ], { duration: 650, delay: part * 90, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
          animation.pause();
          animations.push(animation);
          pending.push(animation);
          animation.finished.then(() => animation.cancel()).catch(() => {});
        });
        const trigger = section.querySelector('.service-photo');
        pendingReveals.set(trigger, pending);
        revealObserver.observe(trigger);
      });
      node.querySelectorAll('.about-introduction, .about-milestones, .about-quote, .about-section, .story-review, .careers-introduction, .career-conversation, .career-requirements > section, .career-gallery, .career-footer, .contact-introduction, .contact-form').forEach((element, index) => {
        const animation = element.animate([
          { opacity: 0, transform: `translateX(${index % 2 === 0 ? 32 : -32}px)` },
          { opacity: 1, transform: 'translateX(0)' },
        ], { duration: 650, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
        animation.pause();
        animations.push(animation);
        animation.finished.then(() => animation.cancel()).catch(() => {});
        pendingReveals.set(element, [animation]);
        revealObserver.observe(element);
      });
    }

    function onFocus(event) {
      const section = event.target.closest('.service-feature');
      if (section) showContent(section.querySelector('.service-photo'));
      for (const trigger of pendingReveals.keys()) {
        if (trigger.contains(event.target)) showContent(trigger);
      }
    }
    node.addEventListener('focusin', onFocus);

    // Only count an opening that actually completed, not an interrupted render.
    if (home) {
      Promise.all(animations.map(animation => animation.finished)).then(() => {
        if (disposed || document.visibilityState === 'hidden') return;
        homeRevealPlayed = true;
      }).catch(() => {});
    }

    function stop() {
      revealObserver?.disconnect();
      pendingReveals.clear();
      animations.forEach(animation => animation.cancel());
    }
    window.addEventListener(motionChangeEvent, stop);
    return () => {
      disposed = true;
      stop();
      node.removeEventListener('focusin', onFocus);
      window.removeEventListener(motionChangeEvent, stop);
    };
  }, []);

  return <div className="page-entry" ref={page}>{children}</div>;
}
