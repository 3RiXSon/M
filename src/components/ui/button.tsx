import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-ink text-white shadow-glow hover:-translate-y-0.5 hover:bg-plum focus-visible:outline-aurora dark:bg-white dark:text-ink",
        secondary: "bg-white/80 text-ink ring-1 ring-black/10 hover:bg-white dark:bg-white/10 dark:text-white dark:ring-white/10",
        ghost: "text-ink hover:bg-black/5 dark:text-white dark:hover:bg-white/10",
        gold: "bg-gold text-ink hover:brightness-105"
      },
      size: { sm: "h-9 px-4", md: "h-11 px-5", lg: "h-14 px-7 text-base" }
    },
    defaultVariants: { variant: "primary", size: "md" }
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { buttonVariants };
