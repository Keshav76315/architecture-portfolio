/**
 * Seed script — creates a default admin user.
 *
 * Usage:
 *   node prisma/seed.js
 *
 * Only creates the user if one doesn't already exist.
 */
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const SALT_ROUNDS = 12;

const DEFAULT_ADMIN = {
  name: 'Keshav Ghai',
  email: 'ghaikeshav55@gmail.com',
  password: 'admin123',  // Change this in production!
  role: 'ADMIN',
};

async function main() {
  console.log('[seed] Checking for existing admin user...');

  const existing = await prisma.adminUser.findUnique({
    where: { email: DEFAULT_ADMIN.email },
  });

  if (existing) {
    console.log(`[seed] Admin user already exists: ${existing.email}`);
    return;
  }

  const passwordHash = await bcrypt.hash(DEFAULT_ADMIN.password, SALT_ROUNDS);

  const user = await prisma.adminUser.create({
    data: {
      name: DEFAULT_ADMIN.name,
      email: DEFAULT_ADMIN.email,
      passwordHash,
      role: DEFAULT_ADMIN.role,
    },
  });

  console.log(`[seed] Created admin user: ${user.email} (id: ${user.id})`);
  console.log('[seed] Default password: admin123 — change this after first login!');
}

main()
  .catch((e) => {
    console.error('[seed] Error:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
