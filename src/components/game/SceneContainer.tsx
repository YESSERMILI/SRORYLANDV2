"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-screen w-full flex flex-col bg-slate-950 text-white", className)}>
      {/* Grid Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 grid-bg opacity-20" />
      
      {/* Glow Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-primary/10 blur-[200px] rounded-full opacity-20" />
        <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-secondary/10 blur-[200px] rounded-full opacity-20" />
      </div>

      {/* Technical Scanlines */}
      <div className="fixed inset-0 pointer-events-none z-50 terminal-scanline opacity-[0.03]" />

      <div className="relative z-10 flex flex-col flex-1 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}
