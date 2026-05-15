"use client";

import { Info } from "lucide-react";

export function LiveTicker() {
  return (
    <div className="h-7 w-full bg-primary/5 border-y border-white/5 overflow-hidden flex items-center relative z-20">
      <div className="flex items-center gap-3 shrink-0 px-4 border-r border-white/5 bg-white/5 h-full">
        <Info className="w-3 h-3 text-primary" />
        <span className="text-[8px] font-bold uppercase tracking-widest text-primary">Live Updates</span>
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="whitespace-nowrap flex animate-[ticker_30s_linear_infinite] gap-12 items-center">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">New tournament starting at 8 PM</span>
              <span className="text-[9px] font-bold text-primary/60 uppercase tracking-widest">Congratulations to our top weekly players!</span>
              <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">New quiz themes added daily</span>
              <span className="text-[9px] font-bold text-secondary/60 uppercase tracking-widest">Invite your friends for extra coins</span>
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