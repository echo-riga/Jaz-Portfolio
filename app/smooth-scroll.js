'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motionChangeEvent, reducedMotion } from './motion-preference';

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Plans owns scroll gestures; never turn a boundary gesture into page movement.
    if (pathname === '/plans') return;
    let frame = 0;
    let target = window.scrollY;
    let previousTime = 0;
    let lastPosition = window.scrollY;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      target = window.scrollY;
      lastPosition = target;
    }

    function animate(time) {
      const elapsed = Math.min(64, time - previousTime);
      previousTime = time;
      const maximum = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      target = Math.max(0, Math.min(target, maximum));
      const position = window.scrollY;
      const distance = target - position;
      const next = Math.abs(distance) < 1 ? target : position + distance * (1 - Math.exp(-elapsed / 100));
      window.scrollTo({ top: next, behavior: 'instant' });
      lastPosition = window.scrollY;
      if (Math.abs(target - lastPosition) > 1) {
        frame = requestAnimationFrame(animate);
      } else {
        window.scrollTo({ top: target, behavior: 'instant' });
        lastPosition = window.scrollY;
        frame = 0;
      }
    }

    function onWheel(event) {
      if (reducedMotion() || event.defaultPrevented || !event.cancelable ||
          event.ctrlKey || event.metaKey || event.shiftKey ||
          Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

      // Let menus, form controls, and independently scrollable panels use native scrolling.
      for (const node of event.composedPath()) {
        if (!(node instanceof HTMLElement) || node === document.body || node === document.documentElement) continue;
        if (node.matches('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
        if (/(auto|scroll|overlay)/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight) return;
      }

      const maximum = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!maximum) return;
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 20
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1;
      if (!frame) target = window.scrollY;
      target = Math.max(0, Math.min(maximum, target + event.deltaY * unit));
      event.preventDefault();
      if (!frame) {
        previousTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    function onScroll() {
      // Native anchor jumps, focus, and browser restoration take precedence.
      if (Math.abs(window.scrollY - lastPosition) > 2) stop();
    }

    function onKeyDown(event) {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) stop();
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('pointerdown', stop, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', stop);
    window.addEventListener('carousel-navigation', stop);
    window.addEventListener(motionChangeEvent, stop);
    return () => {
      stop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', stop);
      window.removeEventListener('carousel-navigation', stop);
      window.removeEventListener(motionChangeEvent, stop);
    };
  }, [pathname]);

  return null;
}
