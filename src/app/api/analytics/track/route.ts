import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientIp, hashIp, rateLimit } from "@/lib/security";

const schema = z.object({ invitationId: z.string(), guestId: z.string().optional(), type: z.string().max(80), durationMs: z.number().int().optional(), metadata: z.record(z.any()).optional() });

export async function POST(request: Request) {
  const ip = await clientIp();
  if (!rateLimit(`analytics:${ip}`, 120, 60_000).ok) return NextResponse.json({ error: "Too many events" }, { status: 429 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid event" }, { status: 400 });
  await prisma.analyticsEvent.create({ data: { ...parsed.data, ipHash: hashIp(ip), referrer: request.headers.get("referer") || undefined, device: request.headers.get("sec-ch-ua-mobile") === "?1" ? "mobile" : "desktop" } });
  return NextResponse.json({ ok: true });
}
