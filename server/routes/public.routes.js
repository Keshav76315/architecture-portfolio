import { Router } from 'express';
import { createInquiry } from '../controllers/inquiry.controller.js';
import { getPublishedProjects, getPublishedProjectBySlug } from '../controllers/project.controller.js';

const router = Router();

// POST /api/inquiries — Public contact form submission
router.post('/inquiries', createInquiry);

// GET /api/projects — Public project listing (published only)
router.get('/projects', getPublishedProjects);

// GET /api/projects/:slug — Public project detail (published only)
router.get('/projects/:slug', getPublishedProjectBySlug);

export default router;
