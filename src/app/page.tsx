"use client";

import { Sparkles, ChevronRight, BookOpen } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-between p-6 text-center magical-bg relative overflow-hidden">
      {/* DECORATIVE ELEMENTS */}
      <div className="absolute top-[-5%] left-[-10%] w-48 h-48 bg-secondary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[10%] right-[-5%] w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse delay-700" />

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm mx-auto space-y-8 animate-in fade-in zoom-in duration-1000">
        
        {/* MAGICAL ICON */}
        <div className="w-20 h-20 bg-white rounded-[2rem] shadow-xl flex items-center justify-center border-4 border-primary/5 animate-bounce mb-4">
          <Sparkles className="w-10 h-10 text-primary" />
        </div>
        
        {/* HERO TEXT */}
        <div className="space-y-4 w-full px-2">
          <h1 className="text-5xl md:text-7xl font-brand tracking-tighter leading-none uppercase italic text-glow-azure break-words">
            STORY<span className="text-primary">LAND</span>
          </h1>
          
          <div className="flex items-center justify-center gap-3 text-secondary font-brand uppercase tracking-[0.2em] text-[10px] italic">
            <span className="w-8 h-0.5 bg-secondary/20 rounded-full" />
            Tunisian Tales & Wonders
            <span className="w-8 h-0.5 bg-secondary/20 rounded-full" />
          </div>

          <p className="text-lg text-slate-600 font-medium font-body leading-tight px-2">
            Step into a world where every book is a portal to <span className="text-primary font-bold">Tunisian magic</span>.
          </p>
        </div>

        {/* CTA ACTION */}
        <div className="w-full pt-4">
          <Link href="/library" className="magic-btn w-full">
            Open the Vault <ChevronRight className="w-6 h-6" />
          </Link>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-full pt-8 pb-4 flex flex-col items-center gap-2 opacity-40">
        <div className="flex items-center gap-2 text-slate-500 font-brand uppercase text-[8px] tracking-[0.3em]">
          <BookOpen className="w-3 h-3" />
          EXPLORING SECTOR_TUNISIA
        </div>
        <p className="text-slate-400 font-brand uppercase text-[7px] tracking-[0.4em]">
          © 2024 STORYLAND PROJECT • BEYOND THE SANDS
        </p>
      </footer>
    </div>
  );
}