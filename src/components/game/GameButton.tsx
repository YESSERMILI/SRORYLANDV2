"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'destructive';
  glow?: boolean;
}

export function GameButton({ children, variant = 'primary', glow = false, className, ...props }: GameButtonProps) {
  const variants = {
    primary: "bg-secondary text-slate-950 border-none",
    secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
    gold: "bg-yellow-400 text-black border-none",
    outline: "bg-transparent border border-secondary text-secondary hover:bg-secondary/5",
    destructive: "bg-destructive/10 border border-destructive text-destructive"
  };

  return (
    <button
      className={cn(
        "relative py-4 px-10 rounded-none font-black uppercase tracking-[0.2em] text-[11px] lg:text-xs transition-all duration-200 active:scale-95 group overflow-hidden select-none italic modular-border",
        variants[variant],
        glow && "shadow-[0_0_30px_rgba(6,182,212,0.3)]",
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-3">
        {children}
      </span>
    </button>
  );
}
