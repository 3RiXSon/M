import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-[2rem] border border-black/10 bg-white/75 p-6 shadow-card backdrop-blur dark:border-white/10 dark:bg-white/5", className)} {...props} />;
}
