import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const posts = ["How AI changes premium event invitations", "RSVP automation playbook for planners", "Designing accessible digital invitations", "Invitation analytics metrics that matter"];
export default function BlogPage() { return <main className="container py-8"><Logo /><section className="py-14"><Badge>Blog & SEO content</Badge><h1 className="mt-4 font-display text-5xl">Invitation growth, design, and event automation insights.</h1></section><div className="grid gap-4 md:grid-cols-2">{posts.map((post) => <Card key={post}><p className="text-sm text-aurora">Guide</p><h2 className="mt-3 text-2xl font-semibold">{post}</h2><p className="mt-3 text-ink/60 dark:text-white/60">Editorial-ready CMS structure is included in Prisma and admin routes.</p><Link className="mt-5 inline-block font-semibold text-aurora" href="/contact">Request article →</Link></Card>)}</div></main>; }
