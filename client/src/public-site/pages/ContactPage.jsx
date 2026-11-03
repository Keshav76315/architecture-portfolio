import { useState } from 'react';
import AnimateOnScroll from '../components/AnimateOnScroll.jsx';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    studioName: '',
    projectScope: '',
    timeline: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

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
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          location: form.studioName,
          projectType: form.projectScope,
          serviceNeeded: 'Drafting Support',
          budget: form.timeline,
          message: form.message,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to submit inquiry');
      }

      setStatus('success');
      setForm({
        name: '',
        email: '',
        phone: '',
        studioName: '',
        projectScope: '',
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
      <section className="section" id="contact-header">
        <div className="container">
          <AnimateOnScroll delay={100}>
            <h1
              className="display-lg"
              style={{ marginBottom: 'var(--space-3)', maxWidth: '600px' }}
            >
              Let's discuss your documentation needs.
            </h1>
          </AnimateOnScroll>
          <AnimateOnScroll delay={250}>
            <p className="body-secondary" style={{ maxWidth: '560px' }}>
              Whether you need overflow drafting support, a complete working
              drawing package, or shop drawings for a specific scope — reach out
              and let's talk.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-sm" id="contact-content">
        <div className="container">
          <div className="grid">
            {/* Left Column — Info */}
            <div className="col-5">
              <AnimateOnScroll delay={100}>
                <div style={{ marginBottom: 'var(--space-6)' }}>
                  <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
                    What I Can Help With
                  </p>
                  <p
                    className="body-lg"
                    style={{ fontStyle: 'italic', maxWidth: '380px' }}
                  >
                    "Floor plans, working drawings, joinery details, false ceiling
                    plans, electrical coordination, 3D models — if it needs to be
                    drafted, I can produce it."
                  </p>
                </div>

                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
                    Location
                  </p>
                  <p className="body-lg">Ludhiana, Punjab, India</p>
                  <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                    Available for remote collaboration worldwide
                  </p>
                </div>

                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
                    Direct Contact
                  </p>
                  <p className="body-lg">
                    <a
                      href="mailto:keshav@example.com"
                      style={{
                        borderBottom: '1px solid var(--outline-variant)',
                        paddingBottom: '2px',
                        transition: 'border-color var(--transition-base)',
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.borderColor = 'var(--tertiary)')
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.borderColor =
                          'var(--outline-variant)')
                      }
                    >
                      keshav@example.com
                    </a>
                  </p>
                  <p className="body-lg" style={{ marginTop: '4px' }}>
                    <a
                      href="https://wa.me/919779513187"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        borderBottom: '1px solid var(--outline-variant)',
                        paddingBottom: '2px',
                        transition: 'border-color var(--transition-base)',
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.borderColor = 'var(--tertiary)')
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.borderColor =
                          'var(--outline-variant)')
                      }
                    >
                      WhatsApp
                    </a>
                  </p>
                </div>

                <div style={{ marginTop: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
                    Typical Turnaround
                  </p>
                  <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                    Initial response within 24 hours. Drawing packages typically
                    delivered within 3–7 working days depending on scope.
                  </p>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Right Column — Form */}
            <div
              className="col-7"
              style={{
                backgroundColor: 'var(--surface-container-low)',
                padding: 'var(--space-6)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <AnimateOnScroll delay={300}>
                {status === 'success' ? (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: 'var(--space-8) 0',
                    }}
                  >
                    <h3
                      className="headline-sm"
                      style={{ marginBottom: 'var(--space-2)' }}
                    >
                      Thank You
                    </h3>
                    <p className="body-secondary">
                      Your inquiry has been received. I'll review your requirements
                      and respond within 24 hours.
                    </p>
                    <button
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
                          padding: 'var(--space-3)',
                          backgroundColor: 'rgba(158, 66, 44, 0.1)',
                          color: 'var(--error)',
                          borderRadius: 'var(--radius-sm)',
                          marginBottom: 'var(--space-4)',
                        }}
                      >
                        Failed to send message. Please try again or email directly.
                      </div>
                    )}
                    <div className="grid" style={{ gap: 'var(--space-4)' }}>
                      <div className="col-6">
                        <input
                          type="text"
                          className="input-field"
                          placeholder="Your Name *"
                          required
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-6">
                        <input
                          type="email"
                          className="input-field"
                          placeholder="Email *"
                          required
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-6">
                        <input
                          type="tel"
                          className="input-field"
                          placeholder="Phone / WhatsApp"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-6">
                        <input
                          type="text"
                          className="input-field"
                          placeholder="Studio / Firm Name"
                          name="studioName"
                          value={form.studioName}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-6">
                        <select
                          className="input-field"
                          name="projectScope"
                          value={form.projectScope}
                          onChange={handleChange}
                        >
                          <option value="" disabled>
                            Scope of work
                          </option>
                          <option value="Floor Plans & Layouts">
                            Floor Plans & Layouts
                          </option>
                          <option value="Working Drawings">
                            Working Drawings
                          </option>
                          <option value="Interior & Millwork Details">
                            Interior & Millwork Details
                          </option>
                          <option value="False Ceiling & MEP">
                            False Ceiling & MEP
                          </option>
                          <option value="3D Visualization">
                            3D Visualization
                          </option>
                          <option value="Complete Package">
                            Complete Drawing Package
                          </option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="col-6">
                        <input
                          type="text"
                          className="input-field"
                          placeholder="Timeline / Deadline"
                          name="timeline"
                          value={form.timeline}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-full">
                        <textarea
                          className="input-field"
                          placeholder="Describe your project scope, drawing requirements, and any reference files you'll share... *"
                          rows="5"
                          required
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          style={{ resize: 'vertical' }}
                        />
                      </div>
                      <div className="col-full">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          disabled={status === 'loading'}
                        >
                          {status === 'loading'
                            ? 'Sending...'
                            : 'Send Inquiry'}
                        </button>
                        <p
                          className="body-secondary"
                          style={{
                            marginTop: 'var(--space-2)',
                            fontSize: 'var(--text-label-lg)',
                            fontStyle: 'italic',
                          }}
                        >
                          I typically respond within 24 hours.
                        </p>
                      </div>
                    </div>
                  </form>
                )}
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
