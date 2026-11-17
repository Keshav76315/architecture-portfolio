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
                  Designing with purpose, detail, and practicality.
                </h1>
              </AnimateOnScroll>
              <AnimateOnScroll delay={250}>
                <p className="body-secondary" style={{ maxWidth: '580px' }}>
                  I'm Keshav Ghai — an architectural and interior designer based in Ludhiana, Punjab.
                  I develop buildable working drawings, spatial plans, bespoke joinery details,
                  and photorealistic 3D visualizations for residential, retail, and commercial projects.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Profile & Background */}
      <section className="section surface-low" id="professional-profile">
        <div className="container">
          <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>Overview</p>
          <div className="grid" style={{ alignItems: 'start' }}>
            <div className="col-7">
              <AnimateOnScroll delay={100}>
                <h2 className="headline-lg" style={{ marginBottom: 'var(--space-3)' }}>
                  Built for the site, not just the presentation screen.
                </h2>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)', lineHeight: '1.7' }}>
                  I work across residential, retail, hospitality, and commercial sectors with a practical approach
                  grounded in real-world usability. Every project is developed with rigorous attention to planning,
                  contractor coordination, and material integrity.
                </p>
                <p className="body-secondary" style={{ lineHeight: '1.7' }}>
                  My design process bridges conceptual design intent and physical construction reality. By producing
                  exhaustive 1:20 joinery shop drawings, reflected ceiling layouts, and services coordination,
                  I ensure that what is drawn is executed on site without ambiguity.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-5">
              <AnimateOnScroll delay={250}>
                <div
                  style={{
                    backgroundColor: 'var(--surface-container-lowest)',
                    padding: 'var(--space-5)',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-4)',
                    border: '1px solid rgba(49, 51, 44, 0.06)',
                    boxShadow: '0 20px 40px rgba(49, 51, 44, 0.03)',
                  }}
                >
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px', opacity: 0.7 }}>Designer</p>
                    <p className="body-lg" style={{ fontWeight: 'var(--weight-medium)' }}>Keshav Ghai</p>
                    <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                      Architectural & Interior Design
                    </p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px', opacity: 0.7 }}>Core Expertise</p>
                    <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                      Spatial Planning, Working Drawings, Millwork Detailing & 3D Visualization
                    </p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px', opacity: 0.7 }}>Software & Tools</p>
                    <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                      AutoCAD, SketchUp, V-Ray, Adobe Photoshop
                    </p>
                  </div>
                  <div>
                    <p className="label-md" style={{ marginBottom: '4px', opacity: 0.7 }}>Location & Availability</p>
                    <p className="body-secondary" style={{ fontSize: 'var(--text-body-md)' }}>
                      Ludhiana, Punjab, India (Available for On-site & Remote Work)
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section className="section" id="strengths">
        <div className="container">
          <p className="label-md text-center" style={{ marginBottom: 'var(--space-6)' }}>
            How I Work
          </p>
          <div className="grid">
            <div className="col-4">
              <AnimateOnScroll delay={0}>
                <p className="headline-lg" style={{ color: 'var(--outline-variant)', marginBottom: 'var(--space-1)' }}>01</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                  Brief & Spatial Purpose
                </h3>
                <p className="body-secondary">
                  I begin by thoroughly understanding how people will inhabit the space, functional requirements, circulation patterns, and client priorities.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={150}>
                <p className="headline-lg" style={{ color: 'var(--outline-variant)', marginBottom: 'var(--space-1)' }}>02</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                  Detailed CAD & Coordination
                </h3>
                <p className="body-secondary">
                  Drawings are produced with meticulous layering, precise dimensioning, and services integration — from architectural plans to 1:20 millwork.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-4">
              <AnimateOnScroll delay={300}>
                <p className="headline-lg" style={{ color: 'var(--outline-variant)', marginBottom: 'var(--space-1)' }}>03</p>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                  Execution-Ready Delivery
                </h3>
                <p className="body-secondary">
                  Final packages are delivered in standardized formats for contractors, engineers, and clients, ensuring seamless execution on site.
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
              I believe good design should <em>support the people who use the space every day</em>, while meticulous documentation ensures the builder executes without confusion or error.
            </h2>
          </AnimateOnScroll>
        </div>
      </section>

      {/* CTA */}
      <section className="section" id="about-cta">
        <div className="container text-center">
          <AnimateOnScroll>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-2)' }}>
              Let's shape your project together.
            </h2>
            <p className="body-secondary" style={{ marginBottom: 'var(--space-4)', maxWidth: '480px', margin: '0 auto var(--space-4)' }}>
              Whether you are planning a new residence, retail transformation, or need complete architectural drawing packages, I'm ready to help.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
              <Link to="/work" className="btn btn-secondary">Explore My Work</Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
