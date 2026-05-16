"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Trophy, Coins, Zap, Home, Share2, ArrowRight, Star } from "lucide-react";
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
    <div className="flex-1 flex flex-col w-full max-w-4xl mx-auto px-6 items-center justify-center py-12 md:py-24 animate-in fade-in zoom-in-95 duration-1000 min-h-screen">
      
      <header className="text-center space-y-4 mb-12">
        <div className="inline-flex px-8 py-2 bg-primary text-black text-impact text-sm tracking-widest animate-pulse shadow-[0_0_30px_rgba(230,255,0,0.5)] rounded-lg">
          MISSION_ACCOMPLISHED
        </div>
        <h1 className="text-7xl md:text-9xl text-impact text-white glow-text-primary">VICTORY</h1>
      </header>

      {/* REWARDS GRID */}
      <div className="w-full hud-glass border-4 border-primary/20 p-8 md:p-20 rounded-[3rem] flex flex-col items-center gap-12 relative overflow-hidden shadow-[0_0_100px_rgba(230,255,0,0.1)]">
        <div className="absolute inset-0 bg-primary/5 blur-[120px] pointer-events-none" />
        
        <div className="w-28 h-28 md:w-32 md:h-32 rounded-[2.5rem] bg-primary flex items-center justify-center animate-float shadow-[0_0_50px_rgba(230,255,0,0.5)] relative z-10">
          <Trophy className="w-14 h-14 md:w-16 md:h-16 text-black" />
        </div>

        <div className="text-center space-y-2 relative z-10">
          <p className="text-[11px] font-mono text-white/40 uppercase tracking-[0.5em]">TOTAL_LINK_SCORE</p>
          <h2 className="text-8xl md:text-[10rem] text-impact text-white leading-none tracking-tight">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <div className="p-8 hud-glass rounded-[2rem] border border-white/10 flex flex-col items-center gap-4 group hover:border-primary transition-all bg-primary/5">
            <Zap className="w-10 h-10 text-primary" />
            <div className="text-center">
              <p className="text-[10px] font-mono text-primary/40 mb-1 tracking-widest">XP_YIELD</p>
              <p className="text-4xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-8 hud-glass rounded-[2rem] border border-white/10 flex flex-col items-center gap-4 group hover:border-secondary transition-all bg-secondary/5">
            <Coins className="w-10 h-10 text-secondary" />
            <div className="text-center">
              <p className="text-[10px] font-mono text-secondary/40 mb-1 tracking-widest">CREDITS</p>
              <p className="text-4xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
          <div className="p-8 hud-glass rounded-[2rem] border border-white/10 flex flex-col items-center gap-4 group hover:border-white transition-all bg-white/5">
            <Star className="w-10 h-10 text-yellow-400 fill-yellow-400/20" />
            <div className="text-center">
              <p className="text-[10px] font-mono text-white/40 mb-1 tracking-widest">PASS_XP</p>
              <p className="text-4xl text-impact text-white">+150</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS TERMINAL */}
      <div className="w-full flex flex-col gap-4 max-w-sm mt-16">
        <button 
          className="h-20 bg-primary text-black rounded-[2rem] text-impact text-2xl tracking-widest hover:scale-[1.05] active:scale-[0.95] transition-all flex items-center justify-between px-10 shadow-[0_0_50px_rgba(230,255,0,0.3)]"
          onClick={() => router.push("/play")}
        >
          <span>PLAY_AGAIN</span>
          <ArrowRight className="w-8 h-8" />
        </button>
        <div className="grid grid-cols-2 gap-4">
          <button 
            className="h-16 hud-glass border border-white/10 rounded-2xl text-white text-impact text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-5 h-5" /> HOME
          </button>
          <button className="h-16 hud-glass border border-white/10 rounded-2xl text-white text-impact text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-secondary hover:text-black transition-all">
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
