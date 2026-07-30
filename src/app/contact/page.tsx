import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() { return <main className="container grid min-h-screen place-items-center py-12"><Card className="w-full max-w-2xl"><Logo /><h1 className="mt-8 font-display text-4xl">Contact Vellora</h1><p className="mt-2 text-ink/60 dark:text-white/60">Support tickets, sales requests, and abuse reports flow into the admin-ready support model.</p><form className="mt-8 space-y-4"><Input placeholder="Name" /><Input type="email" placeholder="Email" /><Input placeholder="Subject" /><Textarea placeholder="How can we help?" /><Button>Send message</Button></form></Card></main>; }
