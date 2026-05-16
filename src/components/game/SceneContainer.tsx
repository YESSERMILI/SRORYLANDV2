"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-screen w-full flex flex-col bg-slate-950 text-white overflow-hidden", className)}>
      {/* Solaris Atmosphere Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Subtle Solar Grain */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
        
        {/* Solar Flare Gradients */}
        <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/10 blur-[200px] rounded-full" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-secondary/5 blur-[150px] rounded-full" />
        
        {/* Vertical Scanline */}
        <div className="absolute inset-0 w-full h-[2px] bg-primary/20 animate-scan opacity-20" />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        {children}
      </div>
    </div>
  );
}
