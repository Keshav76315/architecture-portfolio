import prisma from '../lib/prisma.js';

/**
 * Generate a URL-safe slug from a title.
 * Appends a short suffix if the slug already exists.
 */
export async function generateSlug(title, existingId = null) {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  let slug = base;
  let counter = 0;

  while (true) {
    const existing = await prisma.project.findUnique({ where: { slug } });
    // If no conflict, or the conflict is the same record we're editing
    if (!existing || (existingId && existing.id === existingId)) {
      return slug;
    }
    counter++;
    slug = `${base}-${counter}`;
  }
}

/**
 * GET /api/admin/projects
 * Lists all projects (drafts + published), ordered by sortOrder then createdAt.
 */
export async function listProjects(req, res, next) {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      include: {
        media: {
          take: 1,
          orderBy: { sortOrder: 'asc' },
        },
      },
    });

    res.json({ projects });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/admin/projects/:id
 * Returns a single project with all its media.
 */
export async function getProject(req, res, next) {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
      include: {
        media: { orderBy: { sortOrder: 'asc' } },
      },
    });

    if (!project) {
      return res.status(404).json({
        error: { message: 'Project not found' },
      });
    }

    res.json({ project });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/admin/projects
 * Creates a new project. Auto-generates slug from title.
 */
export async function createProject(req, res, next) {
  try {
    const { title, category, serviceType, businessModel, ...rest } = req.body;

    if (!title || !category || !serviceType || !businessModel) {
      return res.status(400).json({
        error: { message: 'Title, category, serviceType, and businessModel are required' },
      });
    }

    const slug = await generateSlug(title);

    const project = await prisma.project.create({
      data: {
        title,
        slug,
        category,
        serviceType,
        businessModel,
        location: rest.location || null,
        shortDescription: rest.shortDescription || null,
        fullDescription: rest.fullDescription || null,
        coverImage: rest.coverImage || null,
        featured: rest.featured || false,
        status: rest.status || 'DRAFT',
        seoTitle: rest.seoTitle || null,
        seoDescription: rest.seoDescription || null,
        sortOrder: rest.sortOrder || 0,
      },
    });

    res.status(201).json({ project });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /api/admin/projects/:id
 * Partially updates a project. Re-generates slug if title changes.
 */
export async function updateProject(req, res, next) {
  try {
    const { id } = req.params;

    // Verify project exists
    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        error: { message: 'Project not found' },
      });
    }

    const data = { ...req.body };

    // Re-generate slug if title changed
    if (data.title && data.title !== existing.title) {
      data.slug = await generateSlug(data.title, id);
    }

    // Handle publish/unpublish
    if (data.status === 'PUBLISHED' && !existing.publishedAt) {
      data.publishedAt = new Date();
    } else if (data.status === 'DRAFT') {
      data.publishedAt = null;
    }

    const project = await prisma.project.update({
      where: { id },
      data,
      include: {
        media: { orderBy: { sortOrder: 'asc' } },
      },
    });

    res.json({ project });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/admin/projects/:id
 * Deletes a project and all its media (cascade).
 */
export async function deleteProject(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        error: { message: 'Project not found' },
      });
    }

    await prisma.project.delete({ where: { id } });

    res.json({ message: 'Project deleted' });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/projects
 * Public endpoint: Returns all published projects.
 * Supports filtering by category and limiting results (for homepage).
 */
export async function getPublishedProjects(req, res, next) {
  try {
    const { category, limit, featured } = req.query;

    const where = { status: 'PUBLISHED' };
    if (category && category !== 'All') where.category = category;
    if (featured === 'true') where.featured = true;

    const projects = await prisma.project.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { publishedAt: 'desc' }],
      take: limit ? parseInt(limit, 10) : undefined,
      include: {
        media: {
          take: 1, // Only need the cover image for listings
          orderBy: { sortOrder: 'asc' },
        },
      },
    });

    res.json({ projects });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/projects/:slug
 * Public endpoint: Returns a single published project by its slug, including all media.
 */
export async function getPublishedProjectBySlug(req, res, next) {
  try {
    const { slug } = req.params;

    const project = await prisma.project.findFirst({
      where: { 
        slug,
        status: 'PUBLISHED' 
      },
      include: {
        media: {
          orderBy: { sortOrder: 'asc' },
        },
      },
    });

    if (!project) {
      return res.status(404).json({ error: { message: 'Project not found' } });
    }

    res.json({ project });
  } catch (err) {
    next(err);
  }
}
