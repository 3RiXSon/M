import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3 font-semibold", className)} aria-label="Vellora home">
      <span className="grid size-10 place-items-center rounded-2xl bg-ink text-white shadow-glow dark:bg-white dark:text-ink">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="size-6"><path fill="currentColor" d="M16 4c5.4 0 9.8 4.1 10.4 9.3.6 5.1-2.9 9.9-8.1 11.3l-1.6 3.2a.8.8 0 0 1-1.4 0l-1.6-3.2C8.5 23.2 5 18.4 5.6 13.3 6.2 8.1 10.6 4 16 4Zm0 4.6-2.1 4.3-4.8.7 3.5 3.4-.8 4.8L16 19.5l4.2 2.3-.8-4.8 3.5-3.4-4.8-.7L16 8.6Z" /></svg>
      </span>
      <span className="text-lg tracking-tight">Vellora</span>
    </Link>
  );
}
