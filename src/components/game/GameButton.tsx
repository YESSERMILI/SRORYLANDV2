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
    primary: "bg-primary text-primary-foreground shadow-[0_0_30px_rgba(34,197,94,0.3)]",
    secondary: "bg-secondary text-secondary-foreground shadow-[0_0_30px_rgba(20,184,166,0.3)]",
    gold: "bg-amber-500 text-black shadow-[0_0_30px_rgba(245,158,11,0.3)]",
    outline: "bg-transparent border-2 border-primary/40 text-primary hover:bg-primary/5",
    destructive: "bg-destructive text-white shadow-[0_0_30px_rgba(220,38,38,0.3)]"
  };

  return (
    <button
      className={cn(
        "relative py-4 px-10 rounded-2xl font-headline font-black uppercase tracking-[0.15em] text-[12px] transition-all duration-300 active:scale-95 group overflow-hidden italic select-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {/* Tactical Sweep Glow */}
      {glow && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
        </div>
      )}
      
      {/* Interaction Layer */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
      
      {/* Content Layer */}
      <span className="relative z-10 flex items-center justify-center gap-3 drop-shadow-md">
        {children}
      </span>
    </button>
  );
}