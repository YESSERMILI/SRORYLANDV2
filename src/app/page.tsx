"use client";

import { Sparkles, ChevronRight, BookOpen } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-between p-6 text-center magical-bg relative overflow-hidden">
      
      {/* HEADER SPACER */}
      <div className="h-12 w-full" />

      {/* HERO SECTION */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto space-y-8">
        
        {/* LOGO ICON - FLAT, NO SHADOW, NO ANIMATION */}
        <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center border-2 border-primary/20 mb-4">
          <Sparkles className="w-10 h-10 text-primary" />
        </div>
        
        {/* BRAND TEXT - FORCED SINGLE LINE */}
        <div className="space-y-4 w-full px-2">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-brand tracking-tighter leading-none uppercase italic whitespace-nowrap text-foreground">
            STORY<span className="text-primary">LAND</span>
          </h1>
          
          <div className="flex items-center justify-center gap-3 text-secondary font-brand uppercase tracking-[0.2em] text-[10px] italic">
            <span className="w-8 h-0.5 bg-secondary/20 rounded-full" />
            Tunisian Tales & Wonders
            <span className="w-8 h-0.5 bg-secondary/20 rounded-full" />
          </div>

          <p className="text-lg text-foreground/60 font-medium font-body leading-tight px-2">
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

      {/* FOOTER - FIXED AT BOTTOM WITHOUT OVERLAP */}
      <footer className="w-full py-4 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-foreground/30 font-brand uppercase text-[8px] tracking-[0.3em]">
          <BookOpen className="w-3 h-3" />
          EXPLORING SECTOR_TUNISIA
        </div>
        <p className="text-foreground/20 font-brand uppercase text-[7px] tracking-[0.4em]">
          © 2024 STORYLAND PROJECT • BEYOND THE SANDS
        </p>
      </footer>
    </div>
  );
}
