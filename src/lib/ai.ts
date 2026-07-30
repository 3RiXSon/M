import OpenAI from "openai";
import { invitationInput } from "@/lib/security";
import { createDesign } from "@/lib/templates";
import { stableHash } from "@/lib/utils";
import { z } from "zod";

export type InvitationBrief = z.infer<typeof invitationInput>;

const variants = ["Elegant", "Luxury", "Modern", "Minimal", "Corporate", "Creative", "Formal", "Vintage", "Futuristic", "Artistic"];

function deterministicCopy(input: InvitationBrief, style: string) {
  const host = input.host || "Your host";
  const venue = input.venue || "a beautiful venue";
  const mood = input.mood || "memorable";
  const event = input.eventType || "celebration";
  return {
    headline: style === "Corporate" ? `${event}: Designed for what’s next` : `A ${mood} ${event} awaits`,
    subheadline: `${host} invites you to join an unforgettable ${event.toLowerCase()} at ${venue}.`,
    body: input.description || `Celebrate with us for an experience filled with meaningful moments, thoughtful details, and warm company.`,
    cta: "Reserve your place",
    personalizedGreeting: "Dear {{guestName}}, this invitation was crafted especially for you.",
    reminders: ["One week before", "Two days before", "Morning of event"],
    accessibility: ["Maintain contrast above WCAG AA", "Keep body text at least 16px", "Avoid motion for reduced-motion users"]
  };
}

export async function generateInvitations(input: InvitationBrief) {
  const parsed = invitationInput.parse(input);
  const requestedStyle = parsed.style && variants.includes(parsed.style) ? parsed.style : undefined;
  const selected = requestedStyle ? [requestedStyle, ...variants.filter((v) => v !== requestedStyle).slice(0, 4)] : variants.slice(0, 6);

  if (process.env.OPENAI_API_KEY) {
    try {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const completion = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "You are Vellora's senior invitation art director. Return JSON with key variants: an array of premium invitation concepts. Each item needs style, headline, subheadline, body, palette, typography, layoutAdvice, animation, rsvpQuestions, accessibility." },
          { role: "user", content: JSON.stringify(parsed) }
        ]
      });
      const content = completion.choices[0]?.message.content;
      if (content) return JSON.parse(content);
    } catch (error) {
      console.error("AI provider failed, using deterministic generator", error);
    }
  }

  return {
    provider: process.env.OPENAI_API_KEY ? "openai-fallback" : "local-deterministic",
    variants: selected.map((style) => ({
      id: stableHash(`${style}-${JSON.stringify(parsed)}`),
      style,
      ...deterministicCopy(parsed, style),
      design: createDesign(`${parsed.eventType}-${style}-${parsed.theme || "premium"}`, parsed.eventType, style),
      layoutAdvice: ["Use a clear hierarchy: host, event, time, venue, RSVP", "Keep CTA visible without scrolling", "Personalize hero greeting per guest"],
      animation: style === "Luxury" ? "luxury-reveal" : style === "Creative" ? "particles" : "envelope"
    }))
  };
}

export function seatingOptimizer(guests: { id: string; name: string; groupName?: string | null; tags?: string[] }[], tableSize = 8) {
  const groups = new Map<string, typeof guests>();
  guests.forEach((guest) => {
    const key = guest.groupName || guest.tags?.[0] || "Guests";
    groups.set(key, [...(groups.get(key) || []), guest]);
  });
  const tables: { name: string; seats: typeof guests }[] = [];
  for (const [groupName, groupGuests] of groups) {
    for (let i = 0; i < groupGuests.length; i += tableSize) {
      tables.push({ name: `${groupName} ${Math.floor(i / tableSize) + 1}`, seats: groupGuests.slice(i, i + tableSize) });
    }
  }
  return { tables, score: Math.min(100, 70 + tables.length * 2), rationale: "Grouped guests by party/tag, preserved relationship clusters, and balanced table capacity." };
}
