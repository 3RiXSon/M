import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { createDesign, generateTemplateCatalog } from "../src/lib/templates";
import { slugify } from "../src/lib/utils";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Vellora123!", 12);
  const owner = await prisma.user.upsert({
    where: { email: "owner@vellora.app" },
    update: {},
    create: { email: "owner@vellora.app", name: "Vellora Owner", passwordHash, emailVerified: new Date(), onboardingDone: true }
  });
  const org = await prisma.organization.upsert({
    where: { slug: "vellora-demo" },
    update: {},
    create: { name: "Vellora Demo Studio", slug: "vellora-demo", plan: "PRO", primaryColor: "#6C5CE7" }
  });
  await prisma.membership.upsert({ where: { userId_organizationId: { userId: owner.id, organizationId: org.id } }, update: { role: "OWNER" }, create: { userId: owner.id, organizationId: org.id, role: "OWNER" } });

  for (const template of generateTemplateCatalog()) {
    await prisma.template.upsert({ where: { slug: template.slug }, update: { design: template.design, rating: template.rating, usageCount: template.usageCount }, create: { ...template, tier: template.tier as "FREE" | "PREMIUM" | "COMMUNITY" | "ENTERPRISE" } });
  }

  const design = createDesign("demo luxury wedding", "Wedding", "Luxury");
  const invitation = await prisma.invitation.upsert({
    where: { slug: "maya-karim-lumiere" },
    update: { design },
    create: {
      ownerId: owner.id,
      organizationId: org.id,
      title: "Maya & Karim",
      slug: "maya-karim-lumiere",
      eventType: "Wedding",
      description: "An intimate evening of vows, dinner, live music, and dancing under warm lights.",
      venueName: "Grand Lumière Hall",
      venueAddress: "Beirut, Lebanon",
      startsAt: new Date("2026-09-12T19:00:00Z"),
      dressCode: "Black tie optional",
      rsvpDeadline: new Date("2026-08-28T23:00:00Z"),
      status: "PUBLISHED",
      language: "en",
      design,
      aiBrief: { theme: "Mediterranean garden", mood: "romantic", colors: "champagne, rose, gold" }
    }
  });

  const guests = ["Lea Haddad", "Omar Khoury", "Nadine Saab", "Tarek Mansour", "Rana Farah"];
  for (const name of guests) {
    const key = slugify(`${name}-${invitation.slug}`);
    await prisma.guest.upsert({
      where: { personalizedUrl: key },
      update: {},
      create: { invitationId: invitation.id, organizationId: org.id, name, email: `${slugify(name)}@example.com`, groupName: "Friends", personalizedUrl: key, qrCodePayload: `vellora:${key}`, tags: ["VIP"] }
    });
  }
  await prisma.supportTicket.create({ data: { userId: owner.id, organizationId: org.id, subject: "Welcome to Vellora support", messages: [{ from: "system", body: "Your support inbox is ready." }] } }).catch(() => null);
}

main().finally(async () => prisma.$disconnect());
