import { NextResponse, type NextRequest } from "next/server";

const protectedPaths = ["/dashboard", "/editor", "/admin", "/billing", "/settings", "/team", "/analytics", "/guests"];

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const isDev = process.env.NODE_ENV !== "production";
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${isDev ? "'unsafe-eval' 'unsafe-inline'" : "'unsafe-inline'"} https://js.stripe.com`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https:",
    "media-src 'self' blob: https:",
    "connect-src 'self' https://api.openai.com https://api.stripe.com https://*.posthog.com https://vitals.vercel-insights.com",
    "frame-src 'self' https://js.stripe.com https://hooks.stripe.com",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'"
  ].join("; ");
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-XSS-Protection", "0");

  // Middleware leaves auth enforcement to server components/API routes so OAuth callbacks remain reliable.
  // It still annotates protected requests for observability and edge firewalls.
  if (protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path))) response.headers.set("x-vellora-protected", "1");
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|brand/).*)"] };
