import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import EditorialGridLines from '../components/EditorialGridLines.jsx';
import Magnetic from '../components/Magnetic.jsx';
import BrushDivider from '../components/BrushDivider.jsx';
import TategakiMark from '../components/TategakiMark.jsx';
import KumikoPattern from '../components/KumikoPattern.jsx';
import { RevealText, SectionReveal } from '../components/RevealText.jsx';

const CAPABILITIES = [
  {
    id: 'cad-drafting',
    number: '01',
    title: 'AutoCAD 2D Drafting & Working Drawings',
    description:
      'Production-grade floor plans, sections, elevations, site plans, and working drawings drafted in AutoCAD with proper layer management, dimensioning standards, and title-block formatting. All drawings are delivered in DWG/PDF format at standard architectural scales.',
    deliverables: [
      'Floor Plan Layouts',
      'Foundation & Column Drawings',
      'Sectional Elevations',
      'Site Plans & Setbacks',
    ],
  },
  {
    id: 'millwork',
    number: '02',
    title: 'Interior & Millwork Shop Drawings',
    description:
      'Detailed joinery shop drawings for kitchens, wardrobes, vanities, TV units, and custom furniture. Each drawing includes material specifications, edge banding details, hardware schedules, and section cuts at 1:5 or 1:10 scale for the carpenter.',
    deliverables: [
      'Kitchen Elevation Packages',
      'Wardrobe Internal Layouts',
      'Vanity & Counter Details',
      'Custom Furniture Drawings',
    ],
  },
  {
    id: 'ceiling-mep',
    number: '03',
    title: 'False Ceiling & Services MEP Coordination',
    description:
      'Ceiling grid plans with cove light profiles, bulkhead dimensions, and AC duct boxing locations. Electrical coordination drawings including switch-board locations, point layouts, circuit groupings, and plumbing rough-in coordination.',
    deliverables: [
      'False Ceiling Grid Plans',
      'Electrical Point Layouts',
      'Plumbing Coordination',
      'Light Fixture Scheduling',
    ],
  },
  {
    id: 'presentation',
    number: '04',
    title: '2D / 2.5D Presentation Plans',
    description:
      'Color-coded rendered floor plans and 2.5D axonometric spatial layouts for client presentations. Furniture placement, material zones, circulation paths, and functional zoning are clearly communicated through annotated, publication-quality drawings.',
    deliverables: [
      'Rendered Floor Plans',
      'Axonometric Spatial Views',
      'Material Zone Mapping',
      'Furniture Layout Plans',
    ],
  },
  {
    id: '3d-modeling',
    number: '05',
    title: '3D SketchUp Modeling',
    description:
      'Accurate 3D models built in SketchUp for design visualization and client approvals. Models include interior walkthroughs, exterior massing studies, and rendered perspectives using V-Ray or compatible rendering engines.',
    deliverables: [
      'Interior 3D Models',
      'Exterior Massing Studies',
      'Rendered Perspectives',
      'Walkthrough Scenes',
    ],
  },
  {
    id: 'pdf-to-cad',
    number: '06',
    title: 'PDF to CAD & As-Built Revisions',
    description:
      'Conversion of scanned drawings, PDF markups, and as-built sketches into clean, layered AutoCAD files. Revision management with clouded areas, delta revisions, and updated title-block information.',
    deliverables: [
      'PDF to DWG Conversion',
      'As-Built Documentation',
      'Revision Cloud Markup',
      'Existing Condition Surveys',
    ],
  },
];

const SOFTWARE = ['AutoCAD', 'SketchUp', 'V-Ray', 'Adobe Photoshop', 'Microsoft Office'];

const WORKFLOW = [
  {
    step: '01',
    title: 'Brief & Reference',
    description:
      'You share your design intent, reference drawings, sketches, or markups. I review the scope and confirm deliverables, scales, and file format requirements.',
  },
  {
    step: '02',
    title: 'Draft & Coordinate',
    description:
      'Drawings are produced in AutoCAD with proper layering, dimensioning, and annotation standards. Progress is shared via PDF snapshots for your review.',
  },
  {
    step: '03',
    title: 'Review & Revise',
    description:
      'You provide markup comments. I incorporate revisions with tracked changes and clouded areas. Typically 1-2 revision cycles.',
  },
  {
    step: '04',
    title: 'Deliver',
    description:
      'Final deliverables in DWG + PDF format, organized by drawing type with consistent file naming. Ready for printing, tendering, or site use.',
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="section section--no-border surface-base"
        id="capabilities-hero"
        style={{ paddingTop: 'clamp(3rem, 6vw, 5.5rem)', paddingBottom: 'var(--space-6)' }}
      >
        <EditorialGridLines />
        <TategakiMark kanji="詳細" romaji="Shosai" position="right" opacity={0.18} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="grid">
            <div className="col-9">
              <span className="eyebrow-index">
                Capabilities <TategakiMark kanji="設計" position="inline" opacity={0.75} />
              </span>
              <RevealText as="h1" className="display-lg" style={{ marginBottom: 'var(--space-3)' }}>
                Drafting &amp; Documentation Capabilities
              </RevealText>
              <BrushDivider maxWidth="14rem" opacity={0.42} style={{ marginBottom: 'var(--space-3)' }} />
              <SectionReveal delay={0.14}>
                <p className="body-secondary" style={{ maxWidth: '38rem', fontSize: '1.02rem' }}>
                  A complete range of architectural production services — from
                  floor plans and working drawings to millwork details and 3D
                  visualization — delivered remotely with precision and reliability.
                </p>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities List (Original 2-Column Editorial Grid) */}
      <section className="section surface-low" id="capabilities-list">
        <div className="container">
          {CAPABILITIES.map((cap, idx) => (
            <SectionReveal key={cap.id} delay={idx * 0.04}>
              <div className="grid cap-row" id={cap.id} style={{ alignItems: 'start', rowGap: 'var(--space-3)' }}>
                <div className="col-7">
                  <span className="eyebrow-index" style={{ marginBottom: '0.4rem' }}>
                    {cap.number}
                  </span>
                  <h2 className="headline-sm" style={{ fontSize: '1.45rem', marginBottom: '0.75rem' }}>
                    {cap.title}
                  </h2>
                  <p className="body-secondary">{cap.description}</p>
                </div>
                <div className="col-5" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingTop: '1.65rem' }}>
                  <ul className="pillar-list" style={{ borderTop: 'none', paddingTop: 0, marginTop: 0 }}>
                    {cap.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Software Proficiency Marquee */}
      <KumikoPattern height={16} opacity={0.18} />
      <section id="software" className="marquee-track-wrap" style={{ borderTop: 'none' }}>
        <div className="marquee-track">
          {[...SOFTWARE, ...SOFTWARE, ...SOFTWARE].map((sw, idx) => (
            <span
              key={`${sw}-${idx}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3.5rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.2rem, 2vw, 1.65rem)',
                fontWeight: 600,
                letterSpacing: '-0.015em',
                color: 'var(--on-surface)',
                whiteSpace: 'nowrap',
              }}
            >
              <span>{sw}</span>
              <span style={{ color: 'var(--tertiary)', fontSize: '0.85rem' }}>•</span>
            </span>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="section surface-base" id="workflow">
        <EditorialGridLines />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-row">
            <SectionReveal>
              <span className="eyebrow-index">Process</span>
              <h2 className="headline-lg">Remote Collaboration Workflow</h2>
            </SectionReveal>
          </div>
          <div className="grid" style={{ rowGap: 'var(--space-5)' }}>
            {WORKFLOW.map((step, idx) => (
              <div key={step.step} className="col-3">
                <SectionReveal delay={idx * 0.08}>
                  <div className="pillar-block">
                    <span className="eyebrow-index" style={{ marginBottom: 0 }}>
                      {step.step}
                    </span>
                    <h3 className="headline-sm" style={{ fontSize: '1.25rem' }}>
                      {step.title}
                    </h3>
                    <p className="body-secondary" style={{ fontSize: '0.9rem' }}>
                      {step.description}
                    </p>
                  </div>
                </SectionReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* File Formats & Turnaround */}
      <section className="section surface-low" id="formats">
        <div className="container">
          <div className="grid" style={{ rowGap: 'var(--space-4)' }}>
            <div className="col-6">
              <SectionReveal>
                <div className="spec-panel" style={{ backgroundColor: 'var(--surface-container-lowest)' }}>
                  <span className="eyebrow-index" style={{ marginBottom: 0 }}>File Formats</span>
                  <h3 className="headline-sm">Industry-Standard Deliverables</h3>
                  <p className="body-secondary">All deliverables are provided in industry-standard formats:</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {['DWG (AutoCAD native)', 'PDF (print-ready sheets)', 'SKP (SketchUp models)', 'JPEG / PNG (renders)'].map((f) => (
                      <span key={f} className="spec-chip">{f}</span>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            </div>
            <div className="col-6">
              <SectionReveal delay={0.1}>
                <div className="spec-panel" style={{ backgroundColor: 'var(--surface-container-lowest)' }}>
                  <span className="eyebrow-index" style={{ marginBottom: 0 }}>Turnaround &amp; Communication</span>
                  <h3 className="headline-sm">Structured Delivery</h3>
                  <p className="body-secondary">Clear communication and structured delivery timelines:</p>
                  <ul className="pillar-list" style={{ borderTop: 'none', paddingTop: 0, marginTop: 0 }}>
                    <li>Progress updates via WhatsApp / Email</li>
                    <li>PDF snapshots for mid-draft review</li>
                    <li>1-2 revision cycles included</li>
                    <li>Organized file naming conventions</li>
                  </ul>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-base" id="capabilities-cta">
        <div className="container text-center">
          <SectionReveal>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-3)' }}>
              Need drafting support?
            </h2>
            <p className="body-secondary" style={{ maxWidth: '30rem', margin: '0 auto var(--space-4)' }}>
              Whether it&apos;s a single sheet or a complete working drawing package,
              let&apos;s discuss how I can support your studio&apos;s production needs.
            </p>
            <Magnetic strength={0.28}>
              <Link to="/contact" className="btn btn-primary">
                <span>Get in Touch</span>
                <ArrowUpRight size={14} />
              </Link>
            </Magnetic>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
