import { QrCode, Users } from "lucide-react";
import { AppShell } from "@/components/dashboard/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function GuestsPage() { return <AppShell><div className="flex items-center justify-between"><div><Badge>Guest management</Badge><h1 className="mt-3 font-display text-4xl">Guests and personalization</h1></div><Button>Import CSV</Button></div><Card className="mt-8"><div className="flex gap-3"><Input placeholder="Search guests, tags, groups…" /><Button><Users className="size-4" /> Add guest</Button></div><div className="mt-6 grid gap-3">{["Personalized greeting", "Unique invitation link", "Dynamic QR code", "Plus-one rules", "Meal preferences", "Transportation requests"].map((item) => <div key={item} className="flex items-center justify-between rounded-2xl border border-black/10 p-4 dark:border-white/10"><span>{item}</span><QrCode className="size-4 text-aurora" /></div>)}</div></Card></AppShell>; }
