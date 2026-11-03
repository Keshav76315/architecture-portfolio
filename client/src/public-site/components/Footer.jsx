import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="main-footer">
      <div className="footer__inner container">
        <div className="footer__left">
          <p className="footer__brand">KESHAV</p>
          <p className="footer__tagline">
            Architectural Production & Drafting
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <Link to="/work" className="footer__nav-link">Work</Link>
          <Link to="/capabilities" className="footer__nav-link">Capabilities</Link>
          <Link to="/about" className="footer__nav-link">About</Link>
          <Link to="/contact" className="footer__nav-link">Contact</Link>
        </nav>

        <div className="footer__right">
          <p className="footer__text">
            Ludhiana, Punjab, India
          </p>
          <p className="footer__text">
            &copy; {currentYear} Keshav. All rights reserved.
          </p>
          <p className="footer__attribution">
            Selected work produced during my internship at Studio Eclecea.
          </p>
        </div>
      </div>
    </footer>
  );
}
