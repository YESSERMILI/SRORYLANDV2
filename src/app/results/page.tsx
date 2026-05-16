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
    <div className="flex-1 flex flex-col w-full max-w-5xl mx-auto px-6 py-16 lg:py-32 space-y-16 animate-in fade-in zoom-in-95 duration-1000 bg-background items-center justify-center">
      <header className="text-center space-y-8">
        <div className="inline-flex px-12 py-3 bg-primary text-black font-black text-sm uppercase tracking-widest italic glow-primary">
          MISSION_COMPLETE
        </div>
        <h1 className="text-8xl lg:text-[10rem] text-impact text-white leading-none">VICTORY</h1>
      </header>

      {/* REWARDS BENTO */}
      <div className="w-full bento-card bg-secondary/10 border-secondary/30 p-16 lg:p-24 flex flex-col items-center gap-16 glow-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/5 blur-[150px] pointer-events-none" />
        
        <div className="w-40 h-40 bento-card border-secondary/40 bg-black flex items-center justify-center animate-float shadow-2xl relative z-10">
          <Trophy className="w-20 h-20 text-secondary glow-secondary" />
        </div>

        <div className="text-center space-y-4 relative z-10">
          <p className="text-technical text-white/40">FINAL_RATING</p>
          <h2 className="text-9xl text-impact text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="p-12 bg-black/60 bento-card border-white/10 flex flex-col items-center gap-8 group hover:border-primary transition-all duration-500">
            <Zap className="w-16 h-16 text-primary glow-primary" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-4">XP_ACQUIRED</p>
              <p className="text-6xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-12 bg-black/60 bento-card border-white/10 flex flex-col items-center gap-8 group hover:border-primary transition-all duration-500">
            <Coins className="w-16 h-16 text-yellow-500" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-4">CREDITS_EARNED</p>
              <p className="text-6xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="w-full flex flex-col gap-8 pb-24">
        <GameButton className="w-full h-28 text-3xl" variant="primary" onClick={() => router.push("/play")} glow>
          PLAY AGAIN
        </GameButton>
        <div className="grid grid-cols-2 gap-8">
          <button 
            className="h-24 bento-card bg-white/[0.03] border-white/10 text-white font-black uppercase italic tracking-[0.3em] text-xl flex items-center justify-center gap-6 hover:bg-white hover:text-black transition-all duration-500 group" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-8 h-8" /> HOME
          </button>
          <button className="h-24 bento-card bg-white/[0.03] border-white/10 text-white font-black uppercase italic tracking-[0.3em] text-xl flex items-center justify-center gap-6 hover:bg-white hover:text-black transition-all duration-500 group">
            <Share2 className="w-8 h-8" /> SHARE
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