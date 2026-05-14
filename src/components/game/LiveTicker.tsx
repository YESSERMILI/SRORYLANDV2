
"use client";

import { Terminal } from "lucide-react";

export function LiveTicker() {
  return (
    <div className="h-6 w-full bg-primary/10 border-y border-primary/20 overflow-hidden flex items-center relative z-20">
      <div className="flex items-center gap-4 shrink-0 px-4 border-r border-primary/20 bg-primary/20 h-full">
        <Terminal className="w-3 h-3 text-primary" />
        <span className="text-[8px] font-black italic uppercase tracking-[0.2em] text-primary">Live_Feed</span>
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="whitespace-nowrap flex animate-[ticker_30s_linear_infinite] gap-12 items-center">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              <span className="text-[9px] font-bold italic text-white/30 uppercase tracking-widest">Sector_7 Raid active in 02:45</span>
              <span className="text-[9px] font-bold italic text-primary/60 uppercase tracking-widest">Global accuracy peak: 94%</span>
              <span className="text-[9px] font-bold italic text-white/30 uppercase tracking-widest">New Legendary Reward detected in Vault</span>
              <span className="text-[9px] font-bold italic text-secondary/60 uppercase tracking-widest">Duel Arena synchronization complete</span>
            </div>
          ))}
        </div>
      </div>
      <style jsx global>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
