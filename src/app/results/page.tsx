"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Trophy, Coins, Zap, Home, Share2 } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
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
    <div className="flex-1 flex flex-col w-full max-w-6xl mx-auto px-8 py-20 lg:py-32 space-y-20 animate-in fade-in zoom-in-95 duration-1000 bg-black items-center justify-center">
      <header className="text-center space-y-10">
        <div className="inline-flex px-16 py-4 bg-primary text-black font-black text-xl uppercase tracking-[0.4em] italic glow-primary">
          MISSION_SUCCESS
        </div>
        <h1 className="text-8xl lg:text-[12rem] text-impact text-white leading-none">VICTORY</h1>
      </header>

      {/* REWARDS BENTO */}
      <div className="w-full bento-card bg-secondary/5 border-4 border-secondary/30 p-20 lg:p-32 flex flex-col items-center gap-20 glow-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/5 blur-[200px] pointer-events-none" />
        
        <div className="w-48 h-48 bento-card border-4 border-secondary/40 bg-black flex items-center justify-center animate-float shadow-3xl relative z-10">
          <Trophy className="w-24 h-24 text-secondary glow-secondary" />
        </div>

        <div className="text-center space-y-6 relative z-10">
          <p className="text-technical text-white/40 tracking-[0.8em]">FINAL_MISSION_RATING</p>
          <h2 className="text-9xl lg:text-[10rem] text-impact text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
          <div className="p-16 bg-black/60 bento-card border-4 border-white/10 flex flex-col items-center gap-10 group hover:border-primary transition-all duration-500">
            <Zap className="w-20 h-20 text-primary glow-primary fill-primary/10" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-6 tracking-[0.3em]">XP_AWARDED</p>
              <p className="text-7xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-16 bg-black/60 bento-card border-4 border-white/10 flex flex-col items-center gap-10 group hover:border-primary transition-all duration-500">
            <Coins className="w-20 h-20 text-yellow-500 fill-yellow-500/10" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-6 tracking-[0.3em]">CREDITS_SYNCED</p>
              <p className="text-7xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="w-full flex flex-col gap-10 pb-32">
        <GameButton className="w-full h-32 text-4xl" variant="primary" onClick={() => router.push("/play")} glow>
          PLAY AGAIN
        </GameButton>
        <div className="grid grid-cols-2 gap-10">
          <button 
            className="h-28 bento-card bg-white/5 border-4 border-white/10 text-white font-black uppercase italic tracking-[0.4em] text-2xl flex items-center justify-center gap-8 hover:bg-white hover:text-black transition-all duration-500 group" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-10 h-10" /> HOME
          </button>
          <button className="h-28 bento-card bg-white/5 border-4 border-white/10 text-white font-black uppercase italic tracking-[0.4em] text-2xl flex items-center justify-center gap-8 hover:bg-white hover:text-black transition-all duration-500 group">
            <Share2 className="w-10 h-10" /> SHARE
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <SceneContainer className="bg-black">
      <Suspense fallback={null}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}