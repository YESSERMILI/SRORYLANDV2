"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background overflow-x-hidden">
      {/* Subtle Background Textures */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
        <div className="absolute top-0 -left-1/4 w-full h-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.05)_0,transparent_70%)]" />
        <div className="absolute bottom-0 -right-1/4 w-full h-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.03)_0,transparent_70%)]" />
      </div>

      <div className={cn("relative z-10 flex flex-col flex-1", className)}>
        {children}
      </div>
    </div>
  );
}