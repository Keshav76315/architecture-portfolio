import { PrismaClient } from '@prisma/client';

// Singleton pattern — prevent multiple Prisma instances in development
// when nodemon restarts the server.
const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
