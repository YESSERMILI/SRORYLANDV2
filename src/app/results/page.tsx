"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Trophy, Coins, Zap, Home, Share2, ArrowRight } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const score = parseInt(searchParams.get("score") || "0");
  const { data } = useGameData();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex-1 flex flex-col w-full max-w-4xl mx-auto px-6 py-16 items-center justify-center space-y-16 animate-in fade-in zoom-in-95 duration-1000">
      
      <header className="text-center space-y-6">
        <div className="inline-flex px-8 py-2 bg-primary text-black font-black text-sm uppercase tracking-[0.4em] italic shadow-[0_0_30px_rgba(230,255,0,0.4)]">
          MISSION_SUCCESS
        </div>
        <h1 className="text-8xl md:text-[10rem] text-impact text-white leading-none tracking-tighter">VICTORY</h1>
      </header>

      {/* REWARDS MODULE */}
      <div className="w-full hud-glass border-2 border-primary/20 p-12 md:p-20 rounded-[3rem] flex flex-col items-center gap-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none" />
        
        <div className="w-32 h-32 rounded-3xl bg-primary flex items-center justify-center animate-float shadow-[0_0_50px_rgba(230,255,0,0.3)] relative z-10">
          <Trophy className="w-16 h-16 text-black" />
        </div>

        <div className="text-center space-y-4 relative z-10">
          <p className="text-technical text-white/40 tracking-[0.6em] uppercase">Yield_Score</p>
          <h2 className="text-9xl text-impact text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <div className="p-10 hud-glass rounded-[2rem] border border-white/10 flex flex-col items-center gap-6 group hover:border-primary/40 transition-all">
            <Zap className="w-10 h-10 text-primary" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-2">XP_GAINED</p>
              <p className="text-5xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-10 hud-glass rounded-[2rem] border border-white/10 flex flex-col items-center gap-6 group hover:border-primary/40 transition-all">
            <Coins className="w-10 h-10 text-secondary" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-2">CREDITS_SYNCED</p>
              <p className="text-5xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="w-full flex flex-col gap-4 max-w-lg pb-12">
        <button 
          className="h-20 bg-primary text-black rounded-2xl font-black italic uppercase text-2xl tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center justify-between px-10 shadow-[0_0_30px_rgba(230,255,0,0.3)]"
          onClick={() => router.push("/play")}
        >
          <span>RE-LINK_ARENA</span>
          <ArrowRight className="w-8 h-8" />
        </button>
        <div className="grid grid-cols-2 gap-4">
          <button 
            className="h-16 hud-glass border border-white/10 rounded-2xl text-white font-black italic uppercase text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-5 h-5" /> HOME
          </button>
          <button className="h-16 hud-glass border border-white/10 rounded-2xl text-white font-black italic uppercase text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all">
            <Share2 className="w-5 h-5" /> SHARE
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <SceneContainer>
      <Suspense fallback={null}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}