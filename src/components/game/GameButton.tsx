"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'black';
  glow?: boolean;
}

export function GameButton({ children, variant = 'primary', glow = false, className, ...props }: GameButtonProps) {
  const variants = {
    primary: "bg-primary text-black hover:bg-white border-transparent shadow-[0_15px_30px_rgba(163,255,0,0.2)]",
    secondary: "bg-secondary text-white hover:bg-white hover:text-black border-transparent shadow-[0_15px_30px_rgba(168,85,247,0.2)]",
    outline: "bg-transparent border-4 border-white/20 text-white hover:border-primary hover:text-black hover:bg-primary",
    black: "bg-black text-white hover:bg-primary hover:text-black border-2 border-white/10"
  };

  return (
    <button
      className={cn(
        "group relative flex items-center justify-between px-12 py-8 rounded-none font-black uppercase italic text-lg tracking-[0.3em] transition-all duration-500 active:scale-95 disabled:opacity-20 disabled:pointer-events-none",
        variants[variant],
        glow && variant === 'primary' && "glow-primary",
        glow && variant === 'secondary' && "glow-secondary",
        className
      )}
      {...props}
    >
      <span className="flex-1 text-center font-impact text-4xl tracking-tighter uppercase leading-none">{children}</span>
      <ArrowRight className="w-10 h-10 transition-transform group-hover:translate-x-6 ml-8" />
    </button>
  );
}