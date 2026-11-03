import { Link } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll.jsx';

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="section" id="about-hero">
        <div className="container">
          <div className="grid">
            <div className="col-8">
              <AnimateOnScroll delay={100}>
                <h1 className="display-lg" style={{ marginBottom: 'var(--space-3)' }}>
                  Precision drafting, reliable documentation, clear communication.
                </h1>
              </AnimateOnScroll>
              <AnimateOnScroll delay={250}>
                <p className="body-secondary" style={{ maxWidth: '520px' }}>
                  I'm Keshav — an architectural drafting technician and CAD
                  production specialist based in Ludhiana, Punjab, with professional
                  experience supporting architecture and interior design studios.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Profile */}
      <section className="section surface-low" id="professional-profile">
        <div className="container">
          <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>Background</p>
          <div className="grid">
            <div className="col-6">
              <AnimateOnScroll delay={100}>
                <h2 className="headline-lg" style={{ marginBottom: 'var(--space-3)' }}>
                  Trained through hands-on studio production, not just academic theory.
                </h2>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  My professional foundation was built during my internship at Studio
                  Eclecea in Ludhiana, where I worked across the full spectrum of
                  architectural documentation — from residential floor plans and
                  structural working drawings to interior joinery details and 3D
                  visualization.
                </p>
                <p className="body-secondary">
                  Working under senior architects and interior designers, I developed
                  a deep understanding of drafting standards, layer management
                  conventions, and the practical requirements of construction
                  documentation. Every drawing I produce is built for the site, not
                  just the screen.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-5" style={{ gridColumnStart: 8 }}>
              <AnimateOnScroll delay={300}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px' }}>Experience</p>
                    <p className="body-lg">Studio Eclecea, Ludhiana</p>
                    <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                      Architectural Intern — CAD Production & Documentation
                    </p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px' }}>Sectors</p>
                    <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                      Residential, Commercial, Hospitality, Retail, Interior
                    </p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px' }}>Core Software</p>
                    <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                      AutoCAD, SketchUp, V-Ray, Adobe Photoshop
                    </p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px' }}>Location</p>
                    <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                      Ludhiana, Punjab, India
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* What I Bring */}
      <section className="section" id="strengths">
        <div className="container">
          <p className="label-md text-center" style={{ marginBottom: 'var(--space-6)' }}>
            What I Bring
          </p>
          <div className="grid">
            <div className="col-4">
              <AnimateOnScroll delay={0}>
                <p className="headline-lg" style={{ color: 'var(--outline-variant)', marginBottom: 'var(--space-1)' }}>01</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                  Drafting Standards
                </h3>
                <p className="body-secondary">
                  Proper layer naming, consistent dimensioning, standard hatching,
                  and clean title-block formatting. Drawings are organized for
                  print, tendering, and site reference.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={150}>
                <p className="headline-lg" style={{ color: 'var(--outline-variant)', marginBottom: 'var(--space-1)' }}>02</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                  Multi-Scope Capability
                </h3>
                <p className="body-secondary">
                  I don't specialize in just one drawing type. From architectural
                  floor plans and structural layouts to kitchen joinery and false
                  ceiling grids — I cover the full production spectrum.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={300}>
                <p className="headline-lg" style={{ color: 'var(--outline-variant)', marginBottom: 'var(--space-1)' }}>03</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                  Remote-Ready Workflow
                </h3>
                <p className="body-secondary">
                  Structured file delivery, clear communication via WhatsApp and
                  email, and PDF snapshots for mid-draft review. I understand
                  the pace of studio production.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section surface-low" id="philosophy">
        <div className="container text-center">
          <AnimateOnScroll>
            <h2 className="headline-lg" style={{ maxWidth: '640px', margin: '0 auto' }}>
              I believe that <em>good documentation is invisible</em> — it communicates
              so clearly that the builder never needs to call back with questions.
            </h2>
          </AnimateOnScroll>
        </div>
      </section>

      {/* CTA */}
      <section className="section" id="about-cta">
        <div className="container text-center">
          <AnimateOnScroll>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-2)' }}>
              Let's work together.
            </h2>
            <p className="body-secondary" style={{ marginBottom: 'var(--space-4)', maxWidth: '480px', margin: '0 auto var(--space-4)' }}>
              If your studio needs overflow drafting support, a complete working
              drawing package, or documentation for a specific scope — I'm ready
              to help.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
              <Link to="/work" className="btn btn-secondary">View My Work</Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
