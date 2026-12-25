import { useState } from 'react';
import { Copy, Check, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import EditorialGridLines from '../components/EditorialGridLines.jsx';
import Magnetic from '../components/Magnetic.jsx';
import BrushDivider from '../components/BrushDivider.jsx';
import TategakiMark from '../components/TategakiMark.jsx';
import HankoSeal from '../components/HankoSeal.jsx';
import { SectionReveal } from '../components/RevealText.jsx';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    projectType: 'Residential',
    serviceNeeded: 'Architecture Design',
    timeline: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(null);

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      /* ignore clipboard errors */
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Failed to submit inquiry');

      setStatus('success');
      setForm({
        name: '',
        email: '',
        phone: '',
        location: '',
        projectType: 'Residential',
        serviceNeeded: 'Architecture Design',
        timeline: '',
        message: '',
      });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <>
      {/* Header */}
      <section
        className="section section--no-border surface-base"
        id="contact-header"
        style={{ paddingTop: 'clamp(3rem, 6vw, 5.5rem)', paddingBottom: 'var(--space-6)' }}
      >
        <EditorialGridLines />
        <TategakiMark kanji="対話" romaji="Taiwa" position="right" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <SectionReveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', marginBottom: 'var(--space-2)' }}>
              <span className="status-dot" />
              <span className="label-md" style={{ color: 'var(--tertiary)' }}>
                Typical reply &lt; 24 hours
              </span>
            </div>
            <h1 className="display-lg" style={{ marginBottom: 'var(--space-3)', maxWidth: '44rem' }}>
              Let&apos;s discuss your project.
            </h1>
            <BrushDivider maxWidth="13rem" opacity={0.42} style={{ marginBottom: 'var(--space-3)' }} />
            <p className="body-secondary" style={{ maxWidth: '38rem', fontSize: '1.02rem' }}>
              Whether you are planning a private residence, retail showroom, hospitality environment,
              or need detailed architectural working packages — reach out and let&apos;s talk.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section surface-low" id="contact-content">
        <div className="container">
          <div className="grid" style={{ alignItems: 'start', rowGap: 'var(--space-6)' }}>
            {/* Left Column — Direct Communications */}
            <div className="col-5">
              <SectionReveal>
                <div className="spec-panel" style={{ backgroundColor: 'var(--surface-container-lowest)' }}>
                  <div className="spec-panel__item">
                    <span className="label-md" style={{ color: 'var(--tertiary)', display: 'block', marginBottom: '0.3rem' }}>
                      Designer
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                      <p className="headline-sm" style={{ fontSize: '1.35rem' }}>Keshav Ghai</p>
                      <HankoSeal char="建" label="Keshav Ghai Architecture Seal" size={22} />
                    </div>
                    <p className="body-secondary" style={{ fontSize: '0.88rem' }}>
                      Architectural &amp; Interior Design
                    </p>
                  </div>

                  <div className="spec-panel__item">
                    <span className="label-md" style={{ display: 'block', marginBottom: '0.3rem', opacity: 0.72 }}>
                      Location
                    </span>
                    <p className="body-lg">Khanna, Punjab, India</p>
                    <p className="body-secondary" style={{ fontSize: '0.88rem' }}>
                      Available for on-site projects and remote collaboration
                    </p>
                  </div>

                  <div className="spec-panel__item" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    <span className="label-md" style={{ display: 'block', opacity: 0.72 }}>
                      Direct Contact
                    </span>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        padding: '0.65rem 0.65rem 0.65rem 1rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--surface-container-low)',
                        border: '1px solid var(--line)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                      }}
                    >
                      <a href="mailto:ghaikeshav55@gmail.com" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        ghaikeshav55@gmail.com
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('ghaikeshav55@gmail.com', 'email')}
                        aria-label="Copy email address"
                        style={{
                          width: '2rem',
                          height: '2rem',
                          borderRadius: '50%',
                          backgroundColor: 'var(--on-surface)',
                          color: 'var(--surface)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          cursor: 'pointer',
                        }}
                      >
                        {copied === 'email' ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        padding: '0.65rem 0.65rem 0.65rem 1rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--surface-container-low)',
                        border: '1px solid var(--line)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                      }}
                    >
                      <a href="https://wa.me/919779513187" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        WhatsApp: +91 97795 13187 <ArrowUpRight size={13} />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('+91 97795 13187', 'phone')}
                        aria-label="Copy phone number"
                        style={{
                          width: '2rem',
                          height: '2rem',
                          borderRadius: '50%',
                          backgroundColor: 'var(--on-surface)',
                          color: 'var(--surface)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          cursor: 'pointer',
                        }}
                      >
                        {copied === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="spec-panel__item">
                    <span className="label-md" style={{ display: 'block', marginBottom: '0.3rem', opacity: 0.72 }}>
                      Response Expectation
                    </span>
                    <p className="body-secondary" style={{ fontSize: '0.88rem' }}>
                      I review every inquiry with care and typically respond within 24 hours to discuss requirements and deliverables.
                    </p>
                  </div>
                </div>
              </SectionReveal>
            </div>

            {/* Right Column — Project Inquiry Form */}
            <div className="col-7">
              <SectionReveal delay={0.12}>
                <div
                  style={{
                    backgroundColor: 'var(--surface-container-lowest)',
                    border: '1px solid var(--line)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'clamp(1.75rem, 4vw, 3rem)',
                    boxShadow: 'var(--shadow-ambient)',
                  }}
                >
                  <div
                    style={{
                      paddingBottom: '1.25rem',
                      marginBottom: '1.75rem',
                      borderBottom: '1px solid var(--line)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '0.75rem',
                    }}
                  >
                    <div>
                      <span className="eyebrow-index" style={{ marginBottom: '0.25rem' }}>
                        // PROJECT BRIEF
                      </span>
                      <h2 className="headline-sm" style={{ fontSize: '1.5rem' }}>
                        Start a conversation
                      </h2>
                    </div>
                    <span className="label-md" style={{ opacity: 0.68 }}>
                      All fields marked * required
                    </span>
                  </div>

                  {status === 'success' ? (
                    <div className="text-center" style={{ padding: 'var(--space-8) 0' }}>
                      <CheckCircle2 size={44} color="#6d5c4e" style={{ margin: '0 auto 1rem' }} />
                      <h3 className="headline-sm" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                        Thank You
                      </h3>
                      <p className="body-secondary" style={{ maxWidth: '26rem', margin: '0 auto' }}>
                        Your inquiry has been received. I will review your requirements
                        and reach out within 24 hours.
                      </p>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ marginTop: 'var(--space-4)' }}
                        onClick={() => setStatus('idle')}
                      >
                        Send another inquiry
                      </button>
                    </div>
                  ) : (
                    <form id="inquiry-form" onSubmit={handleSubmit}>
                      {status === 'error' && (
                        <div
                          style={{
                            padding: '0.85rem 1rem',
                            backgroundColor: 'rgba(158, 66, 44, 0.1)',
                            border: '1px solid rgba(158, 66, 44, 0.25)',
                            color: 'var(--error)',
                            borderRadius: 'var(--radius-sm)',
                            marginBottom: '1.5rem',
                            fontSize: '0.9rem',
                          }}
                        >
                          Failed to send message. Please try again or reach out directly via WhatsApp.
                        </div>
                      )}

                      <div className="grid" style={{ gap: '1.25rem' }}>
                        <div className="col-6">
                          <label className="input-label" htmlFor="inq-name">Name *</label>
                          <input
                            id="inq-name"
                            type="text"
                            className="input-field"
                            placeholder="Your Name"
                            required
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-6">
                          <label className="input-label" htmlFor="inq-email">Email *</label>
                          <input
                            id="inq-email"
                            type="email"
                            className="input-field"
                            placeholder="you@example.com"
                            required
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-6">
                          <label className="input-label" htmlFor="inq-phone">Phone / WhatsApp</label>
                          <input
                            id="inq-phone"
                            type="tel"
                            className="input-field"
                            placeholder="+91 ..."
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-6">
                          <label className="input-label" htmlFor="inq-location">Project Location</label>
                          <input
                            id="inq-location"
                            type="text"
                            className="input-field"
                            placeholder="City, State"
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-6">
                          <label className="input-label" htmlFor="inq-type">Project Type</label>
                          <select
                            id="inq-type"
                            className="input-field"
                            name="projectType"
                            value={form.projectType}
                            onChange={handleChange}
                          >
                            <option value="Residential">Residential Architecture / Villa</option>
                            <option value="Retail">Retail Store / Commercial Showroom</option>
                            <option value="Hospitality">Hospitality / Dining</option>
                            <option value="Commercial">Commercial Office / Workplace</option>
                            <option value="Institutional">Institutional / Other</option>
                          </select>
                        </div>
                        <div className="col-6">
                          <label className="input-label" htmlFor="inq-service">Service Needed</label>
                          <select
                            id="inq-service"
                            className="input-field"
                            name="serviceNeeded"
                            value={form.serviceNeeded}
                            onChange={handleChange}
                          >
                            <option value="Architecture Design">Architecture &amp; Spatial Planning</option>
                            <option value="Interior Design">Interior Design &amp; Millwork</option>
                            <option value="Working Drawings">Complete Working Drawing Package</option>
                            <option value="3D Visualization">3D Modeling &amp; Visualization</option>
                          </select>
                        </div>
                        <div className="col-full">
                          <label className="input-label" htmlFor="inq-timeline">Estimated Timeline</label>
                          <input
                            id="inq-timeline"
                            type="text"
                            className="input-field"
                            placeholder="Desired completion or kickoff window"
                            name="timeline"
                            value={form.timeline}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-full">
                          <label className="input-label" htmlFor="inq-message">Project Details *</label>
                          <textarea
                            id="inq-message"
                            className="input-field"
                            placeholder="Tell me about your project, approximate site area, and any specific drawing requirements..."
                            rows="5"
                            required
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            style={{ resize: 'vertical' }}
                          />
                        </div>
                        <div className="col-full" style={{ paddingTop: '0.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem' }}>
                          <Magnetic strength={0.25}>
                            <button
                              type="submit"
                              className="btn btn-bronze"
                              disabled={status === 'loading'}
                              style={{ cursor: 'pointer' }}
                            >
                              <Send size={14} />
                              <span>{status === 'loading' ? 'Sending...' : 'Submit Inquiry'}</span>
                            </button>
                          </Magnetic>
                          <span className="editorial-serif" style={{ fontSize: '1.05rem', color: 'var(--on-surface-variant)' }}>
                            Typically responding within 24 hours.
                          </span>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
