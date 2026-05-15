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
    primary: "bg-primary text-black shadow-2xl glow-sm",
    secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
    gold: "bg-primary text-black shadow-2xl glow-md",
    outline: "bg-transparent border-2 border-primary/40 text-primary hover:bg-primary/5 hover:border-primary",
    destructive: "bg-red-500 text-white shadow-2xl"
  };

  return (
    <button
      className={cn(
        "relative py-5 px-12 rounded-[1.25rem] font-black uppercase tracking-[0.2em] text-xs transition-all duration-300 active:scale-95 group overflow-hidden select-none italic",
        variants[variant],
        className
      )}
      {...props}
    >
      {/* Dynamic Shine Effect */}
      {glow && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
        </div>
      )}
      
      {/* Button Label */}
      <span className="relative z-10 flex items-center justify-center gap-3">
        {children}
      </span>
    </button>
  );
}