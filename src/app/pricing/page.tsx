import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { pricingPlans } from "@/lib/brand";
import { currency } from "@/lib/utils";

export default function PricingPage() { return <main className="container py-8"><header className="flex items-center justify-between"><Logo /><Link href="/register"><Button>Start free</Button></Link></header><section className="py-14"><Badge>Pricing</Badge><h1 className="mt-4 font-display text-5xl">Simple plans for individuals, planners, and organizations.</h1></section><div className="grid gap-4 lg:grid-cols-4">{pricingPlans.map((plan) => <Card key={plan.name}><h2 className="text-xl font-semibold">{plan.name}</h2><p className="mt-5 font-display text-4xl">{plan.price ? currency(plan.price) : "$0"}<span className="font-sans text-sm">/mo</span></p><ul className="mt-5 space-y-2 text-sm">{plan.features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul><Link href="/register"><Button className="mt-6 w-full">Choose plan</Button></Link></Card>)}</div></main>; }
