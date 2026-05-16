"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'black';
  showIcon?: boolean;
}

export function GameButton({ children, variant = 'primary', showIcon = true, className, ...props }: GameButtonProps) {
  const variants = {
    primary: "bg-primary text-white hover:bg-white hover:text-black border-transparent",
    secondary: "bg-secondary text-black hover:bg-white glow-secondary border-transparent",
    outline: "bg-transparent border border-white/20 text-white hover:border-secondary hover:text-secondary",
    ghost: "bg-transparent text-white/40 hover:text-white border-transparent",
    black: "bg-black text-white hover:bg-secondary hover:text-black border-white/10"
  };

  return (
    <button
      className={cn(
        "group relative flex items-center justify-between px-8 py-4 rounded-none font-black uppercase italic text-xs tracking-[0.2em] transition-all duration-300 active:scale-95 disabled:opacity-30 disabled:pointer-events-none border",
        variants[variant],
        className
      )}
      {...props}
    >
      <span className="flex-1 text-center">{children}</span>
      {showIcon && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 ml-4" />}
    </button>
  );
}