"use client";

import { ReactNode } from "react";

export function SceneContainer({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background selection:bg-primary/30 overflow-hidden">
      {/* High-Fidelity Azure Background Layers */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[10%] -left-[5%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[160px] animate-nebula" />
        <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[140px] animate-nebula [animation-delay:3s]" />
        <div className="absolute bottom-[-10%] left-[15%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[200px] animate-nebula [animation-delay:6s]" />
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 flex flex-col flex-1 min-h-screen">
        {children}
      </div>
    </div>
  );
}