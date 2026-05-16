
"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-screen w-full flex flex-col bg-slate-950", className)}>
      {/* Grid Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 grid-bg opacity-40" />
      
      {/* Vibe Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-primary/5 blur-[120px] rounded-full opacity-20" />
        <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-secondary/5 blur-[120px] rounded-full opacity-20" />
      </div>

      <div className="relative z-10 flex flex-col flex-1 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}
