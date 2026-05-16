"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Trophy, Coins, Zap, Home, Share2, Star, RotateCcw } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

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
    <div className="flex-1 flex flex-col w-full max-w-5xl mx-auto px-10 py-20 lg:py-32 space-y-16 animate-in fade-in zoom-in duration-700 bg-background">
      <header className="text-center space-y-8">
        <div className="inline-flex px-10 py-3 bg-primary text-black rounded-none font-black text-xs uppercase tracking-widest italic glow-primary">
          MISSION COMPLETE
        </div>
        <h1 className="text-7xl lg:text-[6rem] text-impact text-white leading-none">REWARDS SECURED</h1>
      </header>

      {/* WINNER BENTO */}
      <div className="bento-card bg-secondary/10 border-secondary/20 p-16 lg:p-24 flex flex-col items-center gap-16 glow-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/5 blur-[120px] pointer-events-none" />
        
        <div className="w-48 h-48 modular-border border-secondary/40 bg-black flex items-center justify-center animate-float shadow-2xl relative z-10">
          <Trophy className="w-24 h-24 text-secondary glow-secondary" />
        </div>

        <div className="text-center space-y-4 relative z-10">
          <p className="text-technical text-white/40">FINAL_SCORE_READOUT</p>
          <h2 className="text-8xl lg:text-[8rem] text-impact text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="p-12 bg-black/60 bento-card border-white/10 flex flex-col items-center gap-8 group hover:border-primary transition-all">
            <Zap className="w-16 h-16 text-primary glow-primary" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-2">XP EARNED</p>
              <p className="text-6xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-12 bg-black/60 bento-card border-white/10 flex flex-col items-center gap-8 group hover:border-primary transition-all">
            <Coins className="w-16 h-16 text-yellow-500" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-2">CREDITS COLLECTED</p>
              <p className="text-6xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* PLAYER PROGRESS */}
      <div className="bento-card bg-white/[0.02] border border-white/10 p-12 flex flex-col gap-12 shadow-2xl animate-in slide-in-from-bottom-12 duration-1000">
        <div className="flex items-center gap-12">
          <div className="relative">
             <img src={data.avatar} alt="Avatar" className="w-32 h-32 modular-border border-primary shadow-2xl object-cover" />
             <div className="absolute -bottom-3 -right-3 bg-secondary text-white px-6 py-2 text-2xl font-black italic border-4 border-background">
               {data.level}
             </div>
          </div>
          <div className="flex-1">
            <h4 className="text-5xl text-impact text-white leading-none">{data.username}</h4>
            <div className="flex items-center gap-4 mt-5">
               <Star className="w-6 h-6 text-primary fill-primary" />
               <p className="text-[12px] font-black text-primary uppercase italic tracking-widest">{data.rank} DIVISION COMMANDER</p>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="flex justify-between text-technical text-white/30">
            <span>XP PROGRESSION</span>
            <span className="text-primary">{data.xp % 1000} / 1000 XP</span>
          </div>
          <div className="h-4 w-full bg-black/60 rounded-none overflow-hidden p-0.5 border border-white/10">
             <div className="h-full bg-primary transition-all duration-1000 glow-primary" style={{ width: `${(data.xp % 1000) / 10}%` }} />
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex flex-col gap-8 pb-32">
        <GameButton className="w-full h-28 text-3xl" variant="primary" onClick={() => router.push("/play")} glow>
          PLAY AGAIN
        </GameButton>
        <div className="grid grid-cols-2 gap-8">
          <button 
            className="h-24 bento-card bg-white/[0.03] border-white/10 text-white font-black uppercase italic tracking-[0.2em] text-xl flex items-center justify-center gap-6 hover:bg-white hover:text-black transition-all group" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-8 h-8 group-hover:scale-110 transition-transform" /> COMMAND CENTER
          </button>
          <button className="h-24 bento-card bg-white/[0.03] border-white/10 text-white font-black uppercase italic tracking-[0.2em] text-xl flex items-center justify-center gap-6 hover:bg-white hover:text-black transition-all group">
            <Share2 className="w-8 h-8 group-hover:scale-110 transition-transform" /> SHARE STATS
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <SceneContainer className="bg-background">
      <Suspense fallback={null}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}
