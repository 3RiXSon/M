import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { randomToken, safeEqual } from "@/lib/security";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const email = url.searchParams.get("email")?.toLowerCase();
  const token = url.searchParams.get("token");
  if (!email || !token) redirect("/login?error=magic");
  const record = await prisma.verificationToken.findUnique({ where: { token } });
  if (!record || record.identifier !== email || record.expires < new Date() || !safeEqual(record.token, token)) redirect("/login?error=magic");
  await prisma.verificationToken.delete({ where: { token } }).catch(() => null);
  const user = await prisma.user.upsert({ where: { email }, update: { emailVerified: new Date() }, create: { email, emailVerified: new Date(), name: email.split("@")[0] } });
  const sessionToken = randomToken(32);
  await prisma.session.create({ data: { sessionToken, userId: user.id, expires: new Date(Date.now() + 30 * 24 * 60 * 60_000) } });
  const jar = await cookies();
  jar.set("authjs.session-token", sessionToken, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 30 * 24 * 60 * 60 });
  redirect("/dashboard");
}
