import prisma from '../lib/prisma.js';

/**
 * Auth middleware — protects admin routes.
 * Verifies the session has a valid userId that maps to a real admin user.
 */
export async function requireAuth(req, res, next) {
  try {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        error: { message: 'Authentication required' },
      });
    }

    // Verify the user still exists in the database
    const user = await prisma.adminUser.findUnique({
      where: { id: req.session.userId },
      select: { id: true, name: true, email: true, role: true },
    });

    if (!user) {
      req.session.destroy(() => {});
      return res.status(401).json({
        error: { message: 'Authentication required' },
      });
    }

    // Attach user to request for use in downstream handlers
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}
