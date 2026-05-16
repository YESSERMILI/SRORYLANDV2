"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'black';
  showIcon?: boolean;
}

export function GameButton({ children, variant = 'primary', showIcon = true, className, ...props }: GameButtonProps) {
  const variants = {
    primary: "bg-primary text-white hover:bg-white hover:text-black",
    secondary: "bg-secondary text-black hover:bg-white",
    outline: "bg-transparent border-2 border-white/20 text-white hover:border-secondary hover:text-secondary",
    ghost: "bg-transparent text-white/40 hover:text-white",
    black: "bg-black text-white hover:bg-secondary hover:text-black"
  };

  return (
    <button
      className={cn(
        "group relative flex items-center justify-between px-8 py-5 rounded-full font-black uppercase italic text-[11px] tracking-widest transition-all duration-300 active:scale-95",
        variants[variant],
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {showIcon && <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ml-4" />}
    </button>
  );
}