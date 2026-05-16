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
    <div className="flex-1 flex flex-col w-full max-w-5xl mx-auto px-6 py-16 lg:py-24 space-y-16 animate-in fade-in zoom-in-95 duration-1000 bg-black items-center justify-center">
      <header className="text-center space-y-8">
        <div className="inline-flex px-12 py-3 bg-primary text-black font-black text-xl uppercase tracking-[0.4em] italic glow-primary">
          MISSION_SUCCESS
        </div>
        <h1 className="text-7xl lg:text-[10rem] text-impact text-white leading-none tracking-tighter">VICTORY</h1>
      </header>

      {/* REWARDS BENTO */}
      <div className="w-full bento-card bg-secondary/5 border-4 border-secondary/30 p-12 lg:p-24 flex flex-col items-center gap-16 glow-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/5 blur-[150px] pointer-events-none" />
        
        <div className="w-32 h-32 bento-card border-4 border-secondary/40 bg-black flex items-center justify-center animate-float shadow-3xl relative z-10">
          <Trophy className="w-16 h-16 text-secondary glow-secondary" />
        </div>

        <div className="text-center space-y-4 relative z-10">
          <p className="text-technical text-white/40 tracking-[0.6em] uppercase">Mission Rating</p>
          <h2 className="text-8xl lg:text-[9rem] text-impact text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="p-10 bg-black/60 bento-card border-4 border-white/10 flex flex-col items-center gap-8 group hover:border-primary transition-all duration-500">
            <Zap className="w-12 h-12 text-primary glow-primary fill-primary/10" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-4 tracking-[0.3em] uppercase">XP Awarded</p>
              <p className="text-6xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-10 bg-black/60 bento-card border-4 border-white/10 flex flex-col items-center gap-8 group hover:border-primary transition-all duration-500">
            <Coins className="w-12 h-12 text-yellow-500 fill-yellow-500/10" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-4 tracking-[0.3em] uppercase">Credits Synced</p>
              <p className="text-6xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="w-full flex flex-col gap-6 max-w-3xl pb-20">
        <GameButton className="w-full h-24 text-3xl" variant="primary" onClick={() => router.push("/play")} glow>
          PLAY AGAIN
        </GameButton>
        <div className="grid grid-cols-2 gap-6">
          <button 
            className="h-20 bento-card bg-white/5 border-4 border-white/10 text-white font-black uppercase italic tracking-[0.3em] text-xl flex items-center justify-center gap-6 hover:bg-white hover:text-black transition-all duration-500" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-8 h-8" /> HOME
          </button>
          <button className="h-20 bento-card bg-white/5 border-4 border-white/10 text-white font-black uppercase italic tracking-[0.3em] text-xl flex items-center justify-center gap-6 hover:bg-white hover:text-black transition-all duration-500">
            <Share2 className="w-8 h-8" /> SHARE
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