"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-screen w-full flex flex-col bg-zinc-950 text-white overflow-hidden", className)}>
      {/* HUD Atmosphere Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        {/* Dynamic Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] opacity-20" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[150px] opacity-10" />
        
        {/* Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[100] pointer-events-none bg-[size:100%_4px,3px_100%]" />
        <div className="absolute inset-0 w-full h-full bg-primary/5 opacity-[0.03] animate-scan" style={{ height: '200%' }} />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        {children}
      </div>
    </div>
  );
}