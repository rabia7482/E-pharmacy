import { PrismaClient } from "@prisma/client";

let prisma;

// In production (when you deploy), always create a new Prisma client
if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient();
} else {
  // In development, reuse the client across hot-reloads
  if (!global.prisma) {
    global.prisma = new PrismaClient();
  }
  prisma = global.prisma;
}

export default prisma;
