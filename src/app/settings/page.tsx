import { Globe2, KeyRound, Lock, Palette } from "lucide-react";
import { AppShell } from "@/components/dashboard/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SettingsPage() { return <AppShell><Badge>Settings</Badge><h1 className="mt-3 font-display text-4xl">Workspace configuration</h1><div className="mt-8 grid gap-4 lg:grid-cols-2">{[[Palette,"Branding","Custom logo, colors, white-label domain"],[Globe2,"Internationalization","Languages, RTL, timezone, currency"],[Lock,"Security","MFA, sessions, audit logs, password policies"],[KeyRound,"Integrations","AI, email, SMS, WhatsApp, storage, analytics"]].map(([Icon,title,text]) => <Card key={String(title)}><Icon className="mb-4 size-5 text-aurora" /><h2 className="font-semibold">{title as string}</h2><p className="mt-2 text-sm text-ink/60 dark:text-white/60">{text as string}</p><Input className="mt-5" placeholder={`Configure ${title}`} /></Card>)}</div></AppShell>; }
