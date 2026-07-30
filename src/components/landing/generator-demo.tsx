"use client";

import { useState, useTransition } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

type Variant = { id: string; style: string; headline: string; subheadline: string; body: string; design: { palette: string[]; animation: string } };

export function GeneratorDemo() {
  const [variants, setVariants] = useState<Variant[]>([]);
  const [isPending, startTransition] = useTransition();

  async function onSubmit(formData: FormData) {
    startTransition(async () => {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData))
      });
      const data = await response.json();
      setVariants(data.variants || []);
    });
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
      <form action={onSubmit} className="rounded-[2rem] border border-black/10 bg-white/80 p-5 shadow-card dark:border-white/10 dark:bg-white/5">
        <div className="mb-4 flex items-center gap-2"><Sparkles className="size-5 text-aurora" /><h3 className="font-semibold">Generate a premium invitation</h3></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input name="eventType" defaultValue="Wedding" aria-label="Event type" />
          <Input name="theme" defaultValue="Mediterranean garden" aria-label="Theme" />
          <Input name="date" type="date" defaultValue="2026-09-12" aria-label="Date" />
          <Input name="time" defaultValue="19:00" aria-label="Time" />
          <Input name="venue" defaultValue="Grand Lumière Hall" aria-label="Venue" />
          <Input name="style" defaultValue="Luxury" aria-label="Style" />
          <Input name="host" defaultValue="Maya & Karim" aria-label="Host" />
          <Input name="language" defaultValue="en" aria-label="Language" />
        </div>
        <Textarea name="description" className="mt-3" defaultValue="An intimate evening of vows, dinner, live music, and dancing under warm lights." aria-label="Description" />
        <Button className="mt-4 w-full" size="lg" disabled={isPending}>{isPending ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />} Create AI concepts</Button>
      </form>
      <div className="grid gap-4">
        {(variants.length ? variants : seedVariants).slice(0, 3).map((variant) => (
          <article key={variant.id} className="overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-card dark:border-white/10 dark:bg-white/5">
            <div className="h-2" style={{ background: `linear-gradient(90deg, ${variant.design.palette.join(",")})` }} />
            <div className="p-5">
              <div className="mb-3 flex flex-wrap items-center gap-2"><Badge>{variant.style}</Badge><Badge>{variant.design.animation}</Badge><Badge>WCAG-aware</Badge></div>
              <h4 className="font-display text-3xl text-ink dark:text-white">{variant.headline}</h4>
              <p className="mt-2 font-medium text-ink/75 dark:text-white/75">{variant.subheadline}</p>
              <p className="mt-3 text-sm text-ink/60 dark:text-white/60">{variant.body}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const seedVariants: Variant[] = [
  { id: "seed-1", style: "Luxury", headline: "A luminous evening awaits", subheadline: "Maya & Karim invite you to a garden celebration at Grand Lumière Hall.", body: "A polished interactive invitation with envelope reveal, personal greeting, RSVP, calendar, maps, and guestbook.", design: { palette: ["#111018", "#FFF9F0", "#C6A15B", "#E9A7B1"], animation: "luxury-reveal" } },
  { id: "seed-2", style: "Modern", headline: "A celebration, beautifully orchestrated", subheadline: "Designed for mobile sharing, QR check-in, and smart reminders.", body: "AI recommends layouts, typography, accessibility improvements, and guest-specific details.", design: { palette: ["#0F172A", "#E0F2FE", "#38BDF8", "#818CF8"], animation: "particles" } }
];
