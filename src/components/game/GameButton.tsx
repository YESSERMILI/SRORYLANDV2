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
    primary: "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(0,242,255,0.2)]",
    secondary: "bg-secondary text-secondary-foreground shadow-[0_0_20px_rgba(139,92,246,0.2)]",
    gold: "bg-yellow-400 text-black shadow-[0_0_20px_rgba(250,204,21,0.2)]",
    outline: "bg-transparent border-2 border-primary/40 text-primary hover:bg-primary/5",
    destructive: "bg-destructive text-destructive-foreground shadow-[0_0_20px_rgba(239,68,68,0.2)]"
  };

  return (
    <button
      className={cn(
        "relative py-4 px-8 rounded-full font-headline font-black uppercase tracking-[0.15em] text-[11px] transition-all duration-200 active:scale-95 group overflow-hidden italic select-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {/* Premium Shine Overlay */}
      {glow && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer" />
        </div>
      )}
      
      {/* Interaction Layer */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-200" />
      
      {/* Content Layer */}
      <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-sm">
        {children}
      </span>
    </button>
  );
}
