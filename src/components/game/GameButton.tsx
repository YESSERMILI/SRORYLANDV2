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
    primary: "bg-primary text-black hover:bg-white border-transparent",
    secondary: "bg-secondary text-white hover:bg-white hover:text-black border-transparent",
    outline: "bg-transparent border border-white/20 text-white hover:border-primary hover:text-black hover:bg-primary",
    black: "bg-black text-white hover:bg-primary hover:text-black border-white/10"
  };

  return (
    <button
      className={cn(
        "group relative flex items-center justify-between px-10 py-6 rounded-none font-black uppercase italic text-sm tracking-[0.2em] transition-all duration-300 active:scale-95 disabled:opacity-30 disabled:pointer-events-none border",
        variants[variant],
        glow && variant === 'primary' && "glow-primary shadow-[0_0_30px_rgba(163,255,0,0.6)]",
        glow && variant === 'secondary' && "glow-secondary shadow-[0_0_30px_rgba(168,85,247,0.6)]",
        className
      )}
      {...props}
    >
      <span className="flex-1 text-center font-impact text-xl tracking-tighter">{children}</span>
      <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-3 ml-6" />
    </button>
  );
}
