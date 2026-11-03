import { useState } from 'react';
import { NavLink } from 'react-router-dom';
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

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar__inner container">
        <NavLink to="/" className="navbar__brand" aria-label="Keshav - Architectural Production & Drafting">
          <span className="navbar__brand-name">KESHAV</span>
          <span className="navbar__brand-mark">Architectural Production & Drafting</span>
        </NavLink>

        {/* Mobile toggle */}
        <button
          className="navbar__toggle"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={`navbar__toggle-bar ${mobileOpen ? 'navbar__toggle-bar--open' : ''}`} />
        </button>

        <ul className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`} role="navigation" aria-label="Main navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
