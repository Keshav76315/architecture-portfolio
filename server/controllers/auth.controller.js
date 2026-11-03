import prisma from '../lib/prisma.js';
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;

/**
 * POST /api/auth/login
 * Authenticates an admin user with email + password.
 * Sets session userId on success.
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: { message: 'Email and password are required' },
      });
    }

    // Find admin user by email
    const user = await prisma.adminUser.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user) {
      return res.status(401).json({
        error: { message: 'Invalid email or password' },
      });
    }

    // Verify password
    const isValid = await bcrypt.compare(password, user.passwordHash);

    if (!isValid) {
      return res.status(401).json({
        error: { message: 'Invalid email or password' },
      });
    }

    // Set session
    req.session.userId = user.id;
    req.session.userRole = user.role;

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/auth/logout
 * Destroys the session and clears the cookie.
 */
export async function logout(req, res, next) {
  try {
    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }
      res.clearCookie('connect.sid');
      res.json({ message: 'Logged out successfully' });
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/auth/me
 * Returns the currently authenticated admin user.
 */
export async function me(req, res, next) {
  try {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        error: { message: 'Not authenticated' },
      });
    }

    const user = await prisma.adminUser.findUnique({
      where: { id: req.session.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    if (!user) {
      // Session references a deleted user — clean up
      req.session.destroy(() => {
        res.clearCookie('connect.sid');
        return res.status(401).json({
          error: { message: 'User not found' },
        });
      });
      return;
    }

    res.json({ user });
  } catch (err) {
    next(err);
  }
}

/**
 * Utility: hash a password (used by seed script).
 */
export async function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}
