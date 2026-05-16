"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-screen w-full flex flex-col bg-background text-white", className)}>
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-30%] right-[-20%] w-[100%] h-[100%] bg-primary/10 blur-[250px] rounded-full opacity-30 animate-pulse" />
        <div className="absolute bottom-[-30%] left-[-20%] w-[100%] h-[100%] bg-secondary/10 blur-[250px] rounded-full opacity-20 animate-pulse" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05]" />
      </div>

      <div className="relative z-10 flex flex-col flex-1 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}