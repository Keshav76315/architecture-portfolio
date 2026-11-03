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
                  A curated selection of architectural drafting, working drawings,
                  and interior documentation produced during my professional practice.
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
          <div className="grid" style={{ rowGap: 'var(--space-8)' }}>
            {projects.length === 0 ? (
              <div className="col-full text-center" style={{ padding: 'var(--space-8) 0' }}>
                <p className="body-secondary">No projects in this category yet.</p>
              </div>
            ) : (
              projects.map((project, idx) => {
                // Asymmetric grid layout pattern
                let colClass = 'col-5';
                let style = {};

                if (idx % 4 === 1) {
                  colClass = 'col-5';
                  style = { gridColumnStart: 7, paddingTop: 'var(--space-8)' };
                } else if (idx % 4 === 2) {
                  colClass = 'col-5';
                  style = {};
                } else if (idx % 4 === 3) {
                  colClass = 'col-6';
                  style = { gridColumnStart: 7 };
                }

                return (
                  <div key={project.slug} className={colClass} style={style}>
                    <AnimateOnScroll delay={(idx % 4) * 150}>
                      <Link
                        to={`/work/${project.slug}`}
                        style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                      >
                        <div
                          style={{
                            aspectRatio: idx % 4 === 2 ? '1/1' : idx % 4 === 3 ? '16/10' : '4/5',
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
                              transition:
                                'transform var(--transition-base), filter var(--transition-base)',
                              filter: 'grayscale(30%)',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'scale(1.03)';
                              e.currentTarget.style.filter = 'grayscale(0%)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'scale(1)';
                              e.currentTarget.style.filter = 'grayscale(30%)';
                            }}
                          />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-1)' }}>
                          <p className="label-md">{project.category}</p>
                          <p className="label-md" style={{ opacity: 0.6 }}>
                            {project.sheets.length} Drawing{project.sheets.length !== 1 ? 's' : ''}
                          </p>
                        </div>
                        <h3 className="headline-sm">{project.title}</h3>
                      </Link>
                    </AnimateOnScroll>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-low" id="projects-cta">
        <div className="container text-center">
          <h2 className="display-md" style={{ marginBottom: 'var(--space-3)' }}>
            Need similar documentation for your project?
          </h2>
          <Link to="/contact" className="btn btn-primary">
            Discuss Your Requirements
          </Link>
        </div>
      </section>
    </>
  );
}
