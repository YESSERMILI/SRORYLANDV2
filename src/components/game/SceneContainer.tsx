"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-[100dvh] w-full flex flex-col bg-[#020202] text-white overflow-x-hidden", className)}>
      {/* ATMOSPHERIC LAYER */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* TECH GRID */}
        <div className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(to right, #ffffff10 1px, transparent 1px), linear-gradient(to bottom, #ffffff10 1px, transparent 1px)', 
            backgroundSize: '50px 50px' 
          }} 
        />
        
        {/* RADIAL ATMOSPHERE */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.03)_0%,transparent_80%)]" />
        
        {/* SCAN LINE */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-scan z-10" />
        
        {/* SOFT ACCENT GLOWS */}
        <div className="absolute top-[-20%] left-[-10%] w-[100vw] h-[100vw] bg-primary/2 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[90vw] h-[90vw] bg-secondary/2 blur-[130px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        {children}
      </div>
    </div>
  );
}
