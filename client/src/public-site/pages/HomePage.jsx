import { Link } from 'react-router-dom';
import { getFeaturedProjects } from '../../data/projects.js';
import AnimateOnScroll from '../components/AnimateOnScroll.jsx';

export default function HomePage() {
  const featured = getFeaturedProjects(3);

  return (
    <>
      {/* Hero */}
      <section className="section" id="hero" style={{ paddingBottom: 'var(--space-8)' }}>
        <div className="container">
          <div className="grid">
            <div className="col-8">
              <AnimateOnScroll delay={100}>
                <h1 className="display-lg" style={{ marginBottom: 'var(--space-3)' }}>
                  Architectural Drafting, CAD Documentation & Spatial Visualization.
                </h1>
              </AnimateOnScroll>
              <AnimateOnScroll delay={250}>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-4)', maxWidth: '600px' }}>
                  Transforming architectural concepts and design briefs into buildable
                  working drawings, joinery details, and presentation documentation.
                </p>
                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                  <Link to="/work" className="btn btn-primary">View Portfolio</Link>
                  <Link to="/contact" className="btn btn-secondary">Discuss a Project</Link>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Strip */}
      <section className="section-sm surface-low" id="proof-strip">
        <div className="container">
          <div className="grid">
            <div className="col-3">
              <AnimateOnScroll delay={0}>
                <p className="headline-md" style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>40+</p>
                <p className="label-md">Drawing Packages</p>
              </AnimateOnScroll>
            </div>
            <div className="col-3">
              <AnimateOnScroll delay={100}>
                <p className="headline-md" style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>CAD & 3D</p>
                <p className="label-md">Standards Compliant</p>
              </AnimateOnScroll>
            </div>
            <div className="col-3">
              <AnimateOnScroll delay={200}>
                <p className="headline-md" style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>Fast</p>
                <p className="label-md">Remote Turnaround</p>
              </AnimateOnScroll>
            </div>
            <div className="col-3">
              <AnimateOnScroll delay={300}>
                <p className="body-secondary" style={{ fontSize: '0.875rem' }}>
                  Based in Ludhiana, Punjab. Available for remote collaboration worldwide.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Statement */}
      <section className="section" id="intro">
        <div className="container">
          <div className="grid">
            <div className="col-8">
              <AnimateOnScroll delay={100}>
                <h2 className="headline-lg" style={{ marginBottom: 'var(--space-3)' }}>
                  Precision drafting and documentation that bridges the gap between design intent and construction reality.
                </h2>
              </AnimateOnScroll>
            </div>
            <div className="col-4" style={{ display: 'flex', alignItems: 'flex-end' }}>
              <AnimateOnScroll delay={300}>
                <p className="body-secondary">
                  From floor plans and working drawings to millwork details and 3D
                  visualizations, every sheet is produced with clarity, accuracy,
                  and contractor-ready precision.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section surface-low" id="services">
        <div className="container">
          <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>Services</p>
          <h2 className="headline-md" style={{ marginBottom: 'var(--space-6)' }}>
            What I Deliver
          </h2>
          <div className="grid">
            <div className="col-4">
              <AnimateOnScroll delay={0}>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>CAD Drafting & Working Drawings</h3>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  Floor plans, sections, elevations, and site plans drawn to standard
                  scales with proper dimensioning, hatching, and layer management.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                  <li className="label-md">&bull; Floor Plan Layouts</li>
                  <li className="label-md">&bull; Foundation & Column Drawings</li>
                  <li className="label-md">&bull; Elevation & Section Details</li>
                </ul>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={150}>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Interior & Millwork Detailing</h3>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  Joinery shop drawings, kitchen elevations, wardrobe internals,
                  and furniture details with material specifications.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                  <li className="label-md">&bull; Joinery Shop Drawings</li>
                  <li className="label-md">&bull; Kitchen Elevation Packages</li>
                  <li className="label-md">&bull; False Ceiling Plans</li>
                </ul>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={300}>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>3D Visualization & Presentation</h3>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  SketchUp models, rendered presentations, and 2.5D axonometric
                  spatial layouts for client approvals.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                  <li className="label-md">&bull; 3D SketchUp Models</li>
                  <li className="label-md">&bull; Rendered Elevations</li>
                  <li className="label-md">&bull; Presentation Boards</li>
                </ul>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section" id="featured-projects">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-6)' }}>
            <div>
              <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>Selected Work</p>
              <h2 className="headline-md">Featured Projects</h2>
            </div>
            <Link to="/work" className="btn-text">View All Work</Link>
          </div>
          <div className="grid" style={{ rowGap: 'var(--space-6)' }}>
            {featured.map((project, idx) => (
              <div key={project.slug} className="col-4">
                <AnimateOnScroll delay={idx * 150}>
                  <Link to={`/work/${project.slug}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <div style={{
                      aspectRatio: '4/5',
                      backgroundColor: 'var(--surface-container-low)',
                      marginBottom: 'var(--space-2)',
                      overflow: 'hidden',
                      borderRadius: 'var(--radius-sm)',
                      position: 'relative',
                    }}>
                      <img
                        src={project.coverUrl}
                        alt={project.title}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform var(--transition-base), filter var(--transition-base)',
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
                    <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
                      {project.category}
                    </p>
                    <h3 className="headline-sm">{project.title}</h3>
                  </Link>
                </AnimateOnScroll>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="section surface-low" id="why-me">
        <div className="container">
          <div className="grid">
            <div className="col-4">
              <AnimateOnScroll delay={0}>
                <p className="label-md" style={{ marginBottom: 'var(--space-1)', color: 'var(--tertiary)' }}>01</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Drafting Precision</h3>
                <p className="body-secondary">
                  Every line, dimension, and annotation is placed with intention.
                  Proper layer management, scale consistency, and title-block
                  standards are maintained across all sheets.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={150}>
                <p className="label-md" style={{ marginBottom: 'var(--space-1)', color: 'var(--tertiary)' }}>02</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Reliable Turnaround</h3>
                <p className="body-secondary">
                  Clear communication, structured file delivery, and on-time
                  completion. I understand the pace of studio production and
                  work accordingly.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={300}>
                <p className="label-md" style={{ marginBottom: 'var(--space-1)', color: 'var(--tertiary)' }}>03</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Multi-Sector Experience</h3>
                <p className="body-secondary">
                  From luxury residences to commercial banquet halls and retail
                  showrooms, I've drafted across residential, commercial, and
                  hospitality sectors.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" id="cta">
        <div className="container text-center">
          <AnimateOnScroll>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-3)' }}>
              Need drafting support for your studio?
            </h2>
            <p className="body-secondary" style={{ marginBottom: 'var(--space-4)', maxWidth: '480px', margin: '0 auto var(--space-4)' }}>
              Whether you need overflow production support, a complete working drawing
              package, or shop drawings for a specific scope, let's discuss how I can help.
            </p>
            <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
