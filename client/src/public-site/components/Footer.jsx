import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check } from 'lucide-react';
import HankoSeal from './HankoSeal.jsx';
import KumikoPattern from './KumikoPattern.jsx';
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
    <footer className="arch-footer" id="main-footer" style={{ position: 'relative', overflow: 'hidden' }}>
      <KumikoPattern height={16} opacity={0.18} style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
      <img
        src="/ink/enso-accent.webp"
        alt=""
        aria-hidden="true"
        className="enso-watermark enso-watermark--slow enso-watermark--reverse"
        style={{
          width: '240px',
          height: '240px',
          right: '-40px',
          bottom: '-50px',
          opacity: 0.07,
        }}
      />
      <div className="container arch-footer__inner" style={{ position: 'relative', zIndex: 2 }}>
        {/* Left: Brand */}
        <div className="arch-footer__brand-col">
          <div className="arch-footer__brand-row">
            <img src="/logo.svg" alt="Keshav Ghai" className="arch-footer__logo" />
            <p className="arch-footer__brand">KESHAV GHAI</p>
            <HankoSeal char="建" label="Architecture Studio Seal" size={20} style={{ marginLeft: '0.2rem' }} />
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
