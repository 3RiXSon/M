import { headers } from "next/headers";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
import { z } from "zod";

const bucket = new Map<string, { count: number; resetAt: number }>();

export function hashIp(ip: string | null | undefined) {
  if (!ip) return null;
  return createHash("sha256").update(`${ip}:${process.env.AUTH_SECRET || "dev-secret"}`).digest("hex");
}

export async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "127.0.0.1";
}

export function rateLimit(key: string, limit = 60, windowMs = 60_000) {
  const now = Date.now();
  const value = bucket.get(key);
  if (!value || value.resetAt < now) {
    bucket.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1, resetAt: now + windowMs };
  }
  if (value.count >= limit) return { ok: false, remaining: 0, resetAt: value.resetAt };
  value.count += 1;
  return { ok: true, remaining: limit - value.count, resetAt: value.resetAt };
}

export function randomToken(bytes = 32) {
  return randomBytes(bytes).toString("base64url");
}

export function safeEqual(a: string, b: string) {
  const aa = Buffer.from(a);
  const bb = Buffer.from(b);
  if (aa.length !== bb.length) return false;
  return timingSafeEqual(aa, bb);
}

export const invitationInput = z.object({
  eventType: z.string().min(1).max(80),
  theme: z.string().max(120).optional(),
  date: z.string().min(1),
  time: z.string().optional(),
  venue: z.string().max(200).optional(),
  dressCode: z.string().max(100).optional(),
  rsvpDeadline: z.string().optional(),
  description: z.string().max(1500).optional(),
  host: z.string().max(120).optional(),
  colors: z.string().max(120).optional(),
  style: z.string().max(80).optional(),
  mood: z.string().max(80).optional(),
  language: z.string().max(20).default("en")
});

export const rsvpInput = z.object({
  invitationId: z.string().min(1),
  guestId: z.string().optional(),
  status: z.enum(["ACCEPTED", "DECLINED", "MAYBE"]),
  attendeeCount: z.number().int().min(0).max(20).default(1),
  mealPreference: z.string().max(120).optional(),
  transportation: z.string().max(120).optional(),
  accommodation: z.string().max(120).optional(),
  specialRequests: z.string().max(500).optional(),
  answers: z.record(z.string(), z.string()).optional()
});
