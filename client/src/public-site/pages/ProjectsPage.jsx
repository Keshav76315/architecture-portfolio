import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects, CATEGORIES } from '../../data/projects.js';
import AnimateOnScroll from '../components/AnimateOnScroll.jsx';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const projects = getProjects(filter);

  return (
    <>
      {/* Header */}
      <section className="section" id="projects-header">
        <div className="container">
          <div className="grid">
            <div className="col-7">
              <AnimateOnScroll delay={100}>
                <h1 className="display-lg">Selected Work</h1>
              </AnimateOnScroll>
            </div>
            <div className="col-5" style={{ display: 'flex', alignItems: 'flex-end' }}>
              <AnimateOnScroll delay={250}>
                <p className="body-secondary">
                  A curated portfolio of architectural planning, interior environments,
                  and technical working packages shaped by practical requirements and detail-driven execution.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="section-sm" id="project-filters">
        <div className="container">
          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="label-md"
                style={{
                  paddingBottom: '4px',
                  borderBottom: cat === filter ? '1px solid var(--on-surface)' : '1px solid transparent',
                  color: cat === filter ? 'var(--on-surface)' : 'var(--on-surface-variant)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-base)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="section" id="project-grid">
        <div className="container">
          {projects.length === 0 ? (
            <div className="text-center" style={{ padding: 'var(--space-8) 0' }}>
              <p className="body-secondary">No collections in this category yet.</p>
            </div>
          ) : (
            <div className="projects-grid">
              {projects.map((project, idx) => (
                <div key={project.slug}>
                  <AnimateOnScroll delay={(idx % 2) * 120}>
                    <Link
                      to={`/work/${project.slug}`}
                      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                      className="project-collection-card"
                    >
                        <div
                          style={{
                            aspectRatio: '4/5',
                            backgroundColor: 'var(--surface-container-low)',
                            marginBottom: 'var(--space-2)',
                            overflow: 'hidden',
                            borderRadius: 'var(--radius-sm)',
                            position: 'relative',
                          }}
                        >
                          <img
                            src={project.coverUrl}
                            alt={project.title}
                            loading="lazy"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              transition: 'transform var(--transition-base)',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'scale(1.03)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'scale(1)';
                            }}
                          />
                        </div>

                        {/* Metadata row with guaranteed gap and baseline alignment */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'baseline',
                            gap: 'var(--space-2)',
                            marginBottom: 'var(--space-1)',
                          }}
                        >
                          <p
                            className="label-md"
                            style={{
                              flex: '1 1 auto',
                              minWidth: 0,
                              letterSpacing: 'var(--tracking-wide)',
                              textTransform: 'uppercase',
                              color: 'var(--on-surface-variant)',
                            }}
                          >
                            {project.category}
                          </p>
                          <p
                            className="label-md"
                            style={{
                              opacity: 0.6,
                              whiteSpace: 'nowrap',
                              flexShrink: 0,
                              color: 'var(--on-surface-variant)',
                            }}
                          >
                            {project.sheets.length} Drawing{project.sheets.length !== 1 ? 's' : ''}
                          </p>
                        </div>

                        <h3
                          className="headline-sm"
                          style={{
                            letterSpacing: 'var(--tracking-tight)',
                            fontWeight: 'var(--weight-light)',
                          }}
                        >
                          {project.title}
                        </h3>
                      </Link>
                    </AnimateOnScroll>
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-low" id="projects-cta">
        <div className="container text-center">
          <h2 className="display-md" style={{ marginBottom: 'var(--space-3)' }}>
            Have a project in mind?
          </h2>
          <p className="body-secondary" style={{ maxWidth: '480px', margin: '0 auto var(--space-4)' }}>
            Let’s discuss how we can bring your space to life with clear, functional, and well-designed architectural drawings.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
