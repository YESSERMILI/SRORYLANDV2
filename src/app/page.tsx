"use client";

import { Sparkles, ChevronRight, BookOpen } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 text-center magical-bg relative">
      {/* DECORATIVE ELEMENTS */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse delay-700" />

      <div className="space-y-10 animate-in fade-in zoom-in duration-1000 relative z-10 max-w-2xl">
        {/* MAGICAL ICON */}
        <div className="w-28 h-28 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center mx-auto mb-8 border-4 border-primary/10 animate-float">
          <Sparkles className="w-14 h-14 text-primary" />
        </div>
        
        {/* HERO TEXT */}
        <div className="space-y-6">
          <h1 className="text-7xl md:text-9xl font-brand tracking-tighter leading-none uppercase italic text-glow-azure">
            STORY<span className="text-primary">LAND</span>
          </h1>
          
          <div className="flex items-center justify-center gap-4 text-secondary font-brand uppercase tracking-[0.4em] text-xs md:text-sm italic">
            <span className="w-12 h-1 bg-secondary/20 rounded-full" />
            Tunisian Tales & Wonders
            <span className="w-12 h-1 bg-secondary/20 rounded-full" />
          </div>

          <p className="text-xl md:text-2xl text-slate-700 font-medium font-body leading-relaxed px-4">
            Step into a world where every book is a portal to <span className="text-primary font-bold">Tunisian magic</span>. Built for curious young minds.
          </p>
        </div>

        {/* CTA ACTION */}
        <div className="flex flex-col items-center gap-6 pt-10">
          <Link href="/library" className="magic-btn w-full md:w-auto">
            Open the Vault <ChevronRight className="w-7 h-7" />
          </Link>
          
          <div className="flex items-center gap-2 text-slate-400 font-brand uppercase text-[10px] tracking-[0.4em]">
            <BookOpen className="w-4 h-4" />
            EXPLORING SECTOR_TUNISIA
          </div>
        </div>
      </div>

      <footer className="fixed bottom-8 text-slate-400 font-brand uppercase text-[9px] tracking-[0.5em] opacity-50">
        © 2024 STORYLAND PROJECT • BEYOND THE SANDS
      </footer>
    </div>
  );
}
