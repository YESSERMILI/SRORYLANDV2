"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={cn("relative min-h-screen w-full flex flex-col bg-slate-950 overflow-x-hidden", className)}>
      {/* Subtle Depth Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.05)_0,transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_80%,rgba(45,212,191,0.03)_0,transparent_50%)]" />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        {children}
      </div>
    </div>
  );
}