import prisma from '../lib/prisma.js';

/**
 * POST /api/inquiries
 * Public endpoint to submit a new inquiry from the contact form.
 */
export async function createInquiry(req, res, next) {
  try {
    const {
      name,
      email,
      phone,
      location,
      projectType,
      serviceNeeded,
      budget,
      timeline,
      message,
    } = req.body;

    if (!name || !message) {
      return res.status(400).json({ error: { message: 'Name and message are required' } });
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        email: email || null,
        phone: phone || null,
        location: location || null,
        projectType: projectType || null,
        serviceNeeded: serviceNeeded || null,
        budget: budget || null,
        timeline: timeline || null,
        message,
        status: 'NEW',
      },
    });

    res.status(201).json({ message: 'Inquiry submitted successfully', id: inquiry.id });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/admin/inquiries
 * Admin endpoint to list all inquiries, ordered by newest first.
 */
export async function listInquiries(req, res, next) {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });

    res.json({ inquiries });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /api/admin/inquiries/:id
 * Admin endpoint to update the status of an inquiry.
 */
export async function updateInquiryStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['NEW', 'CONTACTED', 'CLOSED'].includes(status)) {
      return res.status(400).json({ error: { message: 'Invalid status' } });
    }

    const inquiry = await prisma.inquiry.update({
      where: { id },
      data: { status },
    });

    res.json({ inquiry });
  } catch (err) {
    next(err);
  }
}
