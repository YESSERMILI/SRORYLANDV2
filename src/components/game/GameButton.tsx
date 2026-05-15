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
    primary: "bg-gradient-to-r from-primary to-primary/80 text-white shadow-[0_0_40px_rgba(168,85,247,0.3)]",
    secondary: "bg-gradient-to-r from-secondary to-secondary/80 text-white shadow-[0_0_40px_rgba(236,72,153,0.3)]",
    gold: "bg-gradient-to-r from-accent to-accent/80 text-black shadow-[0_0_40px_rgba(245,158,11,0.3)]",
    outline: "bg-transparent border-2 border-white/10 text-white hover:border-primary/50 hover:bg-primary/5",
    destructive: "bg-gradient-to-r from-destructive to-destructive/80 text-white shadow-[0_0_40px_rgba(220,38,38,0.3)]"
  };

  return (
    <button
      className={cn(
        "relative py-5 px-12 rounded-[2rem] font-black uppercase tracking-[0.2em] text-[11px] transition-all duration-300 active:scale-95 group overflow-hidden select-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {/* Shine Effect */}
      {glow && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
        </div>
      )}
      
      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
      
      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-3 drop-shadow-lg">
        {children}
      </span>
    </button>
  );
}