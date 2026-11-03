import express from 'express';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import cors from 'cors';
import { errorHandler } from './middleware/errorHandler.js';
import routes from './routes/index.js';

import path from 'path';

const app = express();

// Serve uploads statically
// Use absolute path to resolve the uploads folder correctly regardless of where the script runs from
const uploadsPath = path.join(process.cwd(), '..', 'uploads');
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
