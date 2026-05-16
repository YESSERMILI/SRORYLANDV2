"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-[100dvh] w-full flex flex-col bg-[#020202] text-white overflow-x-hidden", className)}>
      {/* ATMOSPHERIC LAYER */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* REFINED TECH GRID */}
        <div className="absolute inset-0 opacity-[0.05]" 
          style={{ 
            backgroundImage: 'linear-gradient(to right, #ffffff10 1px, transparent 1px), linear-gradient(to bottom, #ffffff10 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} 
        />
        
        {/* RADIAL ATMOSPHERE */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.05)_0%,transparent_70%)]" />
        
        {/* SCAN LINE */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-scan z-10" />
        
        {/* ACCENT GLOWS */}
        <div className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-primary/5 blur-[160px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-secondary/5 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        {children}
      </div>
    </div>
  );
}
