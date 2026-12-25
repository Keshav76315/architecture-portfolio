import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Magnetic from './Magnetic.jsx';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`arch-nav ${scrolled ? 'arch-nav--scrolled' : ''}`} id="main-navbar">
      <div className="container arch-nav__inner">
        <Link to="/" className="arch-nav__brand" aria-label="Keshav Ghai — Architecture & Interior Design">
          <img src="/logo.svg" alt="KG Logo" className="arch-nav__logo" />
          <div className="arch-nav__brand-meta">
            <span className="arch-nav__name">KESHAV GHAI</span>
            <span className="arch-nav__sub">Architecture &amp; Interior Design</span>
          </div>
        </Link>

        {/* Desktop horizontal masthead links */}
        <nav className="arch-nav__links" aria-label="Main navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <Magnetic key={to} strength={0.18}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `arch-nav__link ${isActive ? 'arch-nav__link--active' : ''}`
                }
              >
                {label}
              </NavLink>
            </Magnetic>
          ))}
        </nav>

        {/* Mobile hairline toggle */}
        <button
          type="button"
          className="arch-nav__toggle"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Warm limestone mobile dropdown overlay (unique to this portfolio) */}
      {mobileOpen && (
        <nav className="arch-nav__mobile-panel" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ to, label }, idx) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `arch-nav__mobile-link ${isActive ? 'arch-nav__mobile-link--active' : ''}`
              }
            >
              <span className="arch-nav__mobile-index">{String(idx + 1).padStart(2, '0')}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
