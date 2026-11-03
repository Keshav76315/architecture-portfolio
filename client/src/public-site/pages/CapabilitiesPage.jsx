import { Link } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll.jsx';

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
      <section className="section" id="capabilities-hero">
        <div className="container">
          <div className="grid">
            <div className="col-8">
              <AnimateOnScroll delay={100}>
                <h1 className="display-lg" style={{ marginBottom: 'var(--space-3)' }}>
                  Drafting & Documentation Capabilities
                </h1>
              </AnimateOnScroll>
              <AnimateOnScroll delay={250}>
                <p className="body-secondary" style={{ maxWidth: '560px' }}>
                  A complete range of architectural production services — from
                  floor plans and working drawings to millwork details and 3D
                  visualization — delivered remotely with precision and reliability.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section surface-low" id="capabilities-list">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
            {CAPABILITIES.map((cap, idx) => (
              <AnimateOnScroll key={cap.id} delay={idx * 80}>
                <div className="grid" id={cap.id}>
                  <div className="col-5">
                    <p
                      className="label-md"
                      style={{
                        marginBottom: 'var(--space-1)',
                        color: 'var(--tertiary)',
                      }}
                    >
                      {cap.number}
                    </p>
                    <h2 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                      {cap.title}
                    </h2>
                    <p className="body-secondary">{cap.description}</p>
                  </div>
                  <div className="col-5" style={{ gridColumnStart: 8, display: 'flex', alignItems: 'flex-end' }}>
                    <ul
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--space-1)',
                      }}
                    >
                      {cap.deliverables.map((d) => (
                        <li key={d} className="label-md">
                          &rarr; {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Software */}
      <section className="section" id="software">
        <div className="container text-center">
          <AnimateOnScroll>
            <p className="label-md" style={{ marginBottom: 'var(--space-1)' }}>
              Software Proficiency
            </p>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 'var(--space-6)',
                flexWrap: 'wrap',
                marginTop: 'var(--space-4)',
              }}
            >
              {['AutoCAD', 'SketchUp', 'V-Ray', 'Adobe Photoshop', 'Microsoft Office'].map(
                (sw) => (
                  <span
                    key={sw}
                    className="headline-sm"
                    style={{
                      color: 'var(--on-surface-variant)',
                      fontWeight: 'var(--weight-light)',
                    }}
                  >
                    {sw}
                  </span>
                )
              )}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Workflow */}
      <section className="section surface-low" id="workflow">
        <div className="container">
          <p className="label-md text-center" style={{ marginBottom: 'var(--space-6)' }}>
            Remote Collaboration Workflow
          </p>
          <div className="grid">
            {WORKFLOW.map((step, idx) => (
              <div key={step.step} className="col-3">
                <AnimateOnScroll delay={idx * 100}>
                  <p
                    className="headline-lg"
                    style={{
                      color: 'var(--outline-variant)',
                      marginBottom: 'var(--space-1)',
                    }}
                  >
                    {step.step}
                  </p>
                  <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                    {step.title}
                  </h3>
                  <p className="body-secondary">{step.description}</p>
                </AnimateOnScroll>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* File Formats & Turnaround */}
      <section className="section" id="formats">
        <div className="container">
          <div className="grid">
            <div className="col-6">
              <AnimateOnScroll delay={100}>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                  File Formats
                </h3>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  All deliverables are provided in industry-standard formats:
                </p>
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-1)',
                  }}
                >
                  <li className="label-md">&bull; DWG (AutoCAD native)</li>
                  <li className="label-md">&bull; PDF (print-ready sheets)</li>
                  <li className="label-md">&bull; SKP (SketchUp models)</li>
                  <li className="label-md">&bull; JPEG / PNG (renders)</li>
                </ul>
              </AnimateOnScroll>
            </div>
            <div className="col-6">
              <AnimateOnScroll delay={250}>
                <h3 className="headline-sm" style={{ marginBottom: 'var(--space-2)' }}>
                  Turnaround & Communication
                </h3>
                <p className="body-secondary" style={{ marginBottom: 'var(--space-3)' }}>
                  Clear communication and structured delivery timelines:
                </p>
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-1)',
                  }}
                >
                  <li className="label-md">&bull; Progress updates via WhatsApp / Email</li>
                  <li className="label-md">&bull; PDF snapshots for mid-draft review</li>
                  <li className="label-md">&bull; 1-2 revision cycles included</li>
                  <li className="label-md">&bull; Organized file naming conventions</li>
                </ul>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section surface-low" id="capabilities-cta">
        <div className="container text-center">
          <AnimateOnScroll>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-3)' }}>
              Need drafting support?
            </h2>
            <p
              className="body-secondary"
              style={{
                marginBottom: 'var(--space-4)',
                maxWidth: '480px',
                margin: '0 auto var(--space-4)',
              }}
            >
              Whether it's a single sheet or a complete working drawing package,
              let's discuss how I can support your studio's production needs.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Get in Touch
            </Link>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
