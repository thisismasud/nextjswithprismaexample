import { PrismaClient } from "@/app/generated/prisma";

//this technique is to not create unnecessary connection in dev mood
const global = {
  prisma: PrismaClient,
};
export const db = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalThis.prisma = db;
