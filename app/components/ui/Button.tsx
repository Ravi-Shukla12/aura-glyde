"use client";

import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-full font-body font-medium tracking-wide transition-all duration-300 ease-out disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary: "bg-charcoal text-white hover:bg-white hover:text-charcoal shadow-soft",
    outline: "border border-charcoal/30 bg-transparent text-charcoal hover:bg-charcoal hover:text-white",
    ghost: "text-charcoal/70 hover:text-charcoal hover:bg-sand/30",
  };

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-5 text-sm",
    lg: "h-12 px-8 text-base",
  };

  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props} />
  );
}
