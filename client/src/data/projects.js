/**
 * Portfolio Project Data Store
 * ============================
 * Client-side structured catalog of all curated architectural projects.
 * This is the primary data source for the public portfolio.
 *
 * All work was produced during Keshav's internship at Studio Eclecea.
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
    slug: 'zirakpur-luxury-residence',
    title: 'Zirakpur Luxury Residence',
    category: 'Residential Architecture',
    location: 'Zirakpur, Punjab',
    year: '2024',
    role: 'CAD Drafting & 3D Visualization',
    shortDescription:
      'Comprehensive residential documentation package including multi-level floor plans, structural foundation layouts, column working drawings, and 3D front elevation visualization.',
    fullDescription:
      'A luxury residential project in Zirakpur requiring complete architectural documentation from foundation to finish. The scope included ground, first, and second floor plan layouts with detailed room programming, structural foundation and column working drawings coordinated with the site engineer, and a fully rendered 3D front elevation for client presentation. All drawings were produced in AutoCAD with title-block standards maintained throughout the package.',
    software: ['AutoCAD', 'SketchUp', 'Photoshop'],
    deliverables: [
      'Floor Plans (GF, FF, SF)',
      'Foundation Layout',
      'Column Working Drawings',
      '3D Front Elevation',
      '2D Rendered Plans',
    ],
    coverUrl: '/projects/zirakpur-luxury-residence/cover.webp',
    sheets: [
      sheet('zirakpur-luxury-residence', 'proposed-ground-floor-layout', 'Proposed Ground Floor Layout'),
      sheet('zirakpur-luxury-residence', '0806-ground-floor-plan', 'Ground Floor Plan'),
      sheet('zirakpur-luxury-residence', 'ground-floor-final', 'Ground Floor Final'),
      sheet('zirakpur-luxury-residence', 'ground-floor-o2', 'Ground Floor Option 2'),
      sheet('zirakpur-luxury-residence', 'ground-floor-o3', 'Ground Floor Option 3'),
      sheet('zirakpur-luxury-residence', 'first-floor-final', 'First Floor Final'),
      sheet('zirakpur-luxury-residence', 'first-floor-o2', 'First Floor Option 2'),
      sheet('zirakpur-luxury-residence', 'first-floor-o3', 'First Floor Option 3'),
      sheet('zirakpur-luxury-residence', 'first-floor-o4', 'First Floor Option 4'),
      sheet('zirakpur-luxury-residence', 'second-floor-final', 'Second Floor Final'),
      sheet('zirakpur-luxury-residence', 'second-floor-o2', 'Second Floor Option 2'),
      sheet('zirakpur-luxury-residence', 'revised-first-floor-op-1', 'Revised First Floor Option 1'),
      sheet('zirakpur-luxury-residence', 'revised-first-floor-op-2', 'Revised First Floor Option 2'),
      sheet('zirakpur-luxury-residence', 'revised-second-floor-op-1', 'Revised Second Floor Option 1'),
      sheet('zirakpur-luxury-residence', 'revised-second-floor-op-2', 'Revised Second Floor Option 2'),
      sheet('zirakpur-luxury-residence', 'gf-column-markings', 'GF Column Markings'),
      sheet('zirakpur-luxury-residence', 'gf-working', 'GF Working Drawing'),
    ],
  },
  {
    slug: 'gobindgarh-estate',
    title: 'Gobindgarh Estate',
    category: 'Residential & Spatial',
    location: 'Gobindgarh, Punjab',
    year: '2024',
    role: 'Spatial Layout & Presentation Drawings',
    shortDescription:
      'Multi-level spatial planning with 2D and 2.5D axonometric rendered layouts for a luxury residential estate, showcasing interior program visualization.',
    fullDescription:
      'An estate-scale residential project in Gobindgarh involving detailed multi-level spatial planning. The work encompassed creating both standard 2D CAD floor layouts and 2.5D axonometric rendered spatial plans that communicated the interior program to the client with clarity. Each level was color-coded and annotated to show furniture placement, circulation paths, and functional zoning.',
    software: ['AutoCAD', 'Photoshop'],
    deliverables: [
      'Ground Floor Layout',
      'Spatial Layouts',
      'Interior Program Documentation',
    ],
    coverUrl: '/projects/gobindgarh-estate/cover.webp',
    sheets: [
      sheet('gobindgarh-estate', 'ground-floor-layout', 'Ground Floor Layout'),
    ],
  },
  {
    slug: 'sonu-lehenga-house',
    title: 'Sonu Lehenga House',
    category: 'Interior & Joinery',
    location: 'Ludhiana, Punjab',
    year: '2024',
    role: 'Joinery Detailing & 3D Visualization',
    shortDescription:
      'Interior millwork and joinery detailing package including grand entrance door design, lobby TV unit, stone and wood vanity details, and mandir joinery.',
    fullDescription:
      'A high-end residential interior project focused on custom millwork and joinery detailing. The documentation scope covered a grand entrance door section and elevation with hardware specifications, a lobby TV unit with concealed wiring details, stone-and-wood vanity designs for the master bathroom, and a detailed mandir (prayer unit) joinery drawing with material call-outs. All shop drawings included material specifications, edge banding details, and hardware schedules for the carpenter.',
    software: ['AutoCAD', 'SketchUp', 'V-Ray', 'Photoshop'],
    deliverables: [
      'Entrance Door Detailing',
      'TV Unit Shop Drawing',
      'Vanity Details',
      'Mandir Joinery',
    ],
    coverUrl: '/projects/sonu-lehenga-house/cover.webp',
    sheets: [
      sheet('sonu-lehenga-house', 'main-door-detailing', 'Main Door Detailing'),
      sheet('sonu-lehenga-house', 'lobby-tv-unit', 'Lobby TV Unit'),
      sheet('sonu-lehenga-house', 'lobby-mandir', 'Lobby Mandir'),
      sheet('sonu-lehenga-house', 'bathroom-vanities', 'Bathroom Vanities'),
      sheet('sonu-lehenga-house', 'inside-toilet-vanity', 'Inside Toilet Vanity'),
      sheet('sonu-lehenga-house', 'outside-toilet-vanity', 'Outside Toilet Vanity'),
      sheet('sonu-lehenga-house', 'aryan-dressing-table', 'Aryan Dressing Table'),
    ],
  },
  {
    slug: '200-gaj-villa',
    title: '200 Gaj Villa Working Package',
    category: 'Working Drawings',
    location: 'Punjab',
    year: '2024',
    role: 'Working Drawings & MEP Coordination',
    shortDescription:
      'Full working drawing package for a 200 gaj villa including master ceiling grid plans, wardrobe sectional elevations, and MEP electrical and plumbing layouts.',
    fullDescription:
      'A comprehensive working drawing package for a compact 200 gaj (approximately 1800 sq. ft.) villa. The scope included master ceiling grid plans with light fixture coordination, detailed wardrobe internal sectional elevations with drawer and shelf dimensions, electrical layout plans with switch-board and point locations, and plumbing coordination drawings. Each sheet was cross-referenced and dimensioned to contractor-ready standards.',
    software: ['AutoCAD'],
    deliverables: [
      'False Ceiling Grid Plans',
      'Wardrobe Sectional Elevations',
      'Electrical Layout Plans',
      'Plumbing Coordination',
      'Working Drawings',
    ],
    coverUrl: '/projects/200-gaj-villa/cover.webp',
    sheets: [
      sheet('200-gaj-villa', 'ground-floor-ceiling-plan', 'Ground Floor Ceiling Plan'),
      sheet('200-gaj-villa', 'first-floor-ceiling-plan', 'First Floor Ceiling Plan'),
      sheet('200-gaj-villa', 'ground-floor-electrical', 'Ground Floor Electrical'),
      sheet('200-gaj-villa', 'ground-floor-plumbing', 'Ground Floor Plumbing'),
      sheet('200-gaj-villa', 'first-floor-working', 'First Floor Working'),
      sheet('200-gaj-villa', 'first-floor-wall-electrical', 'First Floor Wall Electrical'),
      sheet('200-gaj-villa', 'gf-master-bedroom-ceiling', 'GF Master Bedroom Ceiling'),
      sheet('200-gaj-villa', 'gf-master-bedroom-wardrobe-detailing', 'GF Master Bedroom Wardrobe'),
      sheet('200-gaj-villa', 'gf-master-dressing+toilet-ceiling', 'GF Master Dressing & Toilet Ceiling'),
      sheet('200-gaj-villa', 'gf-parents-bedroom-ceiling', 'GF Parents Bedroom Ceiling'),
      sheet('200-gaj-villa', 'gf-parents-bedroom-wardrobe-detailing', 'GF Parents Bedroom Wardrobe'),
      sheet('200-gaj-villa', 'gf-parents-toilet-ceiling', 'GF Parents Toilet Ceiling'),
      sheet('200-gaj-villa', 'gf-living-area-ceiling', 'GF Living Area Ceiling'),
      sheet('200-gaj-villa', 'gf-kitchen-ceiling', 'GF Kitchen Ceiling'),
      sheet('200-gaj-villa', 'ff-lobby+staircase-ceiling', 'FF Lobby & Staircase Ceiling'),
      sheet('200-gaj-villa', 'ff-front-kids-bedroom-ceiling', 'FF Front Kids Bedroom Ceiling'),
      sheet('200-gaj-villa', 'ff-front-kids-bedroom-wardrobe-detailing', 'FF Front Kids Bedroom Wardrobe'),
      sheet('200-gaj-villa', 'ff-back-kids-bedroom-ceiling', 'FF Back Kids Bedroom Ceiling'),
      sheet('200-gaj-villa', 'ff-back-kids-bedroom-wardrobe-detailing', 'FF Back Kids Bedroom Wardrobe'),
      sheet('200-gaj-villa', 'ff-kids-back-bedroom-ceiling', 'FF Kids Back Bedroom Ceiling'),
      sheet('200-gaj-villa', 'ff-kids-bedroom1-ceiling', 'FF Kids Bedroom 1 Ceiling'),
      sheet('200-gaj-villa', 'ff-kids-bedroom1-dressing+toilet-ceiling', 'FF Kids Bedroom 1 Dressing & Toilet'),
      sheet('200-gaj-villa', 'ff-kids-bedroom2-ceiling', 'FF Kids Bedroom 2 Ceiling'),
    ],
  },
  {
    slug: 'anurag-kitchen',
    title: 'Anurag Kitchen Architecture',
    category: 'Interior & Joinery',
    location: 'Jaipur, Rajasthan',
    year: '2024',
    role: 'Kitchen Joinery & Elevation Detailing',
    shortDescription:
      'Complete modular kitchen joinery elevation packages with appliance zoning, countertop details, wardrobe internals, and home theater detailing.',
    fullDescription:
      'A comprehensive interior documentation project covering modular kitchen elevations, wardrobe internal layouts, and home theater detailing. Each kitchen elevation was drawn at 1:20 scale with section cuts showing carcass construction, shutter profiles, hardware specifications, and appliance cutout dimensions. The package included countertop material specifications, backsplash heights, plumbing rough-in locations, and electrical point coordination for built-in appliances. Additionally, detailed wardrobe internal layouts and a home theater millwork package were documented.',
    software: ['AutoCAD'],
    deliverables: [
      'Kitchen Wall Elevations',
      'Kitchen Detailed Layouts',
      'Wardrobe Internal Details',
      'Home Theater Detailing',
      'Utility Area Layout',
    ],
    coverUrl: '/projects/anurag-kitchen/cover.webp',
    sheets: [
      sheet('anurag-kitchen', 'gf-kitchen-detailed-layout', 'GF Kitchen Detailed Layout'),
      sheet('anurag-kitchen', 'gf-kitchen-walla', 'GF Kitchen Wall A'),
      sheet('anurag-kitchen', 'gf-kitchen-wallb', 'GF Kitchen Wall B'),
      sheet('anurag-kitchen', 'gf-kitchen-wallc', 'GF Kitchen Wall C'),
      sheet('anurag-kitchen', 'gf-kitchen-walld', 'GF Kitchen Wall D'),
      sheet('anurag-kitchen', 'kitchen-detailed-layout', 'Kitchen Detailed Layout'),
      sheet('anurag-kitchen', 'kitchen-walla', 'Kitchen Wall A'),
      sheet('anurag-kitchen', 'kitchen-wallb', 'Kitchen Wall B'),
      sheet('anurag-kitchen', 'kitchen-wallc', 'Kitchen Wall C'),
      sheet('anurag-kitchen', 'kitchen-walld', 'Kitchen Wall D'),
      sheet('anurag-kitchen', 'sf-kitchen', 'SF Kitchen'),
      sheet('anurag-kitchen', 'sf-kitchen-layout-options', 'SF Kitchen Layout Options'),
      sheet('anurag-kitchen', 'gf-master-bedroom-wardrobe', 'GF Master Bedroom Wardrobe'),
      sheet('anurag-kitchen', 'ff-master-bedroom-wardrobe', 'FF Master Bedroom Wardrobe'),
      sheet('anurag-kitchen', 'ff-master-cupboard-internals', 'FF Master Cupboard Internals'),
      sheet('anurag-kitchen', 'master-bedroom-wardrobe-internals', 'Master Bedroom Wardrobe Internals'),
      sheet('anurag-kitchen', 'kids-bedroom-wardrobe', 'Kids Bedroom Wardrobe'),
      sheet('anurag-kitchen', 'kids-bedroom-wardrobe-internals', 'Kids Bedroom Wardrobe Internals'),
      sheet('anurag-kitchen', 'gf-utility-area', 'GF Utility Area'),
      sheet('anurag-kitchen', 'home-theater-detailing', 'Home Theater Detailing'),
      sheet('anurag-kitchen', 'home-theater-molding-options', 'Home Theater Molding Options'),
    ],
  },
  {
    slug: 'chanan-city-h2',
    title: 'Chanan City H-2 Residence',
    category: 'Residential Architecture',
    location: 'Punjab',
    year: '2024',
    role: 'Residential Proposal & Elevation Design',
    shortDescription:
      '25\'x50\' residential proposal plans covering ground floor, first floor, and terrace levels with front elevation working details.',
    fullDescription:
      'A residential architecture proposal for a 25\'x50\' plot in Chanan City. The package included floor plans for ground floor, first floor, and terrace levels with room dimensions, staircase details, and setback compliance. The front elevation was developed with material call-outs and working details for the facade contractor, including parapet heights, window mullion profiles, and cladding specifications.',
    software: ['AutoCAD'],
    deliverables: [
      'Ground Floor Plan',
      'First Floor Plan',
      'Terrace Plan',
      'Front Elevation Working Details',
    ],
    coverUrl: '/projects/chanan-city-h2/cover.webp',
    sheets: [
      sheet('chanan-city-h2', '01,-ground-floor-proposal-plan', 'Ground Floor Proposal Plan'),
      sheet('chanan-city-h2', '02,-first-floor-proposal-plan', 'First Floor Proposal Plan'),
      sheet('chanan-city-h2', '03,-terrace-floor-proposal-plan', 'Terrace Floor Proposal Plan'),
      sheet('chanan-city-h2', '05,-front-elevation-detail', 'Front Elevation Detail'),
    ],
  },
  {
    slug: 'sachin-nagpal-residence',
    title: 'Sachin Nagpal Residence',
    category: 'Working Drawings',
    location: 'Punjab',
    year: '2024',
    role: 'False Ceiling & Electrical Coordination',
    shortDescription:
      'Multi-level false ceiling plans with electrical coordination drawings, staircase working details, and residential layout proposals.',
    fullDescription:
      'A working drawing package focused on false ceiling design and electrical services coordination for a multi-level residence. The drawings included detailed false ceiling plans with cove light profiles, bulkhead dimensions, and AC duct boxing locations. Electrical coordination drawings showed switch board locations, point layouts, and circuit groupings. Layout proposals covered furniture placement and spatial planning for the client. Staircase working drawings with structural details were also included.',
    software: ['AutoCAD'],
    deliverables: [
      'False Ceiling Plans',
      'Electrical Coordination',
      'Layout Proposals',
      'Staircase Working Details',
    ],
    coverUrl: '/projects/sachin-nagpal-residence/cover.webp',
    sheets: [
      sheet('sachin-nagpal-residence', '16,-ground-floor-proposal-plan', 'Ground Floor Proposal Plan'),
      sheet('sachin-nagpal-residence', '17,-first-floor-proposal-plan', 'First Floor Proposal Plan'),
      sheet('sachin-nagpal-residence', '18,-second-floor-proposal-plan', 'Second Floor Proposal Plan'),
      sheet('sachin-nagpal-residence', 'gf-calling-room-ceiling', 'GF Calling Room Ceiling'),
      sheet('sachin-nagpal-residence', 'gf-calling-room-ceiling-electrical', 'GF Calling Room Ceiling Electrical'),
      sheet('sachin-nagpal-residence', 'gf-guest-bedroom-ceiling', 'GF Guest Bedroom Ceiling'),
      sheet('sachin-nagpal-residence', 'gf-guest-bedroom-ceiling-electrical', 'GF Guest Bedroom Ceiling Electrical'),
      sheet('sachin-nagpal-residence', 'gf-office-ceiling', 'GF Office Ceiling'),
      sheet('sachin-nagpal-residence', 'gf-back-lobby-ceiling', 'GF Back Lobby Ceiling'),
      sheet('sachin-nagpal-residence', 'gf-servant-room-ceiling', 'GF Servant Room Ceiling'),
      sheet('sachin-nagpal-residence', 'gf-servant-room-ceiling-electrical', 'GF Servant Room Ceiling Electrical'),
      sheet('sachin-nagpal-residence', 'gf-rear-toilet-ceiling', 'GF Rear Toilet Ceiling'),
      sheet('sachin-nagpal-residence', 'kitchen-ceiling', 'Kitchen Ceiling'),
      sheet('sachin-nagpal-residence', 'front-toilet-ceiling', 'Front Toilet Ceiling'),
      sheet('sachin-nagpal-residence', 'ff-master-bedroom-ceiling', 'FF Master Bedroom Ceiling'),
      sheet('sachin-nagpal-residence', 'ff-daughter-bedroom-ceiling', 'FF Daughter Bedroom Ceiling'),
      sheet('sachin-nagpal-residence', 'ff-lobby-ceilings', 'FF Lobby Ceilings'),
      sheet('sachin-nagpal-residence', 'staircase-working', 'Staircase Working'),
      sheet('sachin-nagpal-residence', 'ff-to-sf-staircase-details', 'FF to SF Staircase Details'),
      sheet('sachin-nagpal-residence', 'ground-floor-office-walla', 'Ground Floor Office Wall A'),
    ],
  },
  {
    slug: 'banquet-hall-commercial',
    title: 'Banquet Hall & Commercial Retail',
    category: 'Commercial & Hospitality',
    location: 'Punjab',
    year: '2024',
    role: 'Commercial RFC Drawings & MEP',
    shortDescription:
      'Large-format banquet hall RFC working drawings with MEP coordination and retail jewellery showroom layout planning.',
    fullDescription:
      'A combined commercial documentation scope covering a large-format banquet hall and a retail jewellery showroom. The banquet hall package included RFC (Ready For Construction) working drawings with structural grid references, MEP coordination for HVAC ducting, fire sprinkler layouts, and electrical distribution panels. The jewellery showroom layout included display counter placements, security camera sight-line planning, and customer flow optimization.',
    software: ['AutoCAD'],
    deliverables: [
      'Banquet Hall RFC Drawings',
      'MEP Coordination Plans',
      'Electrical Layout',
    ],
    coverUrl: '/projects/banquet-hall-commercial/cover.webp',
    sheets: [
      sheet('banquet-hall-commercial', 'banquet-rfc-layout', 'Banquet RFC Layout'),
      sheet('banquet-hall-commercial', 'banquet-rfc-working', 'Banquet RFC Working'),
      sheet('banquet-hall-commercial', 'banquet-rfc-electrical', 'Banquet RFC Electrical'),
    ],
  },
];

/**
 * All available filter categories for the Work page.
 */
export const CATEGORIES = [
  'All',
  'Residential Architecture',
  'Residential & Spatial',
  'Interior & Joinery',
  'Working Drawings',
  'Commercial & Hospitality',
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
 * Get featured projects for the homepage (first 3).
 */
export function getFeaturedProjects(count = 3) {
  return PROJECTS.slice(0, count);
}

export default PROJECTS;
