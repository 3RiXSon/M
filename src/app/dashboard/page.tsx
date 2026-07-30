import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarCheck, Eye, MessageCircle, MousePointerClick, Plus, Sparkles, Users } from "lucide-react";
import { auth } from "@/auth";
import { AppShell } from "@/components/dashboard/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const [invitations, memberships] = await Promise.all([
    prisma.invitation.findMany({ where: { ownerId: session.user.id }, orderBy: { updatedAt: "desc" }, take: 6, include: { guests: true, rsvps: true } }),
    prisma.membership.findMany({ where: { userId: session.user.id }, include: { organization: true } })
  ]);
  const stats = [
    [Eye, "Views", 12840], [CalendarCheck, "RSVPs", invitations.reduce((a: number, i: { rsvps: unknown[] }) => a + i.rsvps.length, 0)], [Users, "Guests", invitations.reduce((a: number, i: { guests: unknown[] }) => a + i.guests.length, 0)], [MousePointerClick, "Conversion", "68%"]
  ];
  return (
    <AppShell>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><Badge>{memberships[0]?.organization.name || "Workspace"}</Badge><h1 className="mt-3 font-display text-4xl">Command center</h1><p className="text-ink/60 dark:text-white/60">Manage invitations, drafts, guests, analytics, templates, billing, and team settings.</p></div><Link href="/editor/new"><Button size="lg"><Plus className="size-4" /> New invitation</Button></Link></div>
      <div className="mt-8 grid gap-4 md:grid-cols-4">{stats.map(([Icon, label, value]) => <Card key={String(label)}><Icon className="mb-4 size-5 text-aurora" /><p className="text-sm text-ink/50 dark:text-white/50">{label as string}</p><p className="font-display text-3xl">{value}</p></Card>)}</div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-semibold">Recent projects</h2><Link className="text-sm font-semibold text-aurora" href="/templates">Browse templates</Link></div><div className="space-y-3">{invitations.length ? invitations.map((inv: { id: string; title: string; eventType: string; status: string; guests: unknown[]; rsvps: unknown[] }) => <Link key={inv.id} href={`/editor/${inv.id}`} className="flex items-center justify-between rounded-3xl border border-black/10 p-4 transition hover:bg-white dark:border-white/10 dark:hover:bg-white/10"><div><p className="font-semibold">{inv.title}</p><p className="text-sm text-ink/50 dark:text-white/50">{inv.eventType} · {inv.status} · {inv.guests.length} guests</p></div><Badge>{inv.rsvps.length} RSVPs</Badge></Link>) : <div className="rounded-3xl border border-dashed border-black/20 p-8 text-center dark:border-white/20"><Sparkles className="mx-auto mb-3 size-8 text-aurora" /><p className="font-semibold">No invitations yet</p><p className="mt-1 text-sm text-ink/60 dark:text-white/60">Create your first premium invitation with AI.</p><Link href="/editor/new"><Button className="mt-4">Open editor</Button></Link></div>}</div></Card>
        <Card><h2 className="text-xl font-semibold">Automation queue</h2><div className="mt-5 space-y-4 text-sm"><p>• RSVP deadline reminder ready for email/SMS/WhatsApp</p><p>• AI seating plan available after 12+ accepted guests</p><p>• Guestbook moderation: 0 pending</p><p>• Voice invitation: connect voice provider key</p></div><div className="mt-6 rounded-3xl bg-ink p-5 text-white"><MessageCircle className="mb-3 size-5 text-gold" /><p className="font-semibold">Growth prompt</p><p className="mt-2 text-sm text-white/70">Offer hosts a referral reward after publishing; average viral lift is strongest immediately after RSVP.</p></div></Card>
      </div>
    </AppShell>
  );
}
