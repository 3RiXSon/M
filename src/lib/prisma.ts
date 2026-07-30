import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function unavailableClient(reason: unknown) {
  const message = reason instanceof Error ? reason.message : "Prisma client unavailable. Run `npm run db:generate`.";
  const fn = async () => { throw new Error(message); };
  const modelProxy: unknown = new Proxy(fn, {
    get: () => fn,
    apply: () => Promise.reject(new Error(message))
  });
  return new Proxy({}, {
    get(_target, prop) {
      if (prop === "$disconnect") return async () => undefined;
      if (prop === "$queryRaw") return fn;
      return modelProxy;
    }
  }) as PrismaClient;
}

function createClient() {
  try {
    return new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["query", "warn", "error"] : ["error"]
    });
  } catch (error) {
    // Allows `next build` in constrained CI sandboxes before Prisma engines are downloaded.
    // Real database access still fails loudly until `npm run db:generate` is executed.
    return unavailableClient(error);
  }
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
