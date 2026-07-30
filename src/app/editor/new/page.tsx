import { AppShell } from "@/components/dashboard/app-shell";
import { InvitationEditor } from "@/components/editor/invitation-editor";
import { Badge } from "@/components/ui/badge";
import { createDesign } from "@/lib/templates";

export default function NewEditorPage() {
  return <AppShell><div className="mb-6"><Badge>Professional editor</Badge><h1 className="mt-3 font-display text-4xl">Create invitation</h1><p className="text-ink/60 dark:text-white/60">Drag layers, use AI recommendations, personalize RSVP, and publish.</p></div><InvitationEditor initialDesign={createDesign("new-vellora-invitation", "Wedding", "Luxury")} /></AppShell>;
}
