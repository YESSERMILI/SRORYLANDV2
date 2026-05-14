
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
    primary: "bg-gradient-to-b from-primary to-primary/80 border-t border-white/20",
    secondary: "bg-gradient-to-b from-secondary to-secondary/80 border-t border-white/20",
    gold: "bg-gradient-to-b from-yellow-400 to-yellow-600 border-t border-white/30 text-black",
    outline: "bg-transparent border border-primary/50 text-primary hover:bg-primary/10"
  };

  return (
    <button
      className={cn(
        "relative py-3 px-6 rounded-xl font-headline font-bold uppercase tracking-widest text-sm transition-all active:scale-95 shadow-lg",
        variants[variant],
        glow && "animate-pulse-glow shadow-[0_0_20px_rgba(139,92,246,0.4)]",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-black/0 active:bg-black/20 rounded-xl transition-colors" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
