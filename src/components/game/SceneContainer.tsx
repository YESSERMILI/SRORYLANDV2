"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-screen w-full flex flex-col bg-background overflow-x-hidden", className)}>
      {/* Cyber Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0 grid-bg" />
      
      {/* Atmospheric Vibe */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full opacity-30" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-secondary/5 blur-[120px] rounded-full opacity-30" />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        {children}
      </div>
    </div>
  );
}
