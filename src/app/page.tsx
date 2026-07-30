import Link from "next/link";
import { ArrowRight, BarChart3, CalendarDays, Globe2, Lock, Mic2, Palette, QrCode, Sparkles, Users } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { GeneratorDemo } from "@/components/landing/generator-demo";
import { brand, pricingPlans } from "@/lib/brand";
import { currency } from "@/lib/utils";

const features = [
  [Sparkles, "AI invitation generator", "Generate polished copy, visual direction, RSVP forms, and personalization in seconds."],
  [Palette, "Professional editor", "Layers, drag-and-drop, snapping, guides, undo/redo, gradients, shadows, filters, and versions."],
  [Users, "Guest personalization", "Unique links, QR codes, greeting variants, companion limits, and protected access."],
  [BarChart3, "Event analytics", "Track opens, device mix, locations, viewing duration, shares, and RSVP conversion."],
  [Mic2, "Voice & video-ready", "Provider adapters for voice, animated social cuts, multilingual narration, and campaign exports."],
  [Lock, "SaaS-grade security", "Rate limiting, CSP, audit logs, RBAC, secure sessions, validation, and privacy-by-design."],
  [CalendarDays, "Smart reminders", "Email, SMS, WhatsApp, push, Telegram, and calendar integrations through env-ready adapters."],
  [Globe2, "International", "Multi-language architecture, RTL-friendly styling, custom domains, and white-label workspaces."]
];

export default function LandingPage() {
  return (
    <main id="main" className="overflow-hidden">
      <header className="container flex items-center justify-between py-6">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink/70 md:flex dark:text-white/70" aria-label="Main navigation">
          <a href="#features">Features</a><a href="#demo">Demo</a><a href="#pricing">Pricing</a><Link href="/templates">Templates</Link><Link href="/blog">Blog</Link>
        </nav>
        <div className="flex items-center gap-2"><Link href="/login" className="hidden text-sm font-semibold md:block">Sign in</Link><Link href="/register"><Button>Start free</Button></Link></div>
      </header>

      <section className="container grid items-center gap-12 py-16 lg:grid-cols-[1fr_.9fr] lg:py-24">
        <div>
          <Badge className="mb-6"><Sparkles className="mr-2 size-3.5 text-aurora" /> AI Virtual Invitation Creator</Badge>
          <h1 className="max-w-5xl font-display text-5xl leading-[.95] tracking-tight text-ink md:text-7xl dark:text-white">Create invitations that guests remember before the event begins.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70 dark:text-white/70">{brand.name} combines generative AI, premium design systems, interactive RSVP, guest analytics, and event automation into one deployable SaaS platform.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/register"><Button size="lg">Build my first invitation <ArrowRight className="size-4" /></Button></Link><a href="#demo"><Button size="lg" variant="secondary">Try live AI demo</Button></a></div>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4 text-center">
            {["210+ templates", "40+ event types", "AA accessible"].map((item) => <div key={item} className="rounded-3xl bg-white/60 p-4 dark:bg-white/5"><dt className="font-display text-2xl">{item.split(" ")[0]}</dt><dd className="text-xs font-semibold uppercase tracking-widest text-ink/50 dark:text-white/50">{item.substring(item.indexOf(" ") + 1)}</dd></div>)}
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-10 -z-10 rounded-full bg-aurora/20 blur-3xl" />
          <div className="animate-float rounded-[2.5rem] border border-black/10 bg-white p-4 shadow-glow dark:border-white/10 dark:bg-white/10">
            <div className="rounded-[2rem] bg-[radial-gradient(circle_at_20%_10%,rgba(198,161,91,.35),transparent_34%),linear-gradient(145deg,#fff9f0,#fff)] p-8 text-center text-ink">
              <p className="text-xs font-bold uppercase tracking-[.35em] text-gold">Personal invitation</p>
              <h2 className="mt-8 font-display text-6xl leading-none">Maya & Karim</h2>
              <p className="mx-auto mt-6 max-w-sm text-lg leading-8">Request the pleasure of your company for an evening of vows, dinner, music, and starlit celebration.</p>
              <div className="mx-auto my-8 h-px w-32 bg-gold" />
              <p className="font-semibold">12 September 2026 · 7:00 PM</p>
              <p className="text-sm text-ink/60">Grand Lumière Hall</p>
              <button className="mt-8 rounded-full bg-ink px-8 py-4 font-semibold text-white">RSVP now</button>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="container py-16"><div className="mb-8 max-w-2xl"><Badge>Live product demo</Badge><h2 className="mt-4 font-display text-4xl">Generate multiple premium directions instantly.</h2></div><GeneratorDemo /></section>

      <section id="features" className="container py-16"><div className="mb-10 max-w-2xl"><Badge>Complete SaaS suite</Badge><h2 className="mt-4 font-display text-4xl">Everything from creative concept to guest check-in.</h2></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{features.map(([Icon, title, text]) => <Card key={String(title)}><Icon className="mb-5 size-6 text-aurora" /><h3 className="font-semibold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-ink/60 dark:text-white/60">{text as string}</p></Card>)}</div></section>

      <section className="container py-16"><div className="grid gap-6 lg:grid-cols-3"><Card className="lg:col-span-2"><Badge>Interactive experience</Badge><h2 className="mt-4 font-display text-4xl">Envelope reveals, confetti, countdowns, maps, calendars, guestbooks, and QR check-in.</h2><p className="mt-4 text-ink/65 dark:text-white/65">Publish mobile-first invitations with password protection, one-time links, temporary links, social video export workflows, voice narration adapters, and dynamic guest personalization.</p></Card><Card><Badge>Admin ready</Badge><ul className="mt-4 space-y-3 text-sm text-ink/70 dark:text-white/70"><li>• Users, orgs, templates, content</li><li>• Billing, coupons, invoices</li><li>• Support tickets and moderation</li><li>• Audit logs and feature flags</li></ul></Card></div></section>

      <section id="pricing" className="container py-16"><div className="mb-10 max-w-2xl"><Badge>Pricing</Badge><h2 className="mt-4 font-display text-4xl">Launch with subscription plans, coupons, referrals, and white-label upgrades.</h2></div><div className="grid gap-4 lg:grid-cols-4">{pricingPlans.map((plan) => <Card key={plan.name} className={plan.name === "Pro" ? "ring-2 ring-aurora" : ""}><h3 className="text-xl font-semibold">{plan.name}</h3><p className="mt-2 text-sm text-ink/60 dark:text-white/60">{plan.description}</p><p className="mt-5 font-display text-4xl">{plan.price ? currency(plan.price) : "$0"}<span className="font-sans text-sm text-ink/50">/mo</span></p><ul className="mt-5 space-y-2 text-sm">{plan.features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul><Link href="/register"><Button className="mt-6 w-full" variant={plan.name === "Pro" ? "primary" : "secondary"}>Choose {plan.name}</Button></Link></Card>)}</div></section>

      <section className="container py-16"><Card className="bg-ink p-10 text-white dark:bg-white dark:text-ink"><div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div><h2 className="font-display text-4xl">Ready to deploy a premium invitation business?</h2><p className="mt-3 text-white/70 dark:text-ink/70">Configure your environment variables, connect Postgres, Stripe, AI, email, and storage providers, then launch.</p></div><Link href="/register"><Button size="lg" variant="gold">Start building <ArrowRight className="size-4" /></Button></Link></div></Card></section>

      <footer className="container flex flex-col gap-4 border-t border-black/10 py-8 text-sm text-ink/60 md:flex-row md:items-center md:justify-between dark:border-white/10 dark:text-white/60"><Logo /><p>© 2026 {brand.legalName}. Commercial SaaS-ready.</p><div className="flex gap-4"><Link href="/contact">Contact</Link><Link href="/pricing">Pricing</Link><Link href="/blog">Blog</Link></div></footer>
    </main>
  );
}
