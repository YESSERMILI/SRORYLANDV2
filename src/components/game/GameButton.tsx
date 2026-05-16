"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'black' | 'destructive';
  glow?: boolean;
}

export function GameButton({ children, variant = 'primary', glow = false, className, ...props }: GameButtonProps) {
  const variants = {
    primary: "bg-primary text-white hover:opacity-90 border-transparent shadow-[0_0_30px_rgba(139,92,246,0.3)]",
    secondary: "bg-secondary text-white hover:opacity-90 border-transparent shadow-[0_0_30px_rgba(236,72,153,0.3)]",
    accent: "bg-accent text-white hover:opacity-90 border-transparent shadow-[0_0_30px_rgba(16,185,129,0.3)]",
    outline: "bg-transparent border-2 border-white/10 text-white hover:border-primary hover:bg-primary/5",
    black: "bg-black/60 border border-white/10 text-white hover:border-primary/40",
    destructive: "bg-destructive/10 text-destructive border border-destructive/40 hover:bg-destructive/20"
  };

  return (
    <button
      className={cn(
        "group relative flex items-center justify-between px-8 py-5 rounded-[1.5rem] font-black uppercase transition-all duration-300 active:scale-95 disabled:opacity-20 disabled:pointer-events-none",
        variants[variant],
        className
      )}
      {...props}
    >
      <span className="flex-1 text-center text-xl tracking-tight leading-none">{children}</span>
      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2 ml-4" />
    </button>
  );
}