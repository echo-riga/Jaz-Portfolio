'use client';

import { Children, useLayoutEffect, useRef, useState } from 'react';
import { motionChangeEvent, reducedMotion } from './motion-preference';

function smoothStep(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function cardPresentation(offset) {
  const distance = Math.abs(offset);
  const fade = 1 - smoothStep((distance - 1) / .85);
  return {
    '--card-offset': Math.max(-3, Math.min(3, offset)),
    '--card-depth': Math.min(2.6, distance),
    '--card-focus': 1 - smoothStep(distance),
    // Keep neighboring surfaces opaque so their text cannot show through each other.
    '--card-opacity': fade,
    zIndex: 100 - Math.round(Math.min(3, distance) * 30),
  };
}

export default function ScrollStages({ intro, children, label, className = '', resetKey }) {
  const container = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [destination, setDestination] = useState(0);
  const [isStatic, setIsStatic] = useState(true);
  const activeRef = useRef(0);
  const destinationRef = useRef(0);
  const navigate = useRef(() => {});

  useLayoutEffect(() => {
    activeRef.current = 0;
    setActive(0);
    destinationRef.current = 0;
    setDestination(0);
    const node = container.current;
    const cards = [...track.current.querySelectorAll('.carousel-slide')];
    let frame = 0;
    let staticMode = true;
    let position = 0;
    let moving = false;
    let lastWheelAt = -Infinity;
    let lastDirection = 0;
    let touch = null;

    function paint() {
      if (staticMode) {
        cards.forEach(card => {
          card.style.removeProperty('--card-offset');
          card.style.removeProperty('--card-depth');
          card.style.removeProperty('--card-opacity');
          card.style.removeProperty('--card-focus');
        });
        return;
      }
      cards.forEach((card, index) => {
        const presentation = cardPresentation(index - position);
        for (const [name, value] of Object.entries(presentation)) {
          if (name === 'zIndex') card.style.zIndex = String(value);
          else card.style.setProperty(name, String(value));
        }
      });
      const index = Math.round(position);
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
      }
    }

    function goTo(index) {
      if (staticMode) return;
      const destination = Math.max(0, Math.min(slides.length - 1, index));
      if (!moving && destination === position) return;
      destinationRef.current = destination;
      setDestination(destination);
      cancelAnimationFrame(frame);
      const from = position;
      const started = performance.now();
      const duration = window.matchMedia('(max-width: 720px), (max-width: 1024px) and (max-height: 550px) and (pointer: coarse)').matches ? 220 : 620;
      moving = true;
      // Stop any page-scroll momentum before the carousel claims a gesture.
      window.dispatchEvent(new Event('carousel-navigation'));
      if (reducedMotion()) {
        position = destination;
        moving = false;
        paint();
        return;
      }
      function animate(time) {
        const progress = Math.min(1, Math.max(0, (time - started) / duration));
        position = from + (destination - from) * smoothStep(progress);
        paint();
        if (progress < 1) frame = requestAnimationFrame(animate);
        else {
          frame = 0;
          moving = false;
        }
      }
      frame = requestAnimationFrame(animate);
    }

    function ignoreGesture(event) {
      for (const element of event.composedPath()) {
        if (element === node) break;
        if (!(element instanceof HTMLElement)) continue;
        if (element.matches('.plan-categories, input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return true;
        if (/(auto|scroll)/.test(getComputedStyle(element).overflowY) && element.scrollHeight > element.clientHeight) return true;
      }
      return false;
    }

    function onWheel(event) {
      if (staticMode || event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey ||
          Math.abs(event.deltaX) >= Math.abs(event.deltaY) || Math.abs(event.deltaY) < 2 || ignoreGesture(event)) return;
      const direction = Math.sign(event.deltaY);
      const now = performance.now();
      const newGesture = now - lastWheelAt > 180 || direction !== lastDirection;
      lastWheelAt = now;
      lastDirection = direction;
      // A trackpad's momentum is part of the same gesture, even if it lasts past the transition.
      if (moving || !newGesture) {
        event.preventDefault();
        return;
      }
      const next = activeRef.current + direction;
      event.preventDefault();
      if (next < 0 || next >= slides.length) return;
      goTo(next);
    }

    function onTouchStart(event) {
      touch = !staticMode && event.touches.length === 1 && !ignoreGesture(event)
        ? { x: event.touches[0].clientX, y: event.touches[0].clientY, direction: 0 } : null;
    }

    function onTouchMove(event) {
      if (!touch || event.touches.length !== 1) return;
      const dx = touch.x - event.touches[0].clientX;
      const dy = touch.y - event.touches[0].clientY;
      const distance = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
      if (Math.abs(distance) < 12) return;
      const direction = Math.sign(distance);
      const next = activeRef.current + direction;
      if (event.cancelable) event.preventDefault();
      if (!moving && (next < 0 || next >= slides.length)) return;
      touch.direction = direction;
    }

    function onTouchEnd() {
      if (touch?.direction && !moving) goTo(activeRef.current + touch.direction);
      touch = null;
    }

    function onTouchCancel() {
      touch = null;
    }

    function onKeyDown(event) {
      if (staticMode || ignoreGesture(event)) return;
      const direction = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(event.key) ? 1
        : ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key) ? -1 : 0;
      if (!direction) return;
      const next = activeRef.current + direction;
      event.preventDefault();
      if (!moving && (next < 0 || next >= slides.length)) return;
      if (!moving && !event.repeat) goTo(next);
    }

    function measure() {
      staticMode = false;
      setIsStatic(staticMode);
      node.style.removeProperty('height');
      cancelAnimationFrame(frame);
      frame = 0;
      moving = false;
      position = activeRef.current;
      destinationRef.current = activeRef.current;
      setDestination(activeRef.current);
      lastWheelAt = -Infinity;
      paint();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(viewport.current);
    measure();
    navigate.current = goTo;
    node.addEventListener('wheel', onWheel, { passive: false });
    node.addEventListener('touchstart', onTouchStart, { passive: true });
    node.addEventListener('touchmove', onTouchMove, { passive: false });
    node.addEventListener('touchend', onTouchEnd);
    node.addEventListener('touchcancel', onTouchCancel);
    node.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', measure);
    window.addEventListener(motionChangeEvent, measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      navigate.current = () => {};
      node.removeEventListener('wheel', onWheel);
      node.removeEventListener('touchstart', onTouchStart);
      node.removeEventListener('touchmove', onTouchMove);
      node.removeEventListener('touchend', onTouchEnd);
      node.removeEventListener('touchcancel', onTouchCancel);
      node.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', measure);
      window.removeEventListener(motionChangeEvent, measure);
    };
  }, [slides.length, resetKey]);

  function goTo(index) {
    navigate.current(index);
  }

  function step(direction) {
    // Count every arrow tap, including taps made before the current slide arrives.
    navigate.current(destinationRef.current + direction);
  }

  function sideDirection(event) {
    if (isStatic || !(event.target instanceof Element) ||
        event.target.closest('a, button, input, textarea, select, dialog, .carousel-heading, .carousel-controls')) return 0;
    const centered = track.current?.querySelector('[aria-current="true"] .carousel-content');
    if (!centered) return 0;
    const bounds = centered.getBoundingClientRect();
    if (event.clientX < bounds.left && active > 0) return -1;
    if (event.clientX > bounds.right && active < slides.length - 1) return 1;
    return 0;
  }

  return (
    <div className={`scroll-carousel ${className}`} ref={container} role="region" aria-label={label} aria-roledescription="carousel" tabIndex={0}
      onClick={event => { const direction = sideDirection(event); if (direction) goTo(active + direction); }}
      onPointerMove={event => { container.current.dataset.sideNavigation = sideDirection(event) ? 'true' : 'false'; }}
      onPointerLeave={() => { container.current.dataset.sideNavigation = 'false'; }}>
      <div className="carousel-sticky" ref={viewport}>
        <div className="wrap carousel-heading">{intro}</div>
        <div className="carousel-window">
          <div className="carousel-track" ref={track}>
            {slides.map((slide, index) => (
              <div className="carousel-slide" key={slide.key ?? index} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`} aria-current={index === active ? 'true' : undefined}
                style={cardPresentation(index)}>
                <div className="carousel-content" inert={index !== active && !isStatic ? true : undefined}>{slide}</div>
                {!isStatic && Math.abs(index - active) === 1 && (
                  <button
                    type="button"
                    className="carousel-side-select"
                    aria-label={`Show ${index < active ? 'previous' : 'next'} plan: ${slide.props['aria-label'] ?? `slide ${index + 1}`}`}
                    onClick={event => {
                      const usedKeyboard = event.detail === 0;
                      goTo(index);
                      if (usedKeyboard) container.current.focus({ preventScroll: true });
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="wrap carousel-controls">
          <div className="carousel-pagination">
            <button type="button" className="carousel-arrow" aria-label="Previous slide" disabled={destination === 0} onClick={() => step(-1)}>←</button>
            <div className="carousel-dots" aria-label="Choose a slide">
              {slides.map((slide, index) => (
                <button type="button" key={slide.key ?? index} aria-label={`Go to slide ${index + 1}`} aria-current={active === index ? 'step' : undefined} onClick={() => goTo(index)} />
              ))}
            </div>
            <button type="button" className="carousel-arrow" aria-label="Next slide" disabled={destination === slides.length - 1} onClick={() => step(1)}>→</button>
          </div>
          <p className="carousel-count" aria-live="polite" aria-atomic="true">Viewing {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</p>
        </div>
      </div>
    </div>
  );
}
