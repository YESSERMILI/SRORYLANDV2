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
    <div className="flex-1 flex flex-col w-full max-w-4xl mx-auto px-6 items-center justify-center py-12 md:py-20 animate-in fade-in zoom-in-95 duration-1000">
      
      <header className="text-center space-y-4 mb-10">
        <div className="inline-flex px-6 py-1 bg-primary text-black font-black text-xs uppercase tracking-widest italic shadow-xl">
          GAME OVER
        </div>
        <h1 className="text-6xl md:text-8xl font-black italic text-white leading-none tracking-tighter">VICTORY</h1>
      </header>

      {/* REWARDS */}
      <div className="w-full hud-glass border-2 border-primary/20 p-8 md:p-16 rounded-[2.5rem] flex flex-col items-center gap-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none" />
        
        <div className="w-24 h-24 rounded-2xl bg-primary flex items-center justify-center animate-float shadow-2xl relative z-10">
          <Trophy className="w-12 h-12 text-black" />
        </div>

        <div className="text-center space-y-2 relative z-10">
          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Final Score</p>
          <h2 className="text-7xl md:text-8xl font-black italic text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
          <div className="p-6 md:p-8 hud-glass rounded-3xl border border-white/5 flex flex-col items-center gap-4 group transition-all">
            <Zap className="w-8 h-8 text-primary" />
            <div className="text-center">
              <p className="text-[9px] font-mono text-white/30 mb-1">XP EARNED</p>
              <p className="text-3xl font-black italic text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-6 md:p-8 hud-glass rounded-3xl border border-white/5 flex flex-col items-center gap-4 group transition-all">
            <Coins className="w-8 h-8 text-secondary" />
            <div className="text-center">
              <p className="text-[9px] font-mono text-white/30 mb-1">CREDITS EARNED</p>
              <p className="text-3xl font-black italic text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="w-full flex flex-col gap-3 max-w-sm mt-12">
        <button 
          className="h-16 bg-primary text-black rounded-xl font-black italic uppercase text-xl tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-between px-8 shadow-xl"
          onClick={() => router.push("/play")}
        >
          <span>PLAY AGAIN</span>
          <ArrowRight className="w-6 h-6" />
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button 
            className="h-14 hud-glass border border-white/10 rounded-xl text-white font-black italic uppercase text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-4 h-4" /> HOME
          </button>
          <button className="h-14 hud-glass border border-white/10 rounded-xl text-white font-black italic uppercase text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all">
            <Share2 className="w-4 h-4" /> SHARE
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