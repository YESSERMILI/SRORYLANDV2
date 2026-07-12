"use client";

import { Sparkles, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 text-center">
      <div className="space-y-8 animate-in fade-in zoom-in duration-1000">
        {/* MAGICAL ICON */}
        <div className="w-24 h-24 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center mx-auto mb-12 animate-bounce duration-[3000ms] border-4 border-primary/20">
          <Sparkles className="w-12 h-12 text-primary" />
        </div>
        
        {/* HERO TEXT */}
        <div className="space-y-6">
          <h1 className="text-6xl md:text-8xl font-black text-slate-950 tracking-tight leading-none font-headline uppercase italic">
            STORY<span className="text-primary">LAND</span>
          </h1>
          <div className="flex items-center justify-center gap-2 text-secondary font-black uppercase tracking-[0.3em] text-[10px] md:text-xs italic">
            <span className="w-8 h-1 bg-secondary/30 rounded-full" />
            Tunisian Tales & Wonders
            <span className="w-8 h-1 bg-secondary/30 rounded-full" />
          </div>
          <p className="text-lg md:text-xl text-slate-600 font-medium max-w-lg mx-auto leading-relaxed px-4">
            Step into a world where every book is a portal to Tunisian magic. Built for curious young minds.
          </p>
        </div>

        {/* CTA ACTION */}
        <div className="flex flex-col gap-4 justify-center pt-8">
          <Link href="/library" className="btn-magical bg-primary text-white hover:bg-primary/90 hover:scale-105 shadow-primary/20">
            Open the Vault <ChevronRight className="w-6 h-6" />
          </Link>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
            Exploring Sector_Tunisia
          </p>
        </div>
      </div>

      <footer className="fixed bottom-8 text-slate-300 font-black uppercase text-[8px] tracking-[0.4em]">
        © 2024 STORYLAND PROJECT
      </footer>
    </div>
  );
}
