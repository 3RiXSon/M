import { AppShell } from "@/components/dashboard/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const [users, orgs, templates, invitations, tickets] = await Promise.all([
    prisma.user.count().catch(() => 0), prisma.organization.count().catch(() => 0), prisma.template.count().catch(() => 0), prisma.invitation.count().catch(() => 0), prisma.supportTicket.count().catch(() => 0)
  ]);
  const modules = ["Users", "Templates", "Invitations", "Organizations", "Analytics", "Payments", "Subscriptions", "Coupons", "Blog/CMS", "Feature flags", "Notifications", "Reports", "Abuse prevention", "Support tickets"];
  return <AppShell><Badge>Administration portal</Badge><h1 className="mt-3 font-display text-4xl">Platform operations</h1><div className="mt-8 grid gap-4 md:grid-cols-5">{[["Users", users], ["Orgs", orgs], ["Templates", templates], ["Invitations", invitations], ["Tickets", tickets]].map(([label, value]) => <Card key={String(label)}><p className="text-sm text-ink/50 dark:text-white/50">{label}</p><p className="font-display text-3xl">{value}</p></Card>)}</div><div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{modules.map((module) => <Card key={module}><h2 className="font-semibold">{module}</h2><p className="mt-2 text-sm text-ink/60 dark:text-white/60">Search, filter, moderate, export, audit, and manage {module.toLowerCase()}.</p></Card>)}</div></AppShell>;
}
