import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ZoomIn } from 'lucide-react';
import { getProjectBySlug } from '../../data/projects.js';
import EditorialGridLines from '../components/EditorialGridLines.jsx';
import Magnetic from '../components/Magnetic.jsx';
import DrawingLightbox from '../components/DrawingLightbox.jsx';
import BrushDivider from '../components/BrushDivider.jsx';
import TategakiMark from '../components/TategakiMark.jsx';
import HankoSeal from '../components/HankoSeal.jsx';
import { SectionReveal } from '../components/RevealText.jsx';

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
      <section
        className="section section--no-border surface-base"
        id="project-header"
        style={{ paddingTop: 'clamp(3rem, 6vw, 5.5rem)', paddingBottom: 'var(--space-5)' }}
      >
        <EditorialGridLines />
        <TategakiMark kanji="図面" romaji="Zumen" position="right" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <SectionReveal>
            <Link
              to="/work"
              className="btn-text"
              style={{ marginBottom: 'var(--space-4)' }}
            >
              <ArrowLeft size={13} /> Back to Selected Work
            </Link>

            <span className="eyebrow-index" style={{ display: 'block', marginTop: 'var(--space-2)' }}>
              {project.category} // {project.location}
            </span>

            <h1 className="display-lg" style={{ marginBottom: 'var(--space-3)', maxWidth: '54rem' }}>
              {project.title}
            </h1>

            <p className="editorial-serif" style={{ fontSize: 'clamp(1.25rem, 2vw, 1.6rem)', color: 'var(--on-surface-variant)', maxWidth: '46rem' }}>
              {project.shortDescription}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Hero Cover */}
      <section className="section-sm surface-base" id="project-hero-media" style={{ borderTop: 'none', paddingTop: 0 }}>
        <div className="container">
          <SectionReveal delay={0.1}>
            <div
              className="media-frame"
              style={{
                width: '100%',
                maxHeight: '580px',
                aspectRatio: '16/10',
                boxShadow: 'var(--shadow-ambient)',
              }}
            >
              <img
                src={project.coverUrl}
                alt={project.title}
                style={{ objectPosition: 'center' }}
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Overview + Specification Sheet */}
      <section className="section surface-base" id="project-description">
        <EditorialGridLines />
        <TategakiMark kanji="図面" romaji="Zumen" position="right" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid" style={{ alignItems: 'start', rowGap: 'var(--space-6)' }}>
            <div className="col-7">
              <SectionReveal>
                <span className="eyebrow-index">01 // OVERVIEW</span>
                <h2 className="headline-md" style={{ marginBottom: 'var(--space-3)' }}>
                  Project Overview &amp; Scope
                </h2>
                <p className="body-lg" style={{ whiteSpace: 'pre-wrap', color: 'var(--on-surface-variant)' }}>
                  {project.fullDescription}
                </p>
              </SectionReveal>
            </div>

            <div className="col-5">
              <SectionReveal delay={0.12}>
                <div className="spec-panel">
                  <div className="spec-panel__item">
                    <span className="label-md" style={{ color: 'var(--tertiary)', display: 'block', marginBottom: '0.25rem' }}>
                      Scope
                    </span>
                    <p className="body-lg" style={{ fontWeight: 600 }}>{project.role}</p>
                  </div>

                  <div className="spec-panel__item" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <span className="label-md" style={{ display: 'block', marginBottom: '0.25rem', opacity: 0.72 }}>
                        Location
                      </span>
                      <p className="body-lg">{project.location}</p>
                    </div>
                    <div>
                      <span className="label-md" style={{ display: 'block', marginBottom: '0.25rem', opacity: 0.72 }}>
                        Year
                      </span>
                      <p className="body-lg">{project.year}</p>
                    </div>
                  </div>

                  <div className="spec-panel__item">
                    <span className="label-md" style={{ display: 'block', marginBottom: '0.6rem', opacity: 0.72 }}>
                      Software &amp; Tools
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {project.software.map((sw) => (
                        <span key={sw} className="spec-chip">{sw}</span>
                      ))}
                    </div>
                  </div>

                  <div className="spec-panel__item">
                    <span className="label-md" style={{ display: 'block', marginBottom: '0.6rem', opacity: 0.72 }}>
                      Key Deliverables
                    </span>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      {project.deliverables.map((d) => (
                        <li key={d} className="body-secondary" style={{ fontSize: '0.88rem', display: 'flex', gap: '0.5rem' }}>
                          <span style={{ color: 'var(--tertiary)', fontFamily: 'var(--font-mono)' }}>→</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Drawing Sheets Gallery */}
      {project.sheets.length > 0 && (
        <section className="section surface-low" id="project-gallery">
          <div className="container">
            <div className="section-header-row">
              <SectionReveal>
                <span className="eyebrow-index">02 // DRAWING SHEETS</span>
                <h2 className="display-md" style={{ textTransform: 'uppercase' }}>
                  {project.sheets.length} Curated Sheet{project.sheets.length !== 1 ? 's' : ''}
                </h2>
              </SectionReveal>
              <SectionReveal delay={0.1}>
                <span className="label-md" style={{ opacity: 0.75 }}>
                  Click any sheet to inspect full-res
                </span>
              </SectionReveal>
            </div>

            <div className="projects-grid">
              {project.sheets.map((sheet, idx) => (
                <SectionReveal key={idx} delay={(idx % 2) * 0.08}>
                  <button
                    type="button"
                    className="sheet-card"
                    data-cursor-label="Inspect"
                    onClick={() => setLightboxIndex(idx)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'block',
                    }}
                    aria-label={`Inspect ${sheet.title}`}
                  >
                    <div
                      className="shoji-frame"
                      style={{
                        height: '380px',
                        backgroundColor: 'var(--surface-container-lowest)',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        marginBottom: 'var(--space-2)',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 'var(--space-3)',
                        border: '1px solid var(--line)',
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
                          transition: 'transform 0.55s var(--ease-expo)',
                        }}
                      />
                      <div
                        className="zoom-indicator"
                        style={{
                          position: 'absolute',
                          top: '0.85rem',
                          right: '0.85rem',
                          width: '2.25rem',
                          height: '2.25rem',
                          borderRadius: '50%',
                          backgroundColor: 'var(--on-surface)',
                          color: 'var(--surface)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          opacity: 0,
                          transition: 'opacity 0.25s ease',
                        }}
                      >
                        <ZoomIn size={15} />
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '1rem',
                        paddingTop: '0.5rem',
                        borderTop: '1px solid var(--line)',
                      }}
                    >
                      <span className="headline-sm" style={{ fontSize: '1.05rem' }}>
                        {sheet.title}
                      </span>
                      <span className="label-md" style={{ color: 'var(--tertiary)', flexShrink: 0 }}>
                        Sheet {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </button>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Attribution */}
      <section className="section-sm surface-base" id="project-attribution">
        <div className="container text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
          <HankoSeal char="匠" label="Takumi — Craftsmanship seal" size={24} />
          <p className="editorial-serif" style={{ fontSize: '1.15rem', color: 'var(--on-surface-variant)' }}>
            Architectural design and documentation by Keshav Ghai.
          </p>
          <BrushDivider maxWidth="11rem" align="center" opacity={0.4} />
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-low" id="project-cta">
        <div className="container text-center">
          <SectionReveal>
            <h2 className="headline-lg" style={{ marginBottom: 'var(--space-4)' }}>
              Have a project with similar requirements?
            </h2>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Magnetic strength={0.28}>
                <Link to="/contact" className="btn btn-primary">
                  <span>Discuss Your Project</span>
                  <ArrowUpRight size={15} />
                </Link>
              </Magnetic>
              <Magnetic strength={0.28}>
                <Link to="/work" className="btn btn-secondary">
                  View All Collections
                </Link>
              </Magnetic>
            </div>
          </SectionReveal>
        </div>
      </section>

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
