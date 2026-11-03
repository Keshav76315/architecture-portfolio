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
      <section className="section" id="project-header">
        <div className="container">
          <AnimateOnScroll delay={100}>
            <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
              {project.category} &bull; {project.location}
            </p>
            <h1 className="display-lg" style={{ marginBottom: 'var(--space-2)' }}>
              {project.title}
            </h1>
            <p className="body-secondary" style={{ maxWidth: '600px' }}>
              {project.shortDescription}
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Hero Cover */}
      <section className="section-sm" id="project-hero-media">
        <div className="container">
          <AnimateOnScroll delay={200}>
            <div
              style={{
                aspectRatio: '21/9',
                backgroundColor: 'var(--surface-container-low)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
              }}
            >
              <img
                src={project.coverUrl}
                alt={project.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Description + Facts */}
      <section className="section" id="project-description">
        <div className="container">
          <div className="grid">
            <div className="col-7">
              <AnimateOnScroll delay={100}>
                <p className="body-lg" style={{ whiteSpace: 'pre-wrap', marginBottom: 'var(--space-4)' }}>
                  {project.fullDescription}
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4" style={{ gridColumnStart: 9 }}>
              <AnimateOnScroll delay={250}>
                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: '4px' }}>Role</p>
                  <p className="body-lg">{project.role}</p>
                </div>
                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: '4px' }}>Location</p>
                  <p className="body-lg">{project.location}</p>
                </div>
                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: '4px' }}>Year</p>
                  <p className="body-lg">{project.year}</p>
                </div>
                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <p className="label-md" style={{ marginBottom: '4px' }}>Software</p>
                  <p className="body-lg">{project.software.join(', ')}</p>
                </div>
                <div>
                  <p className="label-md" style={{ marginBottom: '4px' }}>Deliverables</p>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {project.deliverables.map((d) => (
                      <li key={d} className="body-lg" style={{ fontSize: 'var(--text-body-md)' }}>
                        {d}
                      </li>
                    ))}
                  </ul>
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
                {project.sheets.length} Sheet{project.sheets.length !== 1 ? 's' : ''} in Package
              </h2>
            </div>
            <div className="grid" style={{ rowGap: 'var(--space-4)' }}>
              {project.sheets.map((sheet, idx) => {
                // Alternate between col-6 and col-4 layouts
                const isWide = idx % 5 === 0 || idx % 5 === 3;
                const colClass = isWide ? 'col-6' : 'col-4';

                return (
                  <div key={idx} className={colClass}>
                    <AnimateOnScroll delay={(idx % 3) * 100}>
                      <button
                        onClick={() => setLightboxIndex(idx)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          cursor: 'pointer',
                          background: 'none',
                          padding: 0,
                        }}
                        aria-label={`View ${sheet.title}`}
                      >
                        <div
                          style={{
                            aspectRatio: '4/3',
                            backgroundColor: 'var(--surface-container-lowest)',
                            borderRadius: 'var(--radius-sm)',
                            overflow: 'hidden',
                            marginBottom: 'var(--space-1)',
                            position: 'relative',
                          }}
                        >
                          <img
                            src={sheet.thumb}
                            alt={sheet.title}
                            loading="lazy"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              padding: 'var(--space-1)',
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
                              top: 'var(--space-1)',
                              right: 'var(--space-1)',
                              width: '28px',
                              height: '28px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(49, 51, 44, 0.6)',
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
                        <p
                          className="label-md"
                          style={{
                            fontSize: '0.6875rem',
                            textTransform: 'capitalize',
                          }}
                        >
                          {sheet.title}
                        </p>
                      </button>
                    </AnimateOnScroll>
                  </div>
                );
              })}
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
            Work produced during my internship at Studio Eclecea.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-low" id="project-cta">
        <div className="container text-center">
          <h2 className="headline-lg" style={{ marginBottom: 'var(--space-3)' }}>
            Need a similar documentation package?
          </h2>
          <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary">
              Discuss Your Project
            </Link>
            <Link to="/work" className="btn btn-secondary">
              View All Work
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
