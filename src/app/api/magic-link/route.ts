import { NextResponse } from "next/server";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { absoluteUrl } from "@/lib/utils";
import { randomToken, rateLimit } from "@/lib/security";
import { z } from "zod";

export async function POST(request: Request) {
  const { email } = z.object({ email: z.string().email() }).parse(await request.json());
  if (!rateLimit(`magic:${email}`, 3, 60 * 60_000).ok) return NextResponse.json({ error: "Too many magic links" }, { status: 429 });
  const token = randomToken(32);
  await prisma.verificationToken.create({ data: { identifier: email.toLowerCase(), token, expires: new Date(Date.now() + 15 * 60_000) } });
  const url = absoluteUrl(`/api/magic-link/verify?email=${encodeURIComponent(email)}&token=${encodeURIComponent(token)}`);
  if (process.env.RESEND_API_KEY) {
    await new Resend(process.env.RESEND_API_KEY).emails.send({ from: process.env.EMAIL_FROM || "Vellora <noreply@example.com>", to: email, subject: "Your Vellora sign-in link", html: `<p>Sign in to Vellora:</p><p><a href="${url}">${url}</a></p>` });
  } else {
    console.info("Magic link generated (configure RESEND_API_KEY to email it):", url);
  }
  return NextResponse.json({ ok: true, delivered: Boolean(process.env.RESEND_API_KEY) });
}
