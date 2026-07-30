import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  const body = await request.text();
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET); } catch { return NextResponse.json({ error: "Invalid signature" }, { status: 400 }); }
  if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.created") {
    const sub = event.data.object as Stripe.Subscription;
    const org = await prisma.organization.findFirst({ where: { stripeCustomerId: String(sub.customer) } });
    if (org) await prisma.subscription.upsert({ where: { stripeSubId: sub.id }, update: { status: sub.status, currentPeriodStart: new Date((sub as unknown as { current_period_start: number }).current_period_start * 1000), currentPeriodEnd: new Date((sub as unknown as { current_period_end: number }).current_period_end * 1000) }, create: { organizationId: org.id, stripeSubId: sub.id, plan: "PRO", status: sub.status } });
  }
  if (event.type === "invoice.paid") {
    const invoice = event.data.object as Stripe.Invoice;
    const org = await prisma.organization.findFirst({ where: { stripeCustomerId: String(invoice.customer) } });
    if (org) await prisma.invoice.create({ data: { organizationId: org.id, stripeInvoiceId: invoice.id, amountCents: invoice.amount_paid, currency: invoice.currency, status: invoice.status || "paid", hostedUrl: invoice.hosted_invoice_url || undefined } }).catch(() => null);
  }
  return NextResponse.json({ received: true });
}
