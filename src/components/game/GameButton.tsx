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
    primary: "bg-primary text-black shadow-[0_0_30px_rgba(16,185,129,0.3)]",
    secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
    gold: "bg-yellow-400 text-black shadow-[0_0_30px_rgba(250,204,21,0.3)]",
    outline: "bg-transparent border border-primary/40 text-primary hover:bg-primary/10",
    destructive: "bg-destructive text-white shadow-[0_0_30px_rgba(220,38,38,0.3)]"
  };

  return (
    <button
      className={cn(
        "relative py-4 px-10 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all duration-300 active:scale-95 group overflow-hidden select-none italic",
        variants[variant],
        className
      )}
      {...props}
    >
      {/* Shine Effect */}
      {glow && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
        </div>
      )}
      
      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}