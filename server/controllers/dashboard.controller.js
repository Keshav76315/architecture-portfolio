import prisma from '../lib/prisma.js';

/**
 * GET /api/admin/dashboard/summary
 * Returns high-level metrics for the admin dashboard.
 */
export async function getDashboardSummary(req, res, next) {
  try {
    const totalProjects = await prisma.project.count();
    const publishedProjects = await prisma.project.count({ where: { status: 'PUBLISHED' } });
    const draftProjects = await prisma.project.count({ where: { status: 'DRAFT' } });
    
    const totalInquiries = await prisma.inquiry.count();
    const newInquiriesCount = await prisma.inquiry.count({ where: { status: 'NEW' } });
    
    // Fetch 5 most recent inquiries for quick viewing
    const recentInquiries = await prisma.inquiry.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      metrics: {
        projects: {
          total: totalProjects,
          published: publishedProjects,
          draft: draftProjects,
        },
        inquiries: {
          total: totalInquiries,
          new: newInquiriesCount,
        }
      },
      recentInquiries
    });
  } catch (err) {
    next(err);
  }
}
