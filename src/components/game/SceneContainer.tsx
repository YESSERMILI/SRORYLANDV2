"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SceneContainer({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-0">
        <div className="absolute inset-0 bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className={cn("relative z-10 flex flex-col flex-1", className)}>
        {children}
      </div>
    </div>
  );
}
