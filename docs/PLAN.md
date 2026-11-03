# Studio Eclecea Website MVP Plan

## Purpose

This document is the working implementation plan for the Studio Eclecea website MVP. It combines the project context from Phases 1–5 and defines the path to follow while building the site in Antigravity.

This plan exists to keep the build focused, prevent scope drift, and make sure design, content, architecture, and implementation decisions remain aligned with the actual business goals.[cite:284][cite:287]

## Project summary

Studio Eclecea is an architecture and interior design firm based in Ludhiana, Punjab, serving clients across North India. The website is being built as a real business website, not a portfolio experiment, so the MVP must prioritize credibility, portfolio presentation, inquiry generation, and long-term maintainability.[cite:284][cite:291]

The implementation approach is a custom-coded website built and maintained permanently by a single technical owner. Because MVP planning works best when scope is explicit and traceable, this plan defines what is in scope, what is deferred, and the exact order of implementation.[cite:143][cite:286][cite:295]

## Business context

### Core services
- Architecture Design
- Interior Design

### Service geography
- Based in Ludhiana, Punjab
- Serves clients across North India

### Differentiators
- Practical approach to design
- In-depth detailing

### Business models
- Turnkey
- Consultancy

### Primary website goals
- Showcase portfolio
- Attract more clients

### Marketing/distribution channels
- Instagram
- Facebook
- LinkedIn
- Website as the primary destination for evaluating the firm and submitting inquiries

### Audience segments
- Homeowners
- Retail stores
- Hospitality
- Commercial
- Institutional

## Product goals for the MVP

The MVP should achieve four outcomes:

1. Present Studio Eclecea as a credible, modern, detail-driven practice.
2. Showcase selected projects clearly through a premium portfolio experience.
3. Make it easy for qualified prospects to submit inquiries.
4. Give the maintainer a private admin system to add projects and review inquiries without editing code manually.

These goals reflect standard project-plan and MVP best practices: define objectives clearly, keep the first version small, and ensure the documentation links business goals to implementation choices.[cite:285][cite:287][cite:289]

## Scope

### In scope for MVP

#### Public website
- Home page
- About page
- Projects listing page
- Project detail page
- Contact page

#### Admin panel
- Admin login
- Dashboard summary
- Project CRUD
- Media management for projects
- Inquiry list and inquiry status updates

#### Backend/platform
- PostgreSQL database
- Prisma ORM
- Express API
- Auth for admin users
- File/media upload flow or media integration layer
- Deployment to Hostinger-compatible environment

### Explicitly out of scope for MVP
- Multi-admin collaboration workflows beyond simple role support
- Advanced analytics beyond lightweight summary insights
- Blog / journal / insights publishing system
- Client portal
- Public search
- Multi-language support
- Automated image optimization pipeline beyond practical baseline implementation
- Complex notifications/automation
- AI-generated layout features inside the product

Keeping non-essential features out of scope is important because MVP execution is strongest when it focuses on the smallest viable set of features tied directly to the business objective.[cite:286][cite:289][cite:295]

## Phase recap

## Phase 1 – Brief and goals

Phase 1 established the firm’s business context, audience, service area, differentiators, and website goals. This phase answered why the website exists and what it needs to achieve.[cite:284][cite:291]

Locked outcomes:
- Business context is clear.
- Audience segments are defined.
- Core goals are portfolio visibility and lead generation.
- Business models and service geography are fixed.

## Phase 2 – Sitemap and structure

Phase 2 defined the public website structure and core navigation. The sitemap was intentionally kept small to reduce launch complexity and maintain a strong user path from discovery to inquiry.[cite:287][cite:290]

Locked structure:
- Navbar: Logo, Home, About, Projects, Contact
- Footer: Location + Contact Number (minimal)
- Pages:
  - Home
  - About
  - Projects
  - Contact
- Project detail pages exist under the Projects experience

## Phase 3 – Content and copy

Phase 3 produced the first working copy set and confirmed that visual assets already exist. This means content is no longer a blocker for the MVP build.[cite:284][cite:288]

Locked outcomes:
- Home copy drafted
- About copy drafted
- Projects intro copy drafted
- Contact copy drafted
- Project images/videos collected
- Copy structure aligned to page sections

## Phase 4 – Visual system and wireframes

Phase 4 established the visual brief, design system foundation, and page wireframes. This phase exists to ensure that implementation follows a defined UI system rather than ad hoc styling decisions.[cite:249][cite:251]

Locked visual direction:
- Sleek, modern, minimal
- Informative without feeling dense
- Strong whitespace and clear grouping
- Project imagery first, supporting text second
- Smooth, subtle motion only

Locked design system direction:
- Warm white / soft off-white backgrounds
- Charcoal primary text
- Muted gray secondary text
- One restrained architectural accent color
- Helvetica Neue Thin–inspired heading direction
- Spacious editorial layout using a 12-column grid on desktop

Locked wireframes/pages:
- Home
- About
- Projects listing
- Project detail
- Contact
- Admin login
- Admin dashboard
- Admin project editor

## Phase 5 – Technical architecture

Phase 5 established the MVP stack and the data model required for a custom-coded public website plus internal admin panel. The architecture intentionally favors a simple monolithic app with clear separation between public site, admin UI, and API.[cite:295][cite:250]

Locked stack:
- Frontend: React for public site + admin UI
- Backend: Node + Express
- Database: PostgreSQL
- ORM: Prisma
- Auth: session-based admin auth with secure httpOnly cookies
- Roles: admin first, editor-ready later
- Dashboard scope: projects + inquiries + lightweight insights only

### Core data models
- Project
- ProjectMedia
- Inquiry
- AdminUser

### Public routes
- `/`
- `/about`
- `/projects`
- `/projects/:slug`
- `/contact`

### API direction
- Public inquiries endpoint
- Auth endpoints
- Admin project CRUD endpoints
- Admin inquiry endpoints
- Admin media endpoints
- Admin dashboard summary endpoint

## Implementation strategy

The MVP should be built as a simple, maintainable monolith. For an MVP, a straightforward architecture is usually faster and safer than over-engineering for hypothetical scale.[cite:295]

### Build philosophy
- Build the smallest viable production-ready version first.
- Prefer stable, boring architecture over unnecessary cleverness.
- Keep the admin panel useful, not ambitious.
- Build the public site and admin on the same system boundaries, but keep their routes and responsibilities clearly separated.
- Favor traceable work: every screen or API should map back to Phase 1–5 decisions.[cite:143][cite:287]

## Recommended project structure

```text
client/
  public-site/
  admin/
server/
  routes/
  controllers/
  services/
  middleware/
  lib/
  prisma/
shared/
uploads/ or storage/
content/ (only if some static config remains)
```

## Core technical decisions

### Frontend
- Use React for both public site and admin UI.
- Keep route groups separate for public pages and admin pages.
- Build reusable layout primitives from the established visual system.

### Backend
- Use Express as the API layer.
- Keep the backend focused on auth, project CRUD, media handling, inquiry handling, and dashboard summary.
- Avoid unnecessary abstractions in v1.

### Database
- Use PostgreSQL.
- Define enums for stable states such as project status, media type, inquiry status, user role, and business model.
- Use Prisma migrations from the start.

### Auth
- Use session-based login with secure httpOnly cookies.
- Protect all `/admin` and `/api/admin/*` routes.
- Prepare role support, but only implement the admin role in practice at launch if needed.

### Media
- Store media files outside the database.
- Store media metadata in PostgreSQL.
- Keep the initial media handling simple and reliable.

## Build order

The order below is the path to follow. Do not jump around unless blocked.

### Step 1 – Initialize project
- Create repository/app structure in Antigravity.
- Create frontend and backend foundations.
- Configure environment variables.
- Set up linting, formatting, and base scripts.

### Step 2 – Set up database and Prisma
- Initialize PostgreSQL.
- Write Prisma schema for:
  - Project
  - ProjectMedia
  - Inquiry
  - AdminUser
- Add enums:
  - ProjectStatus
  - MediaType
  - InquiryStatus
  - UserRole
  - BusinessModel
- Run initial migration.
- Seed a default admin user and a few sample projects if needed.

### Step 3 – Set up Express server foundation
- Configure Express app.
- Add middleware:
  - JSON parsing
  - cookie/session handling
  - auth middleware
  - error handling
  - upload handling if local media is used
- Create health/test endpoint for local verification.

### Step 4 – Implement auth
- Build login/logout flow.
- Add session cookie management.
- Add `GET /api/auth/me`.
- Protect admin routes.
- Test invalid session and logout handling.

### Step 5 – Build admin project management
- Build Projects list in admin.
- Build Create Project form.
- Build Edit Project form.
- Build publish/draft toggle.
- Build featured flag and sort order support.
- Add delete flow with confirmation.

### Step 6 – Build media management
- Upload image/video files.
- Associate media to a project.
- Set cover image.
- Set sort order.
- Edit alt text and captions.
- Delete media safely.

### Step 7 – Build inquiry handling
- Build public contact form.
- Connect form to `POST /api/inquiries`.
- Save inquiries to database.
- Build admin inquiries list.
- Add inquiry status update flow.

### Step 8 – Build dashboard summary
- Add `GET /api/admin/dashboard/summary`.
- Show:
  - total projects
  - published projects
  - draft projects
  - total inquiries
  - recent inquiries
- Keep the dashboard lightweight.

### Step 9 – Build public website pages
- Build shared public layout:
  - navbar
  - footer
  - spacing system
  - typographic primitives
- Build Home page
- Build About page
- Build Projects listing page
- Build Project detail page
- Build Contact page
- Connect all public pages to real data

### Step 10 – Polish and harden
- Validate mobile responsiveness.
- Validate accessibility basics.
- Add metadata/SEO fields usage.
- Check forms and error states.
- Optimize images and page performance.
- Check loading and empty states.

## Public feature checklist

### Home
- Hero section
- Numerical attractors
- Intro section
- Services section
- Why choose us
- Featured projects
- CTA strip
- Footer

### About
- Hero/introduction
- Studio overview
- Philosophy
- How we work
- Business models
- CTA
- Footer

### Projects
- Intro
- Category filters
- Project grid
- Project detail routing
- CTA
- Footer

### Project detail
- Project header
- Metadata
- Hero media
- Description
- Facts strip
- Gallery
- CTA
- Footer

### Contact
- Intro
- Business details
- Founder details
- Inquiry form
- Response note
- Social links if included
- Footer

## Admin feature checklist

### Admin login
- Login form
- Session persistence
- Redirect after auth

### Dashboard
- Summary cards
- Recent inquiries
- Recent or featured projects
- Lightweight insight block

### Projects admin
- Project list
- Create project
- Edit project
- Delete project
- Draft/publish
- Featured toggle
- Sort order

### Media admin
- Upload media
- Attach media to project
- Reorder media
- Edit captions/alt text
- Delete media

### Inquiries admin
- Inquiry list
- Inquiry detail view if needed
- Inquiry status update

## Data model checklist

### Project
- id
- title
- slug
- category
- location
- serviceType
- businessModel
- shortDescription
- fullDescription
- coverImage
- featured
- status
- seoTitle
- seoDescription
- publishedAt
- sortOrder
- createdAt
- updatedAt

### ProjectMedia
- id
- projectId
- type
- url or path
- altText
- sortOrder
- caption
- createdAt

### Inquiry
- id
- name
- email
- phone
- projectType
- location
- serviceNeeded
- message
- budget
- timeline
- status
- createdAt
- updatedAt

### AdminUser
- id
- name
- email
- passwordHash
- role
- createdAt
- updatedAt

## Route checklist

### Public pages
- `/`
- `/about`
- `/projects`
- `/projects/:slug`
- `/contact`

### Public API
- `POST /api/inquiries`

### Auth API
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Admin API
- `GET /api/admin/dashboard/summary`
- `GET /api/admin/projects`
- `GET /api/admin/projects/:id`
- `POST /api/admin/projects`
- `PATCH /api/admin/projects/:id`
- `DELETE /api/admin/projects/:id`
- `GET /api/admin/inquiries`
- `PATCH /api/admin/inquiries/:id`

### Media API
- `GET /api/admin/projects/:id/media`
- `POST /api/admin/projects/:id/media`
- `PATCH /api/admin/media/:mediaId`
- `DELETE /api/admin/media/:mediaId`

## Acceptance criteria for MVP

The MVP can be considered ready when all of the following are true:

- Public site pages exist and match the approved structure.
- Project data is loaded from the database, not hardcoded placeholders.
- Contact form submissions are stored and visible in admin.
- Admin can create, edit, publish, and manage projects.
- Admin can manage project media.
- Dashboard shows useful summary metrics.
- Auth protects all admin functionality.
- Site is responsive and production-deployable.
- Hosting and deployment path are working on the chosen Hostinger environment.[cite:285][cite:293]

## Risks and controls

### Risk: scope creep
Control:
- Do not add blog, extra marketing pages, advanced analytics, or multi-user workflows before MVP launch.[cite:286][cite:290]

### Risk: over-engineering
Control:
- Keep architecture monolithic and implementation straightforward.[cite:295]

### Risk: admin panel delays launch
Control:
- Build only essential admin features first: auth, projects, media, inquiries, summary metrics.

### Risk: design inconsistency
Control:
- Build shared design primitives before composing final pages.[cite:249][cite:251]

### Risk: documentation drifting from reality
Control:
- Update this PLAN.md whenever a major implementation decision changes, because living documentation is essential to long-term maintainability.[cite:143][cite:251][cite:286]

## Working rules while building in Antigravity

- Build from the locked scope, not from new ideas that arise mid-build.
- Prefer reusable UI primitives over duplicated styles.
- Prefer stable implementation over perfect visual polish in the first pass.
- Finish one vertical slice at a time when possible.
- Test admin and public flows continuously, not only at the end.
- Keep this document and the docs folder in sync with actual implementation decisions.[cite:249][cite:287]

## Immediate next action

Start Phase 6 by creating the project foundation in Antigravity and implementing the following in order:

1. Repository/app structure
2. Prisma schema and migration
3. Express server setup
4. Auth flow
5. Admin project CRUD
6. Media flow
7. Public pages with real data
8. Inquiry system
9. Dashboard summary
10. Deployment hardening

This is the path to follow unless a blocker appears.
