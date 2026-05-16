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
    primary: "bg-primary text-slate-950",
    secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
    gold: "bg-secondary text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.2)]",
    outline: "bg-transparent border border-primary text-primary hover:bg-primary/5",
    destructive: "bg-red-500/10 border border-red-500 text-red-500"
  };

  return (
    <button
      className={cn(
        "relative py-4 px-10 rounded-none font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-200 active:scale-95 group overflow-hidden select-none italic modular-border",
        variants[variant],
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
