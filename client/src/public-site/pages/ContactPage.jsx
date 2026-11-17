import { useState } from 'react';
import AnimateOnScroll from '../components/AnimateOnScroll.jsx';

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
          location: form.location,
          projectType: form.projectType,
          serviceNeeded: form.serviceNeeded,
          timeline: form.timeline,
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
      <section className="section" id="contact-header">
        <div className="container">
          <AnimateOnScroll delay={100}>
            <h1
              className="display-lg"
              style={{ marginBottom: 'var(--space-3)', maxWidth: '640px' }}
            >
              Let's discuss your project.
            </h1>
          </AnimateOnScroll>
          <AnimateOnScroll delay={250}>
            <p className="body-secondary" style={{ maxWidth: '580px' }}>
              Whether you are planning a private residence, retail showroom, hospitality environment,
              or need detailed architectural working packages — reach out and let's talk.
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
                    Designer
                  </p>
                  <p className="body-lg" style={{ fontWeight: '500' }}>
                    Keshav Ghai
                  </p>
                  <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                    Architectural & Interior Design
                  </p>
                </div>

                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
                    Location
                  </p>
                  <p className="body-lg">Ludhiana, Punjab, India</p>
                  <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                    Available for on-site projects and remote collaboration
                  </p>
                </div>

                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
                    Direct Contact
                  </p>
                  <p className="body-lg">
                    <a
                      href="mailto:ghaikeshav55@gmail.com"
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
                      ghaikeshav55@gmail.com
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
                      WhatsApp: +91 97795 13187
                    </a>
                  </p>
                </div>

                <div style={{ marginTop: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
                    Response Expectation
                  </p>
                  <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                    I review every inquiry with care and typically respond within 24 hours to discuss requirements and deliverables.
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
                      Your inquiry has been received. I will review your requirements
                      and reach out within 24 hours.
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
                        Failed to send message. Please try again or reach out directly via WhatsApp.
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
                          placeholder="Email Address *"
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
                          placeholder="Project Location (City, State)"
                          name="location"
                          value={form.location}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-6">
                        <select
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
                        <select
                          className="input-field"
                          name="serviceNeeded"
                          value={form.serviceNeeded}
                          onChange={handleChange}
                        >
                          <option value="Architecture Design">Architecture & Spatial Planning</option>
                          <option value="Interior Design">Interior Design & Millwork</option>
                          <option value="Working Drawings">Complete Working Drawing Package</option>
                          <option value="3D Visualization">3D Modeling & Visualization</option>
                        </select>
                      </div>
                      <div className="col-full">
                        <input
                          type="text"
                          className="input-field"
                          placeholder="Estimated Timeline / Desired Completion"
                          name="timeline"
                          value={form.timeline}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-full">
                        <textarea
                          className="input-field"
                          placeholder="Tell me about your project, approximate site area, and any specific drawing requirements... *"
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
                            : 'Submit Inquiry'}
                        </button>
                        <p
                          className="body-secondary"
                          style={{
                            marginTop: 'var(--space-2)',
                            fontSize: 'var(--text-label-lg)',
                            fontStyle: 'italic',
                          }}
                        >
                          Typically responding within 24 hours.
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
