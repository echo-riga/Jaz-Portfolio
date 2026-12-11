'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import MotionToggle from './motion-toggle';

const links = [
  ['/', 'Home'],
  ['/about', 'About Me'],
  ['/services', 'My Services'],
  ['/plans', 'Plans and Solutions'],
  ['/stories', 'Client Stories'],
  ['/careers', 'Careers and Mentorship'],
  ['/contact', 'Get in Touch'],
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    function updateScrollState() {
      setScrolled(window.scrollY > 24);
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header
      className="header"
      data-scrolled={scrolled}
      data-menu-open={menuOpen}
      onKeyDown={closeOnEscape}
    >
      <div className="wrap header-inner">
        <Link className="wordmark" href="/" onClick={() => setMenuOpen(false)}><span>Jasmin Jasmin</span></Link>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav className="nav" id="site-navigation" aria-label="Main navigation">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <MotionToggle />
        </nav>
      </div>
    </header>
  );
}
