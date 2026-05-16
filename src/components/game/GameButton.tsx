"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'black';
  showIcon?: boolean;
  glow?: boolean;
}

export function GameButton({ children, variant = 'primary', showIcon = true, glow = false, className, ...props }: GameButtonProps) {
  const variants = {
    primary: "bg-primary text-white hover:bg-white hover:text-black",
    secondary: "bg-secondary text-black hover:bg-white shadow-[0_0_40px_rgba(163,255,0,0.3)]",
    outline: "bg-transparent border-4 border-white/10 text-white hover:border-secondary hover:text-secondary",
    ghost: "bg-transparent text-white/40 hover:text-white",
    black: "bg-black text-white hover:bg-secondary hover:text-black"
  };

  return (
    <button
      className={cn(
        "group relative flex items-center justify-between px-8 py-5 rounded-full font-black uppercase italic text-sm tracking-widest transition-all duration-300 active:scale-95 disabled:opacity-30 disabled:pointer-events-none shadow-xl",
        variants[variant],
        glow && variant === 'secondary' && "glow-secondary",
        glow && variant === 'primary' && "glow-primary",
        className
      )}
      {...props}
    >
      <span className="flex-1 text-center">{children}</span>
      {showIcon && <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ml-4" />}
    </button>
  );
}