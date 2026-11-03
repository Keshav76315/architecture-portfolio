import { Router } from 'express';
import authRoutes from './auth.routes.js';
import adminRoutes from './admin.routes.js';
import publicRoutes from './public.routes.js';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Public API routes
router.use('/', publicRoutes);

// Auth routes
router.use('/auth', authRoutes);

// Admin routes (protected by auth middleware)
router.use('/admin', adminRoutes);

export default router;
