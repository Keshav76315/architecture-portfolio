import { Router } from 'express';
import { login, logout, me } from '../controllers/auth.controller.js';

const router = Router();

// POST /api/auth/login — Admin login
router.post('/login', login);

// POST /api/auth/logout — Admin logout
router.post('/logout', logout);

// GET /api/auth/me — Get current admin user
router.get('/me', me);

export default router;
