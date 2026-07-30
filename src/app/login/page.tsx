import Link from "next/link";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { Github, Mail } from "lucide-react";
import { signIn } from "@/auth";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

async function login(formData: FormData) {
  "use server";
  try {
    await signIn("credentials", { email: formData.get("email"), password: formData.get("password"), redirectTo: "/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) redirect("/login?error=credentials");
    throw error;
  }
}

async function oauth(provider: string) {
  "use server";
  await signIn(provider, { redirectTo: "/dashboard" });
}

export default async function LoginPage({ searchParams }: { searchParams?: Promise<{ error?: string; registered?: string }> }) {
  const params = await searchParams;
  const googleConfigured = Boolean(process.env.AUTH_GOOGLE_ID);
  const githubConfigured = Boolean(process.env.AUTH_GITHUB_ID);
  return (
    <main className="container grid min-h-screen place-items-center py-12">
      <Card className="w-full max-w-md">
        <Logo />
        <h1 className="mt-8 font-display text-4xl">Welcome back</h1>
        <p className="mt-2 text-sm text-ink/60 dark:text-white/60">Sign in with email, OAuth, or magic-link configuration.</p>
        {params?.registered && <p className="mt-4 rounded-2xl bg-mint/40 p-3 text-sm font-medium">Account created. Please sign in.</p>}
        {params?.error && <p className="mt-4 rounded-2xl bg-red-100 p-3 text-sm font-medium text-red-800">Could not sign in. Check your credentials.</p>}
        <form action={login} className="mt-8 space-y-4">
          <label className="block text-sm font-semibold">Email<Input name="email" type="email" className="mt-2" required autoComplete="email" /></label>
          <label className="block text-sm font-semibold">Password<Input name="password" type="password" className="mt-2" required autoComplete="current-password" /></label>
          <Button className="w-full" size="lg">Sign in</Button>
        </form>
        <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-ink/40"><span className="h-px flex-1 bg-black/10" /> or <span className="h-px flex-1 bg-black/10" /></div>
        <div className="grid gap-2">
          <form action={oauth.bind(null, "google")}><Button className="w-full" type="submit" variant="secondary" disabled={!googleConfigured}><Mail className="size-4" /> Google {googleConfigured ? "" : "(set env)"}</Button></form>
          <form action={oauth.bind(null, "github")}><Button className="w-full" type="submit" variant="secondary" disabled={!githubConfigured}><Github className="size-4" /> GitHub {githubConfigured ? "" : "(set env)"}</Button></form>
        </div>
        <p className="mt-6 text-center text-sm text-ink/60 dark:text-white/60">New here? <Link className="font-semibold text-aurora" href="/register">Create account</Link></p>
      </Card>
    </main>
  );
}
