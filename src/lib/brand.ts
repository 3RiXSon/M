export const brand = {
  name: "Vellora",
  legalName: "Vellora Invite Studio",
  tagline: "AI-crafted invitations that feel personal, cinematic, and unforgettable.",
  domain: process.env.NEXT_PUBLIC_APP_URL || "https://vellora.app",
  colors: {
    ink: "#111018",
    parchment: "#FFF9F0",
    champagne: "#F7E7CE",
    rose: "#E9A7B1",
    plum: "#4B244A",
    aurora: "#6C5CE7",
    mint: "#BFE7D5",
    gold: "#C6A15B"
  },
  typography: {
    display: "Playfair Display",
    body: "Inter"
  }
} as const;

export const eventTypes = [
  "Wedding", "Engagement", "Birthday", "Baby Shower", "Bridal Shower", "Bachelor/Bachelorette", "Anniversary",
  "Graduation", "Corporate Event", "Conference", "Meeting", "Networking", "Product Launch", "Concert", "Festival",
  "Holiday Party", "Charity Event", "Family Gathering", "Religious Celebration", "School Event", "Webinar", "Custom Event"
];

export const styles = ["Elegant", "Luxury", "Modern", "Minimal", "Corporate", "Creative", "Formal", "Vintage", "Futuristic", "Artistic"];

export const pricingPlans = [
  { name: "Free", price: 0, description: "Start beautifully", features: ["3 published invitations", "50 guests/event", "AI copy suggestions", "Basic analytics", "Vellora branding"] },
  { name: "Starter", price: 1900, description: "For personal events", features: ["Unlimited drafts", "250 guests/event", "Premium templates", "Guestbook", "Email reminders", "Custom QR codes"] },
  { name: "Pro", price: 4900, description: "For planners and teams", features: ["2,500 guests/event", "AI design assistant", "Voice invitations", "Advanced RSVP", "Custom domains", "No branding"] },
  { name: "Business", price: 14900, description: "For organizations", features: ["Team workspaces", "White-label", "Admin controls", "SAML-ready architecture", "Priority support", "Audit logs"] }
];
