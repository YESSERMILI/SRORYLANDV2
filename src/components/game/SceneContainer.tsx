"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-[100dvh] w-full flex flex-col bg-[#050505] text-white overflow-x-hidden", className)}>
      {/* ATMOSPHERIC TECH LAYER */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* SUBTLE GRID */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #E6FF00 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        
        {/* SCAN LINE */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-scan z-10" />
        
        {/* AMBIENT GLOWS */}
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-primary/5 blur-[180px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-secondary/5 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        {children}
      </div>
    </div>
  );
}
