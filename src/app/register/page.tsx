import Link from "next/link";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

const schema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8) });

async function register(formData: FormData) {
  "use server";
  const parsed = schema.parse(Object.fromEntries(formData));
  const passwordHash = await bcrypt.hash(parsed.password, 12);
  const user = await prisma.user.create({ data: { name: parsed.name, email: parsed.email.toLowerCase(), passwordHash, emailVerified: new Date() } });
  const org = await prisma.organization.create({ data: { name: `${parsed.name}'s Workspace`, slug: `${slugify(parsed.name)}-${user.id.slice(-5)}` } });
  await prisma.membership.create({ data: { userId: user.id, organizationId: org.id, role: "OWNER" } });
  await prisma.auditLog.create({ data: { userId: user.id, organizationId: org.id, action: "user.register", target: "user" } });
  redirect("/login?registered=1");
}

export default function RegisterPage() {
  return (
    <main className="container grid min-h-screen place-items-center py-12">
      <Card className="w-full max-w-md">
        <Logo />
        <h1 className="mt-8 font-display text-4xl">Create your Vellora workspace</h1>
        <p className="mt-2 text-sm text-ink/60 dark:text-white/60">Start free. Connect payments, AI, email, and storage when ready.</p>
        <form action={register} className="mt-8 space-y-4">
          <label className="block text-sm font-semibold">Name<Input name="name" className="mt-2" required autoComplete="name" /></label>
          <label className="block text-sm font-semibold">Email<Input name="email" type="email" className="mt-2" required autoComplete="email" /></label>
          <label className="block text-sm font-semibold">Password<Input name="password" type="password" className="mt-2" required minLength={8} autoComplete="new-password" /></label>
          <Button className="w-full" size="lg">Create account</Button>
        </form>
        <p className="mt-6 text-center text-sm text-ink/60 dark:text-white/60">Already have an account? <Link className="font-semibold text-aurora" href="/login">Sign in</Link></p>
      </Card>
    </main>
  );
}
