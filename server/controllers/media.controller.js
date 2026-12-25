import prisma from '../lib/prisma.js';
import path from 'path';
import fs from 'fs';

function determineMediaType(mimetype) {
  return mimetype.startsWith('video/') ? 'VIDEO' : 'IMAGE';
}

/**
 * POST /api/admin/projects/:id/media
 * Uploads a file and creates a ProjectMedia record.
 * Supports single file upload via 'file' field.
 */
export async function uploadMedia(req, res, next) {
  try {
    const { id: projectId } = req.params;

    if (!req.file) {
      return res.status(400).json({ error: { message: 'No file uploaded' } });
    }

    // Verify project exists
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ error: { message: 'Project not found' } });
    }

    const type = determineMediaType(req.file.mimetype);
    const url = `/uploads/${req.file.filename}`;
    const altText = req.body.altText || req.file.originalname;

    // Get current max sortOrder
    const maxSort = await prisma.projectMedia.aggregate({
      where: { projectId },
      _max: { sortOrder: true },
    });
    
    const sortOrder = (maxSort._max.sortOrder || 0) + 1;

    const media = await prisma.projectMedia.create({
      data: {
        projectId,
        type,
        url,
        altText,
        sortOrder,
      },
    });

    res.status(201).json({ media });
  } catch (err) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    next(err);
  }
}

/**
 * PATCH /api/admin/projects/:id/media/reorder
 * Bulk updates the sortOrder of media items.
 * Expects { orderedIds: ['id1', 'id2', ...] }
 */
export async function reorderMedia(req, res, next) {
  try {
    const { id: projectId } = req.params;
    const { orderedIds } = req.body;

    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ error: { message: 'orderedIds must be an array' } });
    }

    // Run updates in a transaction
    await prisma.$transaction(
      orderedIds.map((mediaId, index) =>
        prisma.projectMedia.updateMany({
          where: { id: mediaId, projectId },
          data: { sortOrder: index },
        })
      )
    );

    res.json({ message: 'Media reordered successfully' });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/admin/media/:mediaId
 * Deletes a ProjectMedia record and its associated file.
 */
export async function deleteMedia(req, res, next) {
  try {
    const { mediaId } = req.params;

    const media = await prisma.projectMedia.findUnique({ where: { id: mediaId } });
    
    if (!media) {
      return res.status(404).json({ error: { message: 'Media not found' } });
    }

    // Delete DB record
    await prisma.projectMedia.delete({ where: { id: mediaId } });

    // Delete file from disk
    const filename = path.basename(media.url);
    const uploadsBase = process.env.VERCEL
      ? path.join('/tmp', 'uploads')
      : path.join(process.cwd(), '..', 'uploads');
    const filePath = path.join(uploadsBase, filename);
    
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    res.json({ message: 'Media deleted' });
  } catch (err) {
    next(err);
  }
}
