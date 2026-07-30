import { notFound } from "next/navigation";
import { AppShell } from "@/components/dashboard/app-shell";
import { InvitationEditor } from "@/components/editor/invitation-editor";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/prisma";
import type { InvitationDesign } from "@/lib/templates";

export default async function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const invitation = await prisma.invitation.findUnique({ where: { id } });
  if (!invitation) notFound();
  return <AppShell><div className="mb-6"><Badge>{invitation.status}</Badge><h1 className="mt-3 font-display text-4xl">{invitation.title}</h1></div><InvitationEditor initialDesign={invitation.design as InvitationDesign} /></AppShell>;
}
