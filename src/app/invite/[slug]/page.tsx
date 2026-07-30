import Image from "next/image";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { CalendarDays, MapPin, MessageCircle, Music2, PartyPopper } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { absoluteUrl } from "@/lib/utils";
import type { InvitationDesign } from "@/lib/templates";

async function submitRsvp(formData: FormData) {
  "use server";
  const invitationId = String(formData.get("invitationId"));
  await prisma.rSVP.create({ data: { invitationId, status: String(formData.get("status")) as "ACCEPTED" | "DECLINED" | "MAYBE", attendeeCount: Number(formData.get("attendeeCount") || 1), mealPreference: String(formData.get("mealPreference") || ""), specialRequests: String(formData.get("specialRequests") || "") } });
}

export default async function InvitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const invitation = await prisma.invitation.findUnique({ where: { slug }, include: { guestbook: { take: 6, orderBy: { createdAt: "desc" } } } });
  if (!invitation || invitation.status === "ARCHIVED") notFound();
  const design = invitation.design as InvitationDesign;
  const qr = await QRCode.toDataURL(absoluteUrl(`/invite/${invitation.slug}`));
  return (
    <main id="main" className="min-h-screen py-8" style={{ background: design.background }}>
      <section className="container grid gap-8 lg:grid-cols-[1fr_420px]">
        <article className="rounded-[2.5rem] border border-white/50 bg-white/75 p-8 text-center shadow-glow backdrop-blur">
          <Badge>{invitation.eventType}</Badge>
          <h1 className="mx-auto mt-8 max-w-3xl font-display text-6xl leading-none text-ink">{invitation.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink/70">{invitation.description}</p>
          <div className="mx-auto my-8 h-px w-32" style={{ background: design.palette[2] }} />
          <div className="grid gap-4 md:grid-cols-3"><Info icon={<CalendarDays />} label={new Intl.DateTimeFormat("en", { dateStyle: "full", timeStyle: "short" }).format(invitation.startsAt)} /><Info icon={<MapPin />} label={invitation.venueName || "Venue TBA"} /><Info icon={<PartyPopper />} label={invitation.dressCode || "Dress comfortably"} /></div>
          <div className="mt-10 flex flex-wrap justify-center gap-3"><Button>Open RSVP</Button><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(invitation.venueAddress || invitation.venueName || "")}`}><Button variant="secondary">Directions</Button></a><a href={`data:text/calendar;charset=utf8,BEGIN:VCALENDAR%0AVERSION:2.0%0ABEGIN:VEVENT%0ASUMMARY:${encodeURIComponent(invitation.title)}%0ADTSTART:${invitation.startsAt.toISOString().replace(/[-:]/g, "").split(".")[0]}Z%0AEND:VEVENT%0AEND:VCALENDAR`} download="event.ics"><Button variant="secondary">Add to calendar</Button></a></div>
        </article>
        <aside className="space-y-5">
          <Card><h2 className="text-xl font-semibold">RSVP</h2><form action={submitRsvp} className="mt-5 space-y-3"><input type="hidden" name="invitationId" value={invitation.id} /><select name="status" className="h-11 w-full rounded-2xl border border-black/10 bg-white px-4"><option value="ACCEPTED">Accept with pleasure</option><option value="MAYBE">Maybe</option><option value="DECLINED">Decline with regrets</option></select><input name="attendeeCount" type="number" min="0" max="20" defaultValue="1" className="h-11 w-full rounded-2xl border border-black/10 bg-white px-4" /><input name="mealPreference" placeholder="Meal preference" className="h-11 w-full rounded-2xl border border-black/10 bg-white px-4" /><textarea name="specialRequests" placeholder="Special requests" className="min-h-24 w-full rounded-2xl border border-black/10 bg-white px-4 py-3" /><Button className="w-full">Send RSVP</Button></form></Card>
          <Card><div className="flex items-center gap-3"><Image src={qr} alt="Invitation QR code" width={96} height={96} className="size-24 rounded-2xl bg-white p-2" unoptimized /><div><h2 className="font-semibold">Dynamic QR</h2><p className="text-sm text-ink/60">Share or scan at check-in.</p></div></div></Card>
          <Card><h2 className="flex items-center gap-2 font-semibold"><MessageCircle className="size-4" /> Guestbook</h2><div className="mt-4 space-y-3">{invitation.guestbook.length ? invitation.guestbook.map((entry: { id: string; message: string | null }) => <p key={entry.id} className="rounded-2xl bg-white/60 p-3 text-sm">{entry.message}</p>) : <p className="text-sm text-ink/60">Be the first to leave a memory.</p>}</div></Card>
          {invitation.musicUrl && <Card><h2 className="flex items-center gap-2 font-semibold"><Music2 className="size-4" /> Background music</h2><audio className="mt-4 w-full" src={invitation.musicUrl} controls /></Card>}
        </aside>
      </section>
    </main>
  );
}

function Info({ icon, label }: { icon: React.ReactNode; label: string }) { return <div className="rounded-3xl bg-white/70 p-5"><div className="mx-auto mb-3 grid size-10 place-items-center rounded-full bg-ink text-white [&_svg]:size-4">{icon}</div><p className="text-sm font-semibold text-ink/75">{label}</p></div>; }
