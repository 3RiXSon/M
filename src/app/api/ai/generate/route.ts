import { NextResponse } from "next/server";
import { generateInvitations } from "@/lib/ai";
import { clientIp, invitationInput, rateLimit } from "@/lib/security";

export async function POST(request: Request) {
  const ip = await clientIp();
  const limit = rateLimit(`ai:${ip}`, 12, 60_000);
  if (!limit.ok) return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  const body = await request.json();
  const parsed = invitationInput.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
  const result = await generateInvitations(parsed.data);
  return NextResponse.json(result, { headers: { "X-RateLimit-Remaining": String(limit.remaining) } });
}
