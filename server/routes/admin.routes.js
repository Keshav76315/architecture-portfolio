import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  listProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/project.controller.js';
import {
  uploadMedia,
  reorderMedia,
  deleteMedia,
} from '../controllers/media.controller.js';
import {
  listInquiries,
  updateInquiryStatus,
} from '../controllers/inquiry.controller.js';
import { getDashboardSummary } from '../controllers/dashboard.controller.js';

const router = Router();

// All admin routes require authentication
router.use(requireAuth);

// ─── Dashboard ──────────────────────────────────────────

// GET /api/admin/dashboard/summary
router.get('/dashboard/summary', getDashboardSummary);

// ─── Projects ───────────────────────────────────────────

router.get('/projects', listProjects);
router.get('/projects/:id', getProject);
router.post('/projects', createProject);
router.patch('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

// ─── Media ──────────────────────────────────────────────

// POST /api/admin/projects/:id/media
router.post('/projects/:id/media', upload.single('file'), uploadMedia);

// PATCH /api/admin/projects/:id/media/reorder
router.patch('/projects/:id/media/reorder', reorderMedia);

// ─── Inquiries ──────────────────────────────────────────

// GET /api/admin/inquiries
router.get('/inquiries', listInquiries);

// PATCH /api/admin/inquiries/:id
router.patch('/inquiries/:id', updateInquiryStatus);

export default router;
