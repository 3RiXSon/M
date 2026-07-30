import { CreditCard, Receipt, Tags } from "lucide-react";
import { AppShell } from "@/components/dashboard/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pricingPlans } from "@/lib/brand";

export default function BillingPage() { return <AppShell><Badge>Billing</Badge><h1 className="mt-3 font-display text-4xl">Subscriptions, coupons, invoices, and taxes</h1><div className="mt-8 grid gap-4 lg:grid-cols-3"><Card><CreditCard className="mb-4 size-5 text-aurora" /><h2 className="font-semibold">Stripe-ready checkout</h2><p className="mt-2 text-sm text-ink/60 dark:text-white/60">Set STRIPE_SECRET_KEY and price IDs to enable hosted checkout and billing portal.</p><Button className="mt-5">Connect Stripe</Button></Card><Card><Tags className="mb-4 size-5 text-aurora" /><h2 className="font-semibold">Coupons & referrals</h2><p className="mt-2 text-sm">Models and admin workflows included.</p></Card><Card><Receipt className="mb-4 size-5 text-aurora" /><h2 className="font-semibold">Invoices & taxes</h2><p className="mt-2 text-sm">Stripe Tax-compatible fields and documentation.</p></Card></div><div className="mt-8 grid gap-4 md:grid-cols-4">{pricingPlans.map((p) => <Card key={p.name}><h3 className="font-semibold">{p.name}</h3><p className="mt-2 text-sm text-ink/60 dark:text-white/60">{p.features.length} entitlements</p></Card>)}</div></AppShell>; }
