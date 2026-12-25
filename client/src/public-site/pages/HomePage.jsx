import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getFeaturedProjects } from '../../data/projects.js';
import SumiPavilionHero from '../components/SumiPavilionHero.jsx';
import BrushDivider from '../components/BrushDivider.jsx';
import TategakiMark from '../components/TategakiMark.jsx';
import KumikoPattern from '../components/KumikoPattern.jsx';
import EditorialGridLines from '../components/EditorialGridLines.jsx';
import Magnetic from '../components/Magnetic.jsx';
import { RevealText, SectionReveal } from '../components/RevealText.jsx';

const SERVICES = [
  {
    index: '01',
    title: 'Architecture & Spatial Planning',
    description:
      'Comprehensive floor plans, site zoning, structural coordination, and 2.5D axonometric layouts tailored to living patterns.',
    items: [
      'Multi-Level Floor Plans',
      'Structural Column Coordination',
      'Axonometric Spatial Layouts',
    ],
  },
  {
    index: '02',
    title: 'Interior Design & Millwork Detailing',
    description:
      'Bespoke joinery shop drawings, modular kitchens, wardrobe internal carcasses, and custom furniture with full hardware specifications.',
    items: [
      'Joinery Shop Drawings (1:20)',
      'Modular Kitchen Elevation Packages',
      'Wardrobe & Vanity Detailing',
    ],
  },
  {
    index: '03',
    title: '3D Visualization & Working Packages',
    description:
      'Photorealistic exterior facade renderings, reflected ceiling plans with cove lighting, and complete MEP services coordination.',
    items: [
      '3D Front Facade Renders',
      'Reflected False Ceiling Grids',
      'Electrical & Plumbing Coordination',
    ],
  },
];

const PILLARS = [
  {
    index: '01',
    title: 'Practical Design Thinking',
    description:
      'Every plan and space is resolved for real-world functionality, circulation comfort, and material durability before aesthetics are applied.',
  },
  {
    index: '02',
    title: 'Contractor-Ready Precision',
    description:
      'From structural columns to 1:20 joinery sections, drawings are dimensioned, specified, and layer-organized to eliminate site ambiguity.',
  },
  {
    index: '03',
    title: 'Multi-Scope Versatility',
    description:
      'Capable of delivering across the full spectrum — from architectural floor plans and 3D elevations to false ceiling grids and custom joinery shop drawings.',
  },
];

export default function HomePage() {
  const featured = getFeaturedProjects(3);

  return (
    <>
      {/* ─── 01 // Original 2-Column Editorial Split Hero ─── */}
      <section
        className="section section--no-border surface-base"
        id="hero"
        style={{
          paddingTop: 'clamp(2.5rem, 5vw, 4.75rem)',
          paddingBottom: 'clamp(3rem, 5vw, 4.75rem)',
        }}
      >
        <EditorialGridLines />
        <TategakiMark kanji="建築" romaji="Kenchiku" position="right" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid" style={{ alignItems: 'center', rowGap: 'var(--space-6)' }}>
            {/* Left: Editorial Copy & Dual Actions */}
            <div className="col-7">
              <SectionReveal>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    marginBottom: 'var(--space-3)',
                  }}
                >
                  <span className="status-dot" />
                  <span className="label-md" style={{ color: 'var(--tertiary)' }}>
                    Khanna, Punjab — Architecture &amp; Interiors
                  </span>
                </div>

                <h1 className="display-lg" style={{ marginBottom: 'var(--space-3)', maxWidth: '42rem' }}>
                  Architecture &amp; interior design crafted with precision, purpose, and{' '}
                  <span className="editorial-serif" style={{ fontWeight: 400, color: 'var(--tertiary)' }}>
                    in-depth detailing.
                  </span>
                </h1>

                <p className="body-secondary" style={{ maxWidth: '35rem', marginBottom: 'var(--space-4)', fontSize: '1.02rem' }}>
                  I&apos;m Keshav Ghai — an architectural and interior designer based in Khanna, Punjab.
                  I develop buildable working drawings, spatial plans, bespoke joinery details,
                  and photorealistic 3D visualizations across residential and commercial spaces.
                </p>

                <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <Magnetic strength={0.25}>
                    <Link to="/work" className="btn btn-primary">
                      <span>View Collections</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.22}>
                    <Link to="/contact" className="btn btn-secondary">
                      Discuss Your Project
                    </Link>
                  </Magnetic>
                </div>
              </SectionReveal>
            </div>

            {/* Right: Sumi-e Courtyard Pavilion Ink Showcase */}
            <div className="col-5">
              <SectionReveal delay={0.14}>
                <SumiPavilionHero />
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 02 // Proof Strip (4-Column Architectural Ledger) ─── */}
      <KumikoPattern height={16} opacity={0.16} />
      <section className="section-sm surface-low" id="proof-strip" style={{ borderTop: 'none' }}>
        <div className="container">
          <div className="grid" style={{ alignItems: 'center', rowGap: 'var(--space-3)' }}>
            <div className="col-3 proof-cell">
              <SectionReveal delay={0}>
                <p className="display-md" style={{ fontSize: 'clamp(1.85rem, 2.8vw, 2.4rem)', marginBottom: '0.2rem' }}>
                  50+
                </p>
                <p className="label-md">Drawing Packages &amp; Sheets</p>
              </SectionReveal>
            </div>
            <div className="col-3 proof-cell">
              <SectionReveal delay={0.07}>
                <p className="display-md" style={{ fontSize: 'clamp(1.85rem, 2.8vw, 2.4rem)', marginBottom: '0.2rem' }}>
                  7
                </p>
                <p className="label-md">Core Design Scopes</p>
              </SectionReveal>
            </div>
            <div className="col-3 proof-cell">
              <SectionReveal delay={0.14}>
                <p className="display-md" style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)', marginBottom: '0.2rem' }}>
                  CAD &amp; 3D
                </p>
                <p className="label-md">Contractor-Ready Standards</p>
              </SectionReveal>
            </div>
            <div className="col-3 proof-cell">
              <SectionReveal delay={0.21}>
                <p className="body-secondary" style={{ fontSize: '0.88rem' }}>
                  Based in Khanna, Punjab. Available for architectural projects &amp; remote collaboration.
                </p>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 03 // Intro Statement ─── */}
      <section className="section surface-base" id="intro">
        <EditorialGridLines />
        <TategakiMark kanji="間" romaji="Ma" position="right" opacity={0.16} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid" style={{ alignItems: 'end', rowGap: 'var(--space-4)' }}>
            <div className="col-8">
              <span className="eyebrow-index">
                Overview <TategakiMark kanji="概要" position="inline" opacity={0.75} />
              </span>
              <RevealText as="h2" className="display-md">
                Design approached with clarity, precision, and purpose.
              </RevealText>
              <BrushDivider maxWidth="16rem" opacity={0.48} style={{ marginTop: 'var(--space-3)' }} />
            </div>
            <div className="col-4">
              <SectionReveal delay={0.16}>
                <p className="body-secondary">
                  The focus is on practical solutions, detailed execution, and spaces that feel both functional and refined. Every sheet is produced with clarity, accuracy, and contractor-ready precision.
                </p>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 04 // Services (3-Column Horizontal Architectural Grid) ─── */}
      <section className="section surface-low" id="services">
        <TategakiMark kanji="設計" romaji="Sekkei" position="right" opacity={0.15} />
        <div className="container">
          <div className="section-header-row">
            <SectionReveal>
              <span className="eyebrow-index">
                Capabilities <TategakiMark kanji="設計" position="inline" opacity={0.75} />
              </span>
              <h2 className="headline-lg">What I Deliver</h2>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <Link to="/capabilities" className="btn-text">
                Full Capability List <ArrowUpRight size={13} />
              </Link>
            </SectionReveal>
          </div>

          <div className="grid" style={{ rowGap: 'var(--space-6)' }}>
            {SERVICES.map((svc, idx) => (
              <div key={svc.index} className="col-4">
                <SectionReveal delay={idx * 0.1} style={{ height: '100%' }}>
                  <div className="pillar-block">
                    <span className="eyebrow-index" style={{ marginBottom: 0 }}>
                      {svc.index}
                    </span>
                    <h3 className="headline-sm" style={{ fontSize: '1.3rem' }}>
                      {svc.title}
                    </h3>
                    <p className="body-secondary" style={{ fontSize: '0.92rem' }}>
                      {svc.description}
                    </p>
                    <ul className="pillar-list">
                      {svc.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </SectionReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 05 // Featured Projects (3-Column Gallery Showcase) ─── */}
      <section className="section surface-base" id="featured-projects">
        <EditorialGridLines />
        <TategakiMark kanji="空間" romaji="Kukan" position="right" opacity={0.15} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-row">
            <SectionReveal>
              <span className="eyebrow-index">
                Curated Collections <TategakiMark kanji="作品" position="inline" opacity={0.75} />
              </span>
              <h2 className="headline-lg">Selected Work by Scope</h2>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <Link to="/work" className="btn-text">
                View All Collections <ArrowUpRight size={13} />
              </Link>
            </SectionReveal>
          </div>

          <div className="grid" style={{ rowGap: 'var(--space-6)' }}>
            {featured.map((project, idx) => (
              <div key={project.slug} className="col-4">
                <SectionReveal delay={idx * 0.1}>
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
                        gap: '0.75rem',
                        paddingBottom: '0.55rem',
                        marginBottom: '0.55rem',
                        borderBottom: '1px solid var(--line)',
                      }}
                    >
                      <span className="label-md" style={{ color: 'var(--tertiary)' }}>
                        {project.category}
                      </span>
                      <span className="label-md" style={{ whiteSpace: 'nowrap', opacity: 0.7 }}>
                        {project.sheets.length} Drawing{project.sheets.length !== 1 ? 's' : ''}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <h3 className="headline-sm" style={{ fontSize: '1.2rem' }}>
                        {project.title}
                      </h3>
                      <ArrowUpRight size={16} style={{ color: 'var(--tertiary)', flexShrink: 0 }} />
                    </div>
                  </Link>
                </SectionReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 06 // Why Work With Me ─── */}
      <section className="section surface-low" id="why-me">
        <TategakiMark kanji="匠" romaji="Takumi" position="right" opacity={0.16} />
        <div className="container">
          <div className="grid" style={{ rowGap: 'var(--space-6)' }}>
            {PILLARS.map((item, idx) => (
              <div key={item.index} className="col-4">
                <SectionReveal delay={idx * 0.1}>
                  <div className="pillar-block">
                    <span className="eyebrow-index" style={{ marginBottom: 0 }}>
                      {item.index}
                    </span>
                    <h3 className="headline-sm" style={{ fontSize: '1.3rem' }}>
                      {item.title}
                    </h3>
                    <p className="body-secondary" style={{ fontSize: '0.92rem' }}>
                      {item.description}
                    </p>
                  </div>
                </SectionReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 07 // CTA ─── */}
      <section className="section surface-base" id="cta" style={{ overflow: 'hidden' }}>
        <EditorialGridLines />
        <div
          className="enso-anchor"
          aria-hidden="true"
          style={{
            width: '340px',
            height: '340px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <img
            src="/ink/enso-accent.webp"
            alt=""
            className="enso-watermark enso-watermark--slow"
            style={{ opacity: 0.085 }}
          />
        </div>
        <div className="container text-center" style={{ position: 'relative', zIndex: 2 }}>
          <SectionReveal>
            <BrushDivider maxWidth="13rem" align="center" opacity={0.45} style={{ marginBottom: 'var(--space-3)' }} />
            <h2 className="display-md" style={{ marginBottom: 'var(--space-3)' }}>
              Have a project in mind?
            </h2>
            <p className="body-secondary" style={{ maxWidth: '32rem', margin: '0 auto var(--space-4)' }}>
              Let&apos;s discuss how we can bring your space to life with clear, detailed, and buildable architectural design.
            </p>
            <Magnetic strength={0.28}>
              <Link to="/contact" className="btn btn-primary">
                <span>Start a Conversation</span>
                <ArrowUpRight size={14} />
              </Link>
            </Magnetic>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
