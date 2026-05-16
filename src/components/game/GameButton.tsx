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
    primary: "bg-primary text-white hover:bg-white hover:text-black shadow-[0_0_40px_rgba(168,85,247,0.3)]",
    secondary: "bg-secondary text-black hover:bg-white shadow-[0_0_40px_rgba(132,204,22,0.3)]",
    outline: "bg-transparent border-4 border-white/20 text-white hover:border-secondary hover:text-secondary",
    ghost: "bg-transparent text-white/40 hover:text-white",
    black: "bg-black text-white hover:bg-secondary hover:text-black"
  };

  return (
    <button
      className={cn(
        "group relative flex items-center justify-between px-10 py-6 rounded-full font-black uppercase italic text-xs tracking-[0.2em] transition-all duration-300 active:scale-95",
        variants[variant],
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {showIcon && <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ml-6" />}
    </button>
  );
}