import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'The Table', href: '#table' },
  { label: 'The Sea', href: '#sea' },
  { label: 'Gallery', href: '#gallery' },
];

export function Navbar({ onReserveClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      className="navbar-wrapper"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.1, 1], delay: 0.15 }}
    >
      <div className="navbar-pill">
        <a
          href="#top"
          className="navbar-brand"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Sama Varkala Retreat
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar-link"
              onClick={(e) => handleScrollTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

          <button
            type="button"
            className="pill-cta"
            onClick={() => {
              setMenuOpen(false);
              onReserveClick();
            }}
          >
            <span className="cta-label-desktop">Reserve a stay</span>
            <span className="cta-label-mobile">Book</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="navbar-mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.1, 1] }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="navbar-mobile-link"
                onClick={(e) => handleScrollTo(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
