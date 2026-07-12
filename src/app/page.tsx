"use client";

import { Stars, ChevronRight, BookOpen } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 text-center">
      {/* MAGICAL LOGO SECTION */}
      <div className="space-y-8 animate-in fade-in zoom-in duration-1000">
        <div className="w-24 h-24 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center mx-auto mb-12 animate-bounce duration-[3000ms] border border-primary/10">
          <Stars className="w-12 h-12 text-primary" />
        </div>
        
        <div className="space-y-6">
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none">
            STORY<span className="text-primary">LAND</span>
          </h1>
          <div className="flex items-center justify-center gap-2 text-secondary font-bold uppercase tracking-[0.3em] text-xs">
            <span className="w-8 h-px bg-secondary/30" />
            Tunisian Tales & Magic
            <span className="w-8 h-px bg-secondary/30" />
          </div>
          <p className="text-xl md:text-2xl text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
            Welcome to your magical library. Discover stories of wonders, tradition, and adventure from the heart of Tunisia.
          </p>
        </div>

        <div className="flex flex-col gap-4 justify-center pt-8">
          <Link href="/library" className="btn-magical bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-3">
            Open the Library <ChevronRight className="w-6 h-6" />
          </Link>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            A safe space for young explorers
          </p>
        </div>
      </div>

      <footer className="fixed bottom-8 text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em]">
        © 2024 STORYLAND TUNISIA
      </footer>
    </div>
  );
}