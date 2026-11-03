/**
 * Shared constants used by both client and server.
 * Keep in sync with Prisma enums.
 */

export const PROJECT_CATEGORIES = [
  'Residential',
  'Retail',
  'Hospitality',
  'Commercial',
  'Institutional',
];

export const SERVICE_TYPES = [
  'Architecture Design',
  'Interior Design',
];

export const BUSINESS_MODELS = {
  TURNKEY: 'TURNKEY',
  CONSULTANCY: 'CONSULTANCY',
};

export const PROJECT_STATUS = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
};

export const INQUIRY_STATUS = {
  NEW: 'NEW',
  CONTACTED: 'CONTACTED',
  CLOSED: 'CLOSED',
};

export const USER_ROLES = {
  ADMIN: 'ADMIN',
  EDITOR: 'EDITOR',
};

export const MEDIA_TYPES = {
  IMAGE: 'IMAGE',
  VIDEO: 'VIDEO',
};
