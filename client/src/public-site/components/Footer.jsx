import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="main-footer">
      <div className="footer__inner container">
        <div className="footer__left">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
            <img src="/logo.svg" alt="Keshav Ghai" style={{ height: '28px', width: '28px', borderRadius: '4px' }} />
            <p className="footer__brand">KESHAV GHAI</p>
          </div>
          <p className="footer__tagline">
            Architecture & Interior Design
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <Link to="/work" className="footer__nav-link">Work</Link>
          <Link to="/about" className="footer__nav-link">About</Link>
          <Link to="/contact" className="footer__nav-link">Contact</Link>
        </nav>

        <div className="footer__right">
          <p className="footer__text">
            Ludhiana, Punjab, India
          </p>
          <p className="footer__text">
            &copy; {currentYear} Keshav Ghai. All rights reserved.
          </p>
          <p className="footer__attribution">
            Architectural Production, Detailing & Spatial Design across North India.
          </p>
        </div>
      </div>
    </footer>
  );
}
