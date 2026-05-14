"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'outline';
  glow?: boolean;
}

export function GameButton({ children, variant = 'primary', glow = false, className, ...props }: GameButtonProps) {
  const variants = {
    primary: "bg-gradient-to-b from-primary to-primary/70 text-white shadow-[0_0_20px_rgba(167,139,250,0.3)]",
    secondary: "bg-gradient-to-b from-secondary to-secondary/70 text-black shadow-[0_0_20px_rgba(6,182,212,0.3)]",
    gold: "bg-gradient-to-b from-yellow-300 to-yellow-600 text-black shadow-[0_0_20px_rgba(250,204,21,0.3)]",
    outline: "bg-transparent border-2 border-primary/50 text-primary hover:bg-primary/10"
  };

  return (
    <button
      className={cn(
        "relative py-4 px-8 rounded-2xl font-headline font-black uppercase tracking-[0.15em] text-xs transition-all active:scale-95 group overflow-hidden",
        variants[variant],
        glow && "animate-pulse-glow",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-gradient-to-t from-white/10 to-transparent transition-transform duration-500" />
      <span className="relative z-10 flex items-center justify-center gap-3 drop-shadow-md">
        {children}
      </span>
    </button>
  );
}