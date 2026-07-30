import Link from "next/link";
import { BarChart3, CreditCard, LayoutDashboard, Library, LifeBuoy, Settings, Shield, Users, Wand2 } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

const nav = [
  [LayoutDashboard, "Dashboard", "/dashboard"], [Wand2, "Editor", "/editor/new"], [Library, "Templates", "/templates"], [Users, "Guests", "/guests"], [BarChart3, "Analytics", "/analytics"], [CreditCard, "Billing", "/billing"], [Settings, "Settings", "/settings"], [Shield, "Admin", "/admin"], [LifeBuoy, "Support", "/contact"]
];

export function AppShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="min-h-screen bg-parchment/70 dark:bg-ink">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-black/10 bg-white/70 p-5 backdrop-blur-xl lg:block dark:border-white/10 dark:bg-white/5">
        <Logo />
        <nav className="mt-8 space-y-1" aria-label="Workspace navigation">{nav.map(([Icon, label, href]) => <Link key={String(label)} href={String(href)} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-ink/70 transition hover:bg-ink hover:text-white dark:text-white/70 dark:hover:bg-white dark:hover:text-ink"><Icon className="size-4" />{label as string}</Link>)}</nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-black/10 bg-parchment/80 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-ink/80 lg:px-8">
          <div className="flex items-center justify-between gap-4"><div className="lg:hidden"><Logo /></div><div className="hidden w-full max-w-xl rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-ink/45 lg:block dark:border-white/10 dark:bg-white/10 dark:text-white/45">Global search: invitations, guests, templates, support tickets…</div><Link href="/settings" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-ink">Settings</Link></div>
        </header>
        <main id="main" className={cn("p-4 lg:p-8", className)}>{children}</main>
      </div>
    </div>
  );
}
