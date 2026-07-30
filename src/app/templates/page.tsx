import Link from "next/link";
import { Heart, Search, Star } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { generateTemplateCatalog, templateCategories } from "@/lib/templates";

export default async function TemplatesPage({ searchParams }: { searchParams?: Promise<{ category?: string; q?: string }> }) {
  const params = await searchParams;
  const templates = generateTemplateCatalog().filter((template) => (!params?.category || template.category === params.category) && (!params?.q || `${template.name} ${template.tags.join(" ")}`.toLowerCase().includes(params.q.toLowerCase())));
  return (
    <main id="main" className="container py-8">
      <header className="flex items-center justify-between"><Logo /><Link href="/dashboard"><Button>Dashboard</Button></Link></header>
      <section className="py-14"><Badge>Template marketplace</Badge><h1 className="mt-4 font-display text-5xl">Professionally organized templates for every event.</h1><p className="mt-4 max-w-2xl text-ink/60 dark:text-white/60">Hundreds of free, premium, community, and enterprise templates with AI-editable design systems.</p><form className="mt-8 flex max-w-xl gap-2"><Input name="q" placeholder="Search wedding, corporate, floral…" defaultValue={params?.q} /><Button><Search className="size-4" /> Search</Button></form></section>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2 no-scrollbar"><Link href="/templates"><Badge>All</Badge></Link>{templateCategories.map((category) => <Link key={category} href={`/templates?category=${encodeURIComponent(category)}`}><Badge className={params?.category === category ? "bg-ink text-white" : ""}>{category}</Badge></Link>)}</div>
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{templates.map((template) => <Card key={template.slug} className="overflow-hidden p-0"><div className="h-56 p-5" style={{ background: template.design.background as string }}><div className="grid size-full place-items-center rounded-[1.5rem] border border-white/50 bg-white/40 text-center backdrop-blur"><div><p className="text-xs font-bold uppercase tracking-[.25em]">{template.category}</p><h2 className="mt-3 font-display text-3xl">{template.name.split(" ").slice(0, 2).join(" ")}</h2></div></div></div><div className="p-5"><div className="flex items-center justify-between gap-2"><h3 className="font-semibold">{template.name}</h3><Badge>{template.tier}</Badge></div><div className="mt-3 flex items-center gap-3 text-sm text-ink/60 dark:text-white/60"><span className="flex items-center gap-1"><Star className="size-4 fill-gold text-gold" /> {template.rating}</span><span>{template.usageCount} uses</span></div><div className="mt-4 flex gap-2"><Link className="flex-1" href="/editor/new"><Button className="w-full">Use</Button></Link><Button variant="secondary" aria-label="Favorite"><Heart className="size-4" /></Button></div></div></Card>)}</section>
    </main>
  );
}
