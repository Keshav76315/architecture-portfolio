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
          <div className="grid" style={{ alignItems: 'center' }}>
            <div className="col-7">
              <AnimateOnScroll delay={100}>
                <h1 className="display-lg" style={{ marginBottom: 'var(--space-3)' }}>
                  Architecture & interior design crafted with precision, purpose, and in-depth detailing.
                </h1>
              </AnimateOnScroll>
              <AnimateOnScroll delay={250}>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-4)', maxWidth: '600px' }}>
                  I'm Keshav Ghai — an architectural and interior designer based in Ludhiana, Punjab.
                  I develop buildable working drawings, spatial plans, bespoke joinery details,
                  and photorealistic 3D visualizations across residential and commercial spaces.
                </p>
                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                  <Link to="/work" className="btn btn-primary">View Collections</Link>
                  <Link to="/contact" className="btn btn-secondary">Discuss Your Project</Link>
                </div>
              </AnimateOnScroll>
            </div>
            <div className="col-5">
              <AnimateOnScroll delay={350}>
                <div
                  style={{
                    aspectRatio: '4/5',
                    backgroundColor: 'var(--surface-container-low)',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src="/projects/facades-3d/cover.webp"
                    alt="Keshav Ghai Architectural Visualisation"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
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
                <p className="headline-md" style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>50+</p>
                <p className="label-md">Drawing Packages & Sheets</p>
              </AnimateOnScroll>
            </div>
            <div className="col-3">
              <AnimateOnScroll delay={100}>
                <p className="headline-md" style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>7</p>
                <p className="label-md">Core Design Scopes</p>
              </AnimateOnScroll>
            </div>
            <div className="col-3">
              <AnimateOnScroll delay={200}>
                <p className="headline-md" style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>CAD & 3D</p>
                <p className="label-md">Contractor-Ready Standards</p>
              </AnimateOnScroll>
            </div>
            <div className="col-3">
              <AnimateOnScroll delay={300}>
                <p className="body-secondary" style={{ fontSize: '0.875rem' }}>
                  Based in Ludhiana, Punjab. Available for architectural projects & remote collaboration.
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
                  Design approached with clarity, precision, and purpose.
                </h2>
              </AnimateOnScroll>
            </div>
            <div className="col-4" style={{ display: 'flex', alignItems: 'flex-end' }}>
              <AnimateOnScroll delay={300}>
                <p className="body-secondary">
                  The focus is on practical solutions, detailed execution, and spaces that feel both functional and refined. Every sheet is produced with clarity, accuracy, and contractor-ready precision.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section surface-low" id="services">
        <div className="container">
          <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>Capabilities</p>
          <h2 className="headline-md" style={{ marginBottom: 'var(--space-6)' }}>
            What I Deliver
          </h2>
          <div className="grid">
            <div className="col-4">
              <AnimateOnScroll delay={0}>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Architecture & Spatial Planning</h3>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  Comprehensive floor plans, site zoning, structural coordination, and 2.5D axonometric layouts tailored to living patterns.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                  <li className="label-md">&bull; Multi-Level Floor Plans</li>
                  <li className="label-md">&bull; Structural Column Coordination</li>
                  <li className="label-md">&bull; Axonometric Spatial Layouts</li>
                </ul>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={150}>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Interior Design & Millwork Detailing</h3>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  Bespoke joinery shop drawings, modular kitchens, wardrobe internal carcasses, and custom furniture with full hardware specifications.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                  <li className="label-md">&bull; Joinery Shop Drawings (1:20)</li>
                  <li className="label-md">&bull; Modular Kitchen Elevation Packages</li>
                  <li className="label-md">&bull; Wardrobe & Vanity Detailing</li>
                </ul>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={300}>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>3D Visualization & Working Packages</h3>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  Photorealistic exterior facade renderings, reflected ceiling plans with cove lighting, and complete MEP services coordination.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                  <li className="label-md">&bull; 3D Front Facade Renders</li>
                  <li className="label-md">&bull; Reflected False Ceiling Grids</li>
                  <li className="label-md">&bull; Electrical & Plumbing Coordination</li>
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
              <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>Curated Collections</p>
              <h2 className="headline-md">Selected Work by Scope</h2>
            </div>
            <Link to="/work" className="btn-text">View All Collections</Link>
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
                        fontWeight: 'var(--weight-light)',
                        letterSpacing: 'var(--tracking-tight)',
                      }}
                    >
                      {project.title}
                    </h3>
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
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Practical Design Thinking</h3>
                <p className="body-secondary">
                  Every plan and space is resolved for real-world functionality, circulation comfort, and material durability before aesthetics are applied.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={150}>
                <p className="label-md" style={{ marginBottom: 'var(--space-1)', color: 'var(--tertiary)' }}>02</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Contractor-Ready Precision</h3>
                <p className="body-secondary">
                  From structural columns to 1:20 joinery sections, drawings are dimensioned, specified, and layer-organized to eliminate site ambiguity.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={300}>
                <p className="label-md" style={{ marginBottom: 'var(--space-1)', color: 'var(--tertiary)' }}>03</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>Multi-Scope Versatility</h3>
                <p className="body-secondary">
                  Capable of delivering across the full spectrum — from architectural floor plans and 3D elevations to false ceiling grids and custom joinery shop drawings.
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
              Have a project in mind?
            </h2>
            <p className="body-secondary" style={{ marginBottom: 'var(--space-4)', maxWidth: '520px', margin: '0 auto var(--space-4)' }}>
              Let's discuss how we can bring your space to life with clear, detailed, and buildable architectural design.
            </p>
            <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
