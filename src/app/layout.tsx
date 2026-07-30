import type { Metadata, Viewport } from "next";
import "./globals.css";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: { default: `${brand.name} — AI Virtual Invitation Creator`, template: `%s · ${brand.name}` },
  description: brand.tagline,
  applicationName: brand.name,
  keywords: ["AI invitations", "digital invitation cards", "RSVP", "wedding invitations", "event planning", "invitation SaaS"],
  authors: [{ name: brand.name }],
  creator: brand.name,
  openGraph: { title: brand.name, description: brand.tagline, type: "website", siteName: brand.name, images: ["/brand/og.svg"] },
  twitter: { card: "summary_large_image", title: brand.name, description: brand.tagline, images: ["/brand/og.svg"] },
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest"
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5, themeColor: "#111018" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
