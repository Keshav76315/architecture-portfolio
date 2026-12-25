import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(null);

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <footer className="arch-footer" id="main-footer">
      <div className="container arch-footer__inner">
        {/* Left: Brand */}
        <div className="arch-footer__brand-col">
          <div className="arch-footer__brand-row">
            <img src="/logo.svg" alt="Keshav Ghai" className="arch-footer__logo" />
            <p className="arch-footer__brand">KESHAV GHAI</p>
          </div>
          <p className="arch-footer__tagline">Architecture &amp; Interior Design</p>
          <p className="arch-footer__note">
            Architectural production, detailing &amp; spatial design across North India.
          </p>
        </div>

        {/* Center: Clean Navigation */}
        <nav className="arch-footer__nav" aria-label="Footer navigation">
          <Link to="/work" className="hover-underline">Work</Link>
          <Link to="/capabilities" className="hover-underline">Capabilities</Link>
          <Link to="/about" className="hover-underline">About</Link>
          <Link to="/contact" className="hover-underline">Contact</Link>
        </nav>

        {/* Right: Direct Contact & Copyright */}
        <div className="arch-footer__right">
          <div className="arch-footer__pills">
            <div className="copy-pill">
              <a href="mailto:ghaikeshav55@gmail.com">ghaikeshav55@gmail.com</a>
              <button
                type="button"
                className="copy-pill__btn"
                onClick={() => handleCopy('ghaikeshav55@gmail.com', 'email')}
                aria-label="Copy email address"
              >
                {copied === 'email' ? <Check size={12} /> : <Copy size={12} />}
              </button>
            </div>
            <div className="copy-pill">
              <a href="https://wa.me/919779513187" target="_blank" rel="noopener noreferrer">
                +91 97795 13187
              </a>
              <button
                type="button"
                className="copy-pill__btn"
                onClick={() => handleCopy('+91 97795 13187', 'phone')}
                aria-label="Copy phone number"
              >
                {copied === 'phone' ? <Check size={12} /> : <Copy size={12} />}
              </button>
            </div>
          </div>

          <p className="arch-footer__meta">Khanna, Punjab, India</p>
          <p className="arch-footer__meta">© {currentYear} Keshav Ghai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
