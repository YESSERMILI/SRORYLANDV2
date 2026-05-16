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
    outline: "bg-transparent border-2 border-white/20 text-white hover:border-primary hover:text-black hover:bg-primary",
    black: "bg-black text-white hover:bg-primary hover:text-black border-white/10"
  };

  return (
    <button
      className={cn(
        "group relative flex items-center justify-between px-10 py-7 rounded-none font-black uppercase italic text-sm tracking-[0.2em] transition-all duration-500 active:scale-95 disabled:opacity-30 disabled:pointer-events-none",
        variants[variant],
        glow && variant === 'primary' && "glow-primary",
        glow && variant === 'secondary' && "glow-secondary",
        className
      )}
      {...props}
    >
      <span className="flex-1 text-center font-impact text-2xl tracking-tighter uppercase">{children}</span>
      <ArrowRight className="w-8 h-8 transition-transform group-hover:translate-x-4 ml-6" />
    </button>
  );
}