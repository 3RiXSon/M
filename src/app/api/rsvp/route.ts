import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, hashIp, rsvpInput } from "@/lib/security";

export async function POST(request: Request) {
  const parsed = rsvpInput.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid RSVP", details: parsed.error.flatten() }, { status: 400 });
  const ip = await clientIp();
  const rsvp = await prisma.rSVP.create({ data: { ...parsed.data, ipHash: hashIp(ip), userAgent: request.headers.get("user-agent") || undefined } });
  return NextResponse.json({ rsvp });
}
