import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getProjects, CATEGORIES } from '../../data/projects.js';
import EditorialGridLines from '../components/EditorialGridLines.jsx';
import Magnetic from '../components/Magnetic.jsx';
import BrushDivider from '../components/BrushDivider.jsx';
import TategakiMark from '../components/TategakiMark.jsx';
import { SectionReveal } from '../components/RevealText.jsx';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const projects = getProjects(filter);

  return (
    <>
      {/* Header */}
      <section
        className="section section--no-border surface-base"
        id="projects-header"
        style={{ paddingTop: 'clamp(3rem, 6vw, 5.5rem)', paddingBottom: 'var(--space-6)' }}
      >
        <EditorialGridLines />
        <TategakiMark kanji="作品" romaji="Sakuhin" position="right" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid" style={{ alignItems: 'flex-end', rowGap: 'var(--space-4)' }}>
            <div className="col-7">
              <SectionReveal>
                <span className="eyebrow-index">
                  Archive <TategakiMark kanji="作品" position="inline" opacity={0.75} />
                </span>
                <h1 className="display-lg">
                  Selected Work
                </h1>
                <BrushDivider maxWidth="13rem" opacity={0.42} style={{ marginTop: 'var(--space-2)' }} />
              </SectionReveal>
            </div>
            <div className="col-5">
              <SectionReveal delay={0.14}>
                <p className="body-secondary" style={{ maxWidth: '30rem' }}>
                  A curated portfolio of architectural planning, interior environments,
                  and technical working packages shaped by practical requirements and detail-driven execution.
                </p>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="section-sm surface-low" id="project-filters" style={{ padding: '1.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div className="filter-pills">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`filter-pill ${cat === filter ? 'filter-pill--active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="label-md" style={{ opacity: 0.72 }}>
              {projects.length} Collection{projects.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="section surface-base" id="project-grid">
        <EditorialGridLines />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {projects.length === 0 ? (
            <div className="text-center" style={{ padding: 'var(--space-8) 0' }}>
              <p className="body-secondary">No collections in this category yet.</p>
            </div>
          ) : (
            <div className="projects-grid">
              {projects.map((project, idx) => (
                <SectionReveal key={project.slug} delay={(idx % 2) * 0.08}>
                  <Link
                    to={`/work/${project.slug}`}
                    data-cursor-label="View"
                    style={{ display: 'block', color: 'inherit' }}
                  >
                    <div
                      className="media-frame shoji-frame"
                      style={{
                        aspectRatio: '4/5',
                        marginBottom: 'var(--space-2)',
                      }}
                    >
                      <img src={project.coverUrl} alt={project.title} loading="lazy" />
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '1rem',
                        paddingBottom: '0.7rem',
                        marginBottom: '0.7rem',
                        borderBottom: '1px solid var(--line)',
                      }}
                    >
                      <span className="label-md" style={{ color: 'var(--tertiary)' }}>
                        {String(idx + 1).padStart(2, '0')} // {project.category}
                      </span>
                      <span className="label-md" style={{ whiteSpace: 'nowrap', opacity: 0.72 }}>
                        {project.sheets.length} Drawing{project.sheets.length !== 1 ? 's' : ''}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.45rem' }}>
                      <h3 className="headline-sm" style={{ fontSize: '1.5rem' }}>
                        {project.title}
                      </h3>
                      <ArrowUpRight size={20} style={{ color: 'var(--tertiary)', flexShrink: 0 }} />
                    </div>

                    <p className="body-secondary" style={{ fontSize: '0.9rem' }}>
                      {project.shortDescription}
                    </p>
                  </Link>
                </SectionReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-low" id="projects-cta">
        <div className="container text-center">
          <SectionReveal>
            <span className="eyebrow-index">02 // INQUIRY</span>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-3)' }}>
              Have a project in mind?
            </h2>
            <p className="body-secondary" style={{ maxWidth: '30rem', margin: '0 auto var(--space-5)' }}>
              Let&apos;s discuss how we can bring your space to life with clear, functional, and well-designed architectural drawings.
            </p>
            <Magnetic strength={0.3}>
              <Link to="/contact" className="btn btn-primary">
                <span>Start a Conversation</span>
                <ArrowUpRight size={15} />
              </Link>
            </Magnetic>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
