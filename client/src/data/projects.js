/**
 * Keshav Ghai — Architectural Portfolio Collections
 * ==================================================
 * Structured architectural catalog organized by spaces and deliverables:
 * - Floor Plans & Spatial Planning
 * - Bedrooms & Master Suites
 * - Modular Kitchens & Dining
 * - Living Spaces & Feature Joinery
 * - False Ceilings & MEP Services
 * - Facades & 3D Visualization
 * - Commercial & Hospitality Spaces
 */

function sheet(slug, name, title) {
  return {
    title: title || name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    url: `/projects/${slug}/drawings/${name}.webp`,
    thumb: `/projects/${slug}/drawings/${name}_thumb.webp`,
  };
}

const PROJECTS = [
  {
    slug: 'floor-plans',
    title: 'Floor Plans & Spatial Planning',
    category: 'Spatial Planning',
    location: 'Ludhiana & North India',
    year: '2024',
    role: 'Architectural Planning & CAD Drafting',
    shortDescription:
      'Multi-level architectural floor plans, zoning diagrams, and 2.5D axonometric spatial planning layouts across luxury residences and estates.',
    fullDescription:
      'A comprehensive curation of architectural planning across estate and villa scales. The scope encompasses multi-level floor plan programming, circulation zoning, structural column placement, setback compliance, and publication-quality 2.5D axonometric spatial visualizations. Each plan is developed with strict dimensioning conventions, wall thickness callouts, and functional furniture layouts tailored to everyday living.',
    software: ['AutoCAD', 'Photoshop', 'SketchUp'],
    deliverables: [
      '2.5D Axonometric Rendered Layouts',
      '2D Rendered Floor Plans',
      'Architectural Working Plans',
      'Terrace & Circulation Plans',
      'Zoning & Room Programming',
    ],
    coverUrl: '/projects/floor-plans/cover.webp',
    sheets: [
      sheet('floor-plans', 'gobindgarh-first-floor-25d-spatial-layout', 'First Floor 2.5D Spatial Layout'),
      sheet('floor-plans', 'gobindgarh-second-floor-25d-spatial-layout', 'Second Floor 2.5D Spatial Layout'),
      sheet('floor-plans', 'zirakpur-ground-floor-rendered-plan', 'Rendered Ground Floor Plan'),
      sheet('floor-plans', 'zirakpur-first-floor-rendered-plan', 'Rendered First Floor Plan'),
      sheet('floor-plans', 'chanan-ground-floor-architectural-plan', 'Ground Floor Architectural Plan'),
      sheet('floor-plans', 'chanan-first-floor-architectural-plan', 'First Floor Architectural Plan'),
      sheet('floor-plans', 'chanan-terrace-floor-proposal-plan', 'Terrace Floor Proposal Plan'),
    ],
  },
  {
    slug: 'bedrooms',
    title: 'Bedrooms & Master Suites',
    category: 'Interior Architecture',
    location: 'Punjab',
    year: '2024',
    role: 'Interior Architecture & Joinery Detailing',
    shortDescription:
      'High-end bedroom interior packages combining photorealistic 3D visualizations, built site execution, and millwork shop drawings.',
    fullDescription:
      'Detailed interior architecture packages for master suites, kids bedrooms, and private quarters. The documentation spans 3D perspective visualization, custom bed backwall elevations with fluted panels, dresser consoles, and contractor-ready wardrobe internal layouts with carcass and hardware specifications. Completed site photographs validate the faithful execution from drawing to built reality.',
    software: ['AutoCAD', 'SketchUp', 'V-Ray', 'Photoshop'],
    deliverables: [
      '3D Perspective Visualizations',
      'Site Execution Documentation',
      'Wardrobe Internal Carcass Details',
      'Dressing Table & Mirror Millwork',
      'False Ceiling & Cove Lighting',
    ],
    coverUrl: '/projects/bedrooms/cover.webp',
    sheets: [
      sheet('bedrooms', 'master-bedroom-3d-render-option1', 'Master Bedroom 3D Perspective (Option A)'),
      sheet('bedrooms', 'master-bedroom-3d-render-option2', 'Master Bedroom 3D Perspective (Option B)'),
      sheet('bedrooms', 'master-bedroom-completed-site-photo', 'Completed Master Bedroom (Site Photo)'),
      sheet('bedrooms', 'bedroom-study-console-site-photo', 'Built Study Console & TV Unit (Site Photo)'),
      sheet('bedrooms', 'custom-dressing-table-detailing', 'Custom Dressing Table Joinery Details'),
      sheet('bedrooms', 'master-wardrobe-carcass-and-internals', 'Master Wardrobe Internal Carcass Details'),
      sheet('bedrooms', 'kids-wardrobe-sectional-internals', 'Kids Bedroom Wardrobe Sectional Details'),
      sheet('bedrooms', 'master-bedroom-ceiling-and-cove-lighting', 'Master Bedroom Ceiling & Cove Lighting'),
    ],
  },
  {
    slug: 'kitchens',
    title: 'Modular Kitchens & Dining',
    category: 'Joinery & Detailing',
    location: 'Jaipur & Punjab',
    year: '2024',
    role: 'Modular Joinery & MEP Coordination',
    shortDescription:
      'Complete modular kitchen joinery packages drawn at 1:20 scale with carcass construction, shutter profiles, and appliance coordination.',
    fullDescription:
      'Detailed joinery shop drawings and elevation packages for high-functioning modular kitchens. Each wall elevation is documented at 1:20 scale with carcass dimensions, drawer slide specifications, shutter profiles, and countertop thicknesses. Work includes electrical rough-in point coordination for built-in ovens, extraction hoods, and induction cooktops, plus utility and scullery area layout planning.',
    software: ['AutoCAD'],
    deliverables: [
      'Kitchen Detailed Layouts & Island Plans',
      'Wall Elevations (Walls A–D)',
      'Appliance Carcass Detailing',
      'Countertop & Backsplash Detailing',
      'Utility & Scullery Layouts',
    ],
    coverUrl: '/projects/kitchens/cover.webp',
    sheets: [
      sheet('kitchens', 'kitchen-detailed-plan-and-island-layout', 'Kitchen Detailed Plan & Island Layout'),
      sheet('kitchens', 'kitchen-elevation-wall-a-hob-and-chimney', 'Kitchen Wall A — Hob & Chimney Elevation'),
      sheet('kitchens', 'kitchen-elevation-wall-b-sink-and-prep', 'Kitchen Wall B — Sink & Prep Counter'),
      sheet('kitchens', 'kitchen-elevation-wall-c-tall-appliance-units', 'Kitchen Wall C — Tall Appliance Units'),
      sheet('kitchens', 'kitchen-elevation-wall-d-storage-and-countertop', 'Kitchen Wall D — Storage & Countertops'),
      sheet('kitchens', 'utility-and-scullery-area-layout', 'Utility & Scullery Area Layout'),
    ],
  },
  {
    slug: 'living-spaces',
    title: 'Living Spaces & Feature Detailing',
    category: 'Interior Architecture',
    location: 'Ludhiana, Punjab',
    year: '2024',
    role: 'Bespoke Millwork & Interior Detailing',
    shortDescription:
      'Grand entrance doors, floating TV units, handcrafted mandir prayer shrines, and stone vanity details.',
    fullDescription:
      'Architectural millwork and joinery detailing for key focal spaces. Projects include a grand double-height entrance door with heavy-duty pivot hardware schedules, floating living room TV consoles with concealed wiring ducts, handcrafted mandir (prayer shrine) cabinetry with integrated back-lit panels, and solid stone bathroom vanities with plumbing coordination.',
    software: ['AutoCAD', 'SketchUp', 'Photoshop'],
    deliverables: [
      'Grand Entrance Door Shop Drawings',
      'Lobby TV Unit Joinery Details',
      'Handcrafted Mandir Millwork',
      'Bathroom Vanity Details',
      'Home Theater Molding & Wall Details',
    ],
    coverUrl: '/projects/living-spaces/cover.webp',
    sheets: [
      sheet('living-spaces', 'grand-entrance-door-joinery-and-elevation', 'Grand Entrance Door Detailing & Section'),
      sheet('living-spaces', 'floating-lobby-tv-unit-shop-drawing', 'Floating Lobby TV Unit Shop Drawing'),
      sheet('living-spaces', 'handcrafted-mandir-prayer-unit-joinery', 'Handcrafted Mandir Joinery Details'),
      sheet('living-spaces', 'completed-mandir-site-photo', 'Handcrafted Mandir (Completed Site Photo)'),
      sheet('living-spaces', 'stone-and-wood-vanity-shop-drawing', 'Stone & Wood Vanity Shop Drawing'),
      sheet('living-spaces', 'completed-vanity-site-photo', 'Luxury Bathroom Vanity (Completed Site Photo)'),
      sheet('living-spaces', 'home-theater-acoustics-and-millwork', 'Home Theater Detailing & Carved Moldings'),
    ],
  },
  {
    slug: 'false-ceilings',
    title: 'False Ceilings & MEP Services',
    category: 'Working Drawings',
    location: 'Punjab',
    year: '2024',
    role: 'Ceiling Grid Design & Electrical Coordination',
    shortDescription:
      'Coordinated false ceiling grid plans, cove lighting profiles, bulkhead details, and electrical point distribution.',
    fullDescription:
      'Contractor-ready working packages coordinating architectural false ceilings with electrical, plumbing, and HVAC services. Drawings detail ceiling drops, cove light pockets, gypsum board framing levels, and AC duct boxing. Full electrical coordination plans correlate switchboard locations, conduit pathways, and light fixture scheduling.',
    software: ['AutoCAD'],
    deliverables: [
      'Reflected Ceiling Plans (GF & FF)',
      'Cove Lighting Profiles & Bulkhead Sections',
      'Electrical Point Layouts',
      'Plumbing Rough-In Coordination',
      'Staircase Working Drawings',
    ],
    coverUrl: '/projects/false-ceilings/cover.webp',
    sheets: [
      sheet('false-ceilings', 'ground-floor-reflected-ceiling-grid-plan', 'Ground Floor Reflected Ceiling Plan'),
      sheet('false-ceilings', 'first-floor-reflected-ceiling-grid-plan', 'First Floor Reflected Ceiling Plan'),
      sheet('false-ceilings', 'ground-floor-electrical-point-layout', 'Ground Floor Electrical Point Layout'),
      sheet('false-ceilings', 'ground-floor-plumbing-coordination-plan', 'Ground Floor Plumbing Coordination'),
      sheet('false-ceilings', 'living-area-cove-lighting-ceiling-detail', 'Living Area Ceiling & Cove Light Details'),
      sheet('false-ceilings', 'staircase-working-and-handrail-details', 'Staircase Working & Handrail Detailing'),
    ],
  },
  {
    slug: 'facades-3d',
    title: 'Facades & 3D Visualization',
    category: '3D & Facade Architecture',
    location: 'Punjab',
    year: '2024',
    role: '3D Massing & Exterior Working Drawings',
    shortDescription:
      'Photorealistic 3D front elevation renders, massing studies, and facade contractor working details.',
    fullDescription:
      'Facade design and 3D visualization packages for residential proposals. The documentation bridges exterior concept design to contractor execution, featuring high-fidelity 3D elevation renders for client approvals paired with working drawings specifying parapet heights, louvers, exterior cladding materials, and window mullion profiles.',
    software: ['AutoCAD', 'SketchUp', 'V-Ray', 'Photoshop'],
    deliverables: [
      '3D Exterior Facade Renders',
      'Front Elevation Working Drawings',
      'Cladding & Material Specifications',
      'Terrace Parapet & Setback Details',
    ],
    coverUrl: '/projects/facades-3d/cover.webp',
    sheets: [
      sheet('facades-3d', 'zirakpur-luxury-residence-3d-facade-render', 'Luxury Residence 3D Facade Render'),
      sheet('facades-3d', 'zirakpur-facade-working-drawing', 'Facade Working Drawing & Cladding Notes'),
      sheet('facades-3d', 'chanan-residence-elevation-working-details', 'Front Elevation Working Details'),
    ],
  },
  {
    slug: 'commercial-spaces',
    title: 'Commercial & Hospitality Spaces',
    category: 'Commercial Architecture',
    location: 'Punjab',
    year: '2024',
    role: 'Commercial RFC Documentation',
    shortDescription:
      'Large-format commercial banquet hall Ready For Construction (RFC) documentation with structural grid and MEP coordination.',
    fullDescription:
      'Large-format commercial documentation for a hospitality banquet hall. Scope covers Ready For Construction (RFC) layout plans with structural column grids, partition wall schedules, fire sprinkler layouts, HVAC ducting coordination, and electrical distribution panels designed for high-occupancy commercial use.',
    software: ['AutoCAD'],
    deliverables: [
      'Banquet Hall RFC Layout Plans',
      'Structural Grid Working Drawings',
      'Commercial Electrical & HVAC Distribution',
      'Emergency Exit & Flow Coordination',
    ],
    coverUrl: '/projects/commercial-spaces/cover.webp',
    sheets: [
      sheet('commercial-spaces', 'commercial-banquet-hall-rfc-layout-plan', 'Banquet Hall RFC Layout Plan'),
      sheet('commercial-spaces', 'banquet-hall-rfc-working-drawing', 'Banquet Hall RFC Working Drawing'),
      sheet('commercial-spaces', 'banquet-hall-electrical-and-hvac-services', 'Electrical & HVAC Coordination Plan'),
    ],
  },
];

/**
 * All available filter categories for the Work / Projects page.
 */
export const CATEGORIES = [
  'All',
  'Spatial Planning',
  'Interior Architecture',
  'Joinery & Detailing',
  'Working Drawings',
  '3D & Facade Architecture',
  'Commercial Architecture',
];

/**
 * Get all projects, optionally filtered by category.
 */
export function getProjects(category = 'All') {
  if (category === 'All') return PROJECTS;
  return PROJECTS.filter((p) => p.category === category);
}

/**
 * Get a single project by slug.
 */
export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}

/**
 * Get featured projects for the homepage.
 */
export function getFeaturedProjects(count = 3) {
  return PROJECTS.slice(0, count);
}

export default PROJECTS;
