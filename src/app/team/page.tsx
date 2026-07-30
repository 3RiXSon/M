import { Shield, UserPlus } from "lucide-react";
import { AppShell } from "@/components/dashboard/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function TeamPage() { return <AppShell><div className="flex items-center justify-between"><div><Badge>Team workspaces</Badge><h1 className="mt-3 font-display text-4xl">Roles and collaborators</h1></div><Button><UserPlus className="size-4" /> Invite member</Button></div><div className="mt-8 grid gap-4 md:grid-cols-3">{["OWNER", "ADMIN", "EDITOR", "VIEWER", "GUEST_MANAGER", "BILLING"].map((role) => <Card key={role}><Shield className="mb-4 size-5 text-aurora" /><h2 className="font-semibold">{role}</h2><p className="mt-2 text-sm text-ink/60 dark:text-white/60">Role-based permissions wired in the database model and ready for policy enforcement.</p></Card>)}</div></AppShell>; }
