import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { getProjectBySlug } from '../../data/projects.js';
import AnimateOnScroll from '../components/AnimateOnScroll.jsx';
import DrawingLightbox from '../components/DrawingLightbox.jsx';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  return (
    <>
      {/* Project Header */}
      <section className="section" id="project-header" style={{ paddingTop: 'calc(var(--space-12) + 1.5rem)', paddingBottom: 'var(--space-6)' }}>
        <div className="container">
          <AnimateOnScroll delay={100}>
            <Link
              to="/work"
              className="btn-text"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: 'var(--space-3)',
                fontSize: 'var(--text-label-md)',
              }}
            >
              &larr; Back to Selected Work
            </Link>
            <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
              {project.category} &bull; {project.location}
            </p>
            <h1 className="display-lg" style={{ marginBottom: 'var(--space-2)' }}>
              {project.title}
            </h1>
            <p className="body-secondary" style={{ maxWidth: '640px' }}>
              {project.shortDescription}
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Hero Cover */}
      <section className="section-sm" id="project-hero-media" style={{ paddingTop: 0, paddingBottom: 'var(--space-8)' }}>
        <div className="container">
          <AnimateOnScroll delay={200}>
            <div
              style={{
                width: '100%',
                maxHeight: '560px',
                aspectRatio: '16/10',
                backgroundColor: 'var(--surface-container-low)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 20px 40px rgba(49, 51, 44, 0.04)',
              }}
            >
              <img
                src={project.coverUrl}
                alt={project.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Description + Facts */}
      <section className="section" id="project-description" style={{ paddingTop: 'var(--space-4)', paddingBottom: 'var(--space-10)' }}>
        <div className="container">
          <div className="grid" style={{ alignItems: 'start' }}>
            <div className="col-7">
              <AnimateOnScroll delay={100}>
                <h2 className="headline-md" style={{ marginBottom: 'var(--space-3)' }}>
                  Project Overview & Scope
                </h2>
                <p className="body-lg" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', color: 'var(--on-surface-variant)' }}>
                  {project.fullDescription}
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-5">
              <AnimateOnScroll delay={250}>
                <div
                  style={{
                    backgroundColor: 'var(--surface-container-low)',
                    borderRadius: 'var(--radius-sm)',
                    padding: 'var(--space-4)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-3)',
                    border: '1px solid rgba(49, 51, 44, 0.06)',
                  }}
                >
                  <div>
                    <p className="label-md" style={{ marginBottom: '2px', opacity: 0.7 }}>Scope</p>
                    <p className="body-lg" style={{ fontWeight: 'var(--weight-medium)' }}>{project.role}</p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '2px', opacity: 0.7 }}>Location</p>
                    <p className="body-lg">{project.location}</p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '2px', opacity: 0.7 }}>Year</p>
                    <p className="body-lg">{project.year}</p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '2px', opacity: 0.7 }}>Software & Tools</p>
                    <p className="body-lg">{project.software.join(', ')}</p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px', opacity: 0.7 }}>Key Deliverables</p>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {project.deliverables.map((d) => (
                        <li key={d} className="body-secondary" style={{ fontSize: '0.875rem' }}>
                          &bull; {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Drawing Sheets Gallery */}
      {project.sheets.length > 0 && (
        <section className="section surface-low" id="project-gallery">
          <div className="container">
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>Drawing Sheets</p>
              <h2 className="headline-md">
                {project.sheets.length} Curated Sheet{project.sheets.length !== 1 ? 's' : ''} in Collection
              </h2>
            </div>
            <div className="grid" style={{ rowGap: 'var(--space-6)' }}>
              {project.sheets.map((sheet, idx) => (
                <div key={idx} className="col-6">
                  <AnimateOnScroll delay={(idx % 2) * 120}>
                    <button
                      onClick={() => setLightboxIndex(idx)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        cursor: 'pointer',
                        background: 'none',
                        padding: 0,
                        display: 'block',
                      }}
                      aria-label={`View ${sheet.title}`}
                    >
                      <div
                        style={{
                          height: '380px',
                          backgroundColor: 'var(--surface-container-lowest)',
                          borderRadius: 'var(--radius-sm)',
                          overflow: 'hidden',
                          marginBottom: 'var(--space-2)',
                          position: 'relative',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: 'var(--space-3)',
                          border: '1px solid rgba(49, 51, 44, 0.06)',
                          transition: 'border-color var(--transition-base), box-shadow var(--transition-base)',
                        }}
                      >
                        <img
                          src={sheet.thumb}
                          alt={sheet.title}
                          loading="lazy"
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            width: 'auto',
                            height: 'auto',
                            objectFit: 'contain',
                            display: 'block',
                            transition: 'transform var(--transition-base)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.02)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        />
                        {/* Zoom indicator */}
                        <div
                          style={{
                            position: 'absolute',
                            top: 'var(--space-2)',
                            right: 'var(--space-2)',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(49, 51, 44, 0.75)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            opacity: 0,
                            transition: 'opacity var(--transition-base)',
                          }}
                          className="zoom-indicator"
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                          >
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            <line x1="11" y1="8" x2="11" y2="14" />
                            <line x1="8" y1="11" x2="14" y2="11" />
                          </svg>
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 'var(--space-2)' }}>
                        <p
                          className="body-lg"
                          style={{
                            fontWeight: 'var(--weight-medium)',
                            fontSize: '0.9375rem',
                            color: 'var(--on-surface)',
                          }}
                        >
                          {sheet.title}
                        </p>
                        <span
                          className="label-md"
                          style={{
                            opacity: 0.5,
                            flexShrink: 0,
                            fontSize: '0.6875rem',
                          }}
                        >
                          Sheet {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </button>
                  </AnimateOnScroll>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Attribution */}
      <section className="section-sm" id="project-attribution">
        <div className="container">
          <p
            className="body-secondary"
            style={{
              fontStyle: 'italic',
              fontSize: 'var(--text-label-lg)',
              textAlign: 'center',
              opacity: 0.6,
            }}
          >
            Architectural design and documentation by Keshav Ghai.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-low" id="project-cta">
        <div className="container text-center">
          <h2 className="headline-lg" style={{ marginBottom: 'var(--space-3)' }}>
            Have a project with similar requirements?
          </h2>
          <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary">
              Discuss Your Project
            </Link>
            <Link to="/work" className="btn btn-secondary">
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <DrawingLightbox
          sheets={project.sheets}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
