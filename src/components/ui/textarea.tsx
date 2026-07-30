import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn("min-h-28 w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm outline-none transition placeholder:text-black/40 focus:border-aurora focus:ring-4 focus:ring-aurora/10 dark:border-white/10 dark:bg-white/10 dark:text-white", className)} {...props} />
));
Textarea.displayName = "Textarea";
