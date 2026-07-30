import { slugify } from "@/lib/utils";

export type InvitationElement = {
  id: string;
  type: "text" | "shape" | "image" | "qr" | "button" | "timeline";
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  locked?: boolean;
  style: Record<string, string | number | boolean>;
  content?: string;
};

export type InvitationDesign = {
  format: "story" | "square" | "portrait" | "website";
  palette: string[];
  background: string;
  typography: { heading: string; body: string };
  animation: "envelope" | "confetti" | "particles" | "fade" | "luxury-reveal";
  elements: InvitationElement[];
  rsvpQuestions: { id: string; label: string; type: "text" | "select" | "boolean"; options?: string[]; required?: boolean }[];
  interactive: { countdown: boolean; guestbook: boolean; maps: boolean; calendar: boolean; music: boolean };
};

const palettes = [
  ["#111018", "#FFF9F0", "#C6A15B", "#E9A7B1"],
  ["#0F172A", "#E0F2FE", "#38BDF8", "#818CF8"],
  ["#2D1B2F", "#FFF1F7", "#D946EF", "#F0ABFC"],
  ["#17201B", "#F7F3E8", "#BFE7D5", "#7C9A72"],
  ["#1E1B16", "#FAF7EF", "#D8B66C", "#8A7043"]
];

export function createDesign(seed: string, category = "Wedding", style = "Elegant"): InvitationDesign {
  const hash = [...seed].reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const palette = palettes[hash % palettes.length];
  const isBusiness = /conference|business|corporate|meeting|launch/i.test(category);
  return {
    format: isBusiness ? "website" : "portrait",
    palette,
    background: `radial-gradient(circle at 20% 10%, ${palette[2]}33, transparent 34%), linear-gradient(145deg, ${palette[1]}, #ffffff)`,
    typography: { heading: isBusiness ? "Inter" : "Playfair Display", body: "Inter" },
    animation: (["envelope", "confetti", "particles", "fade", "luxury-reveal"] as const)[hash % 5],
    elements: [
      { id: "eyebrow", type: "text", label: "Eyebrow", x: 80, y: 72, width: 420, height: 28, content: category.toUpperCase(), style: { fontSize: 14, letterSpacing: 4, color: palette[3], fontWeight: 700, textAlign: "center" } },
      { id: "title", type: "text", label: "Title", x: 58, y: 132, width: 464, height: 122, content: `You're invited`, style: { fontSize: isBusiness ? 56 : 68, lineHeight: 1.02, color: palette[0], fontFamily: isBusiness ? "Inter" : "Playfair Display", textAlign: "center" } },
      { id: "ornament", type: "shape", label: "Ornament", x: 216, y: 282, width: 148, height: 2, style: { background: palette[2], borderRadius: 999 } },
      { id: "details", type: "text", label: "Details", x: 86, y: 328, width: 408, height: 140, content: "Saturday, 7:00 PM\nGrand Lumière Hall\nBlack tie optional", style: { fontSize: 20, lineHeight: 1.8, color: palette[0], textAlign: "center" } },
      { id: "cta", type: "button", label: "RSVP button", x: 190, y: 514, width: 200, height: 58, content: "RSVP", style: { background: palette[0], color: palette[1], borderRadius: 999, fontWeight: 700 } },
      { id: "qr", type: "qr", label: "Dynamic QR", x: 246, y: 626, width: 88, height: 88, content: "QR", style: { background: "#ffffff", color: palette[0], borderRadius: 16 } }
    ],
    rsvpQuestions: [
      { id: "meal", label: "Meal preference", type: "select", options: ["Standard", "Vegetarian", "Vegan", "Halal", "Kosher"] },
      { id: "song", label: "Song request", type: "text" },
      { id: "transport", label: "Need transportation assistance?", type: "boolean" }
    ],
    interactive: { countdown: true, guestbook: true, maps: true, calendar: true, music: !isBusiness }
  };
}

export const templateCategories = [
  "Weddings", "Conferences", "Business", "Birthday", "Graduation", "Holidays", "Religious Events", "Networking", "Luxury", "Minimal", "Floral", "Modern", "Classic", "Corporate", "Seasonal"
];

export function generateTemplateCatalog() {
  const styles = ["Opal", "Noir", "Aurora", "Botanical", "Celestial", "Editorial", "Velvet", "Pearl", "Chrome", "Linen", "Marble", "Sunset", "Garden", "Monogram", "Minimal"];
  const templates = [];
  for (const category of templateCategories) {
    for (let i = 0; i < 14; i++) {
      const name = `${styles[i % styles.length]} ${category.replace(/s$/, "")} ${i + 1}`;
      templates.push({
        name,
        slug: slugify(`${category}-${name}`),
        category,
        tags: [category, styles[i % styles.length], i % 2 ? "Premium" : "AI-ready", i % 3 ? "Animated" : "Minimal"],
        tier: i % 5 === 0 ? "PREMIUM" : i % 7 === 0 ? "COMMUNITY" : "FREE",
        rating: Number((4.6 + ((i % 4) * 0.1)).toFixed(1)),
        usageCount: 75 + i * 31,
        design: createDesign(name, category, styles[i % styles.length])
      });
    }
  }
  return templates;
}
