import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const started = Date.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, database: "ok", latencyMs: Date.now() - started, version: process.env.npm_package_version || "1.0.0" });
  } catch (error) {
    return NextResponse.json({ ok: false, database: "error", error: error instanceof Error ? error.message : "unknown" }, { status: 503 });
  }
}
