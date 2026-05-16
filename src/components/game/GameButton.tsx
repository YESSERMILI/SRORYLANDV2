"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  glow?: boolean;
}

export function GameButton({ children, variant = 'primary', glow = false, className, ...props }: GameButtonProps) {
  const variants = {
    primary: "bg-secondary text-slate-950 border-none hover:bg-white hover:text-black",
    secondary: "bg-white text-black border-none hover:bg-secondary hover:text-black",
    outline: "bg-transparent border border-white/10 text-white hover:border-secondary hover:text-secondary",
    ghost: "bg-transparent text-white/30 hover:text-white"
  };

  return (
    <button
      className={cn(
        "relative py-4 px-8 font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-300 active:scale-95 group overflow-hidden italic modular-border",
        variants[variant],
        glow && "shadow-[0_0_30px_rgba(6,182,212,0.35)]",
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-4">
        {children}
      </span>
      {glow && (
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity animate-shimmer" />
      )}
    </button>
  );
}
