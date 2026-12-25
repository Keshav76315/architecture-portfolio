import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import EditorialGridLines from '../components/EditorialGridLines.jsx';
import Magnetic from '../components/Magnetic.jsx';
import BrushDivider from '../components/BrushDivider.jsx';
import TategakiMark from '../components/TategakiMark.jsx';
import HankoSeal from '../components/HankoSeal.jsx';
import { RevealText, SectionReveal } from '../components/RevealText.jsx';

const HOW_I_WORK = [
  {
    num: '01',
    title: 'Brief & Spatial Purpose',
    desc: 'I begin by thoroughly understanding how people will inhabit the space, functional requirements, circulation patterns, and client priorities.',
  },
  {
    num: '02',
    title: 'Detailed CAD & Coordination',
    desc: 'Drawings are produced with meticulous layering, precise dimensioning, and services integration — from architectural plans to 1:20 millwork.',
  },
  {
    num: '03',
    title: 'Execution-Ready Delivery',
    desc: 'Final packages are delivered in standardized formats for contractors, engineers, and clients, ensuring seamless execution on site.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section
        className="section section--no-border surface-base"
        id="about-hero"
        style={{ paddingTop: 'clamp(3rem, 6vw, 5.5rem)', paddingBottom: 'var(--space-6)' }}
      >
        <EditorialGridLines />
        <TategakiMark kanji="素" romaji="Su" position="right" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid">
            <div className="col-8">
              <span className="eyebrow-index">
                About <TategakiMark kanji="紹介" position="inline" opacity={0.75} />
              </span>
              <RevealText
                as="h1"
                className="display-lg"
                style={{ marginBottom: 'var(--space-3)' }}
              >
                Designing with purpose, detail, and practicality.
              </RevealText>
              <BrushDivider maxWidth="14rem" opacity={0.42} style={{ marginBottom: 'var(--space-3)' }} />
              <SectionReveal delay={0.18}>
                <p className="body-secondary" style={{ maxWidth: '38rem', fontSize: '1.02rem' }}>
                  I&apos;m Keshav Ghai — an architectural and interior designer based in Khanna, Punjab.
                  I develop buildable working drawings, spatial plans, bespoke joinery details,
                  and photorealistic 3D visualizations for residential, retail, and commercial projects.
                </p>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Profile & Background */}
      <section className="section surface-low" id="professional-profile">
        <div className="container">
          <div className="grid" style={{ alignItems: 'start', rowGap: 'var(--space-6)' }}>
            <div className="col-7">
              <SectionReveal>
                <span className="eyebrow-index">Overview</span>
                <h2 className="headline-lg" style={{ marginBottom: 'var(--space-4)' }}>
                  Built for the site, not just the presentation screen.
                </h2>
                <p className="body-lg" style={{ color: 'var(--on-surface-variant)', marginBottom: 'var(--space-3)' }}>
                  I work across residential, retail, hospitality, and commercial sectors with a practical approach
                  grounded in real-world usability. Every project is developed with rigorous attention to planning,
                  contractor coordination, and material integrity.
                </p>
                <p className="body-lg" style={{ color: 'var(--on-surface-variant)' }}>
                  My design process bridges conceptual design intent and physical construction reality. By producing
                  exhaustive 1:20 joinery shop drawings, reflected ceiling layouts, and services coordination,
                  I ensure that what is drawn is executed on site without ambiguity.
                </p>
              </SectionReveal>
            </div>

            <div className="col-5">
              <SectionReveal delay={0.12}>
                <div className="spec-panel" style={{ backgroundColor: 'var(--surface-container-lowest)' }}>
                  <div className="spec-panel__item">
                    <span className="label-md" style={{ color: 'var(--tertiary)', display: 'block', marginBottom: '0.25rem' }}>
                      Designer
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                      <p className="headline-sm" style={{ fontSize: '1.35rem' }}>Keshav Ghai</p>
                      <HankoSeal char="建" label="Keshav Ghai Architecture Seal" size={24} />
                    </div>
                    <p className="body-secondary" style={{ fontSize: '0.88rem' }}>
                      Architectural &amp; Interior Design
                    </p>
                  </div>

                  <div className="spec-panel__item">
                    <span className="label-md" style={{ display: 'block', marginBottom: '0.35rem', opacity: 0.72 }}>
                      Core Expertise
                    </span>
                    <p className="body-secondary" style={{ fontSize: '0.92rem' }}>
                      Spatial Planning, Working Drawings, Millwork Detailing &amp; 3D Visualization
                    </p>
                  </div>

                  <div className="spec-panel__item">
                    <span className="label-md" style={{ display: 'block', marginBottom: '0.6rem', opacity: 0.72 }}>
                      Software &amp; Tools
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {['AutoCAD', 'SketchUp', 'V-Ray', 'Adobe Photoshop'].map((sw) => (
                        <span key={sw} className="spec-chip">{sw}</span>
                      ))}
                    </div>
                  </div>

                  <div className="spec-panel__item">
                    <span className="label-md" style={{ display: 'block', marginBottom: '0.25rem', opacity: 0.72 }}>
                      Location &amp; Availability
                    </span>
                    <p className="body-secondary" style={{ fontSize: '0.92rem' }}>
                      Khanna, Punjab, India (Available for On-site &amp; Remote Work)
                    </p>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section className="section surface-base" id="strengths">
        <EditorialGridLines />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-row">
            <SectionReveal>
              <span className="eyebrow-index">Methodology</span>
              <h2 className="headline-lg">
                How I Work
              </h2>
            </SectionReveal>
          </div>

          <div className="grid" style={{ rowGap: 'var(--space-6)' }}>
            {HOW_I_WORK.map((step, idx) => (
              <div key={step.num} className="col-4">
                <SectionReveal delay={idx * 0.1}>
                  <div
                    style={{
                      borderTop: '1px solid var(--line-strong)',
                      paddingTop: 'var(--space-3)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--space-2)',
                    }}
                  >
                    <span className="eyebrow-index" style={{ marginBottom: 0 }}>
                      [{step.num}]
                    </span>
                    <h3 className="headline-sm" style={{ fontSize: '1.4rem' }}>
                      {step.title}
                    </h3>
                    <p className="body-secondary">{step.desc}</p>
                  </div>
                </SectionReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy (Warm Stone Editorial Statement) */}
      <section className="section surface-low" id="philosophy" style={{ overflow: 'hidden' }}>
        <TategakiMark kanji="和" romaji="Wa" position="left" opacity={0.18} />
        <div
          className="enso-anchor"
          aria-hidden="true"
          style={{
            width: '320px',
            height: '320px',
            right: '8%',
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        >
          <img
            src="/ink/enso-accent.webp"
            alt=""
            className="enso-watermark enso-watermark--reverse"
            style={{ opacity: 0.1 }}
          />
        </div>
        <div className="container text-center" style={{ position: 'relative', zIndex: 2 }}>
          <SectionReveal>
            <span className="eyebrow-index">Philosophy</span>
            <h2
              className="editorial-serif"
              style={{
                fontSize: 'clamp(1.65rem, 3.2vw, 2.65rem)',
                lineHeight: 1.28,
                maxWidth: '48rem',
                margin: '0 auto',
                color: 'var(--on-surface)',
                fontWeight: 400,
              }}
            >
              I believe good design should support the people who use the space every day, while meticulous documentation ensures the builder executes without confusion or error.
            </h2>
            <BrushDivider maxWidth="14rem" align="center" opacity={0.45} style={{ marginTop: 'var(--space-4)' }} />
          </SectionReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-base" id="about-cta">
        <div className="container text-center">
          <SectionReveal>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-3)' }}>
              Let&apos;s shape your project together.
            </h2>
            <p className="body-secondary" style={{ maxWidth: '30rem', margin: '0 auto var(--space-5)' }}>
              Whether you are planning a new residence, retail transformation, or need complete architectural drawing packages, I&apos;m ready to help.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Magnetic strength={0.28}>
                <Link to="/contact" className="btn btn-primary">
                  <span>Start a Conversation</span>
                  <ArrowUpRight size={15} />
                </Link>
              </Magnetic>
              <Magnetic strength={0.28}>
                <Link to="/work" className="btn btn-secondary">
                  Explore My Work
                </Link>
              </Magnetic>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
