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
    primary: "bg-gradient-to-b from-primary to-primary/80 text-white shadow-[0_0_25px_rgba(167,139,250,0.3)] border-t border-white/20",
    secondary: "bg-gradient-to-b from-secondary to-secondary/80 text-black shadow-[0_0_25px_rgba(6,182,212,0.3)] border-t border-white/30",
    gold: "bg-gradient-to-b from-yellow-300 to-yellow-600 text-black shadow-[0_0_25px_rgba(250,204,21,0.3)] border-t border-white/40",
    outline: "bg-transparent border-2 border-primary/40 text-primary hover:bg-primary/10",
    destructive: "bg-gradient-to-b from-destructive to-destructive/80 text-white shadow-[0_0_25px_rgba(239,68,68,0.3)] border-t border-white/20"
  };

  return (
    <button
      className={cn(
        "relative py-5 px-10 rounded-[1.75rem] font-headline font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-300 active:scale-90 group overflow-hidden italic shadow-2xl",
        variants[variant],
        glow && "animate-pulse-glow",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-gradient-to-t from-white/10 to-transparent transition-transform duration-500" />
      <span className="relative z-10 flex items-center justify-center gap-3 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
        {children}
      </span>
    </button>
  );
}