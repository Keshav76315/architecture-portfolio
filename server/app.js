import express from 'express';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import cors from 'cors';
import { errorHandler } from './middleware/errorHandler.js';
import routes from './routes/index.js';

import path from 'path';

const app = express();

// Trust Vercel's HTTPS proxy so secure session cookies work in production
app.set('trust proxy', 1);

// Serve uploads statically
// Use /tmp/uploads on Vercel serverless (filesystem is read-only elsewhere)
const uploadsPath = process.env.VERCEL
  ? path.join('/tmp', 'uploads')
  : path.join(process.cwd(), '..', 'uploads');
app.use('/uploads', express.static(uploadsPath));

// ─── Middleware ──────────────────────────────────────────

// CORS — allow Vite dev server in development
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? false // same-origin in production
    : 'http://localhost:5173',
  credentials: true,
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookies
app.use(cookieParser());

// Sessions — used for admin auth
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret-replace-me',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24, // 24 hours
  },
}));

// ─── Routes ─────────────────────────────────────────────

app.use('/api', routes);

// ─── Error handling ─────────────────────────────────────

app.use(errorHandler);

export default app;
