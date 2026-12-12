import React, { useEffect, useRef, useState } from 'react';
import Button from './Button';

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Community', href: '#community' },
  { label: 'Success Stories', href: '#stories' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 900px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    desktopQuery.addEventListener('change', closeOnDesktop);
    return () => desktopQuery.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header id="top" className="site-header">
      <div className="container header__inner">
        <a className="wordmark" href="#top" aria-label="You Can Be More — back to top">
          <span className="wordmark__name">
            BEMORE
            <span className="wordmark__dot" aria-hidden="true" />
          </span>
          <span className="wordmark__descriptor">You Can Be More</span>
        </a>

        <nav className="nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="btn btn--primary btn--small header__cta" href="#programmes">
            Explore Our Programmes
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? 'mobile-menu' : undefined}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-toggle__icon" aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <div className="container mobile-menu__inner">
            <nav aria-label="Mobile primary">
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </nav>
            <a className="btn btn--primary" href="#programmes" onClick={() => setMenuOpen(false)}>
              Explore Our Programmes
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
