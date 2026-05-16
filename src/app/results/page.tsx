"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Trophy, Coins, Zap, Home, Share2, Star } from "lucide-react";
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
    <div className="flex-1 flex flex-col w-full max-w-4xl mx-auto px-10 py-20 lg:py-32 space-y-12 animate-in fade-in zoom-in duration-700 bg-background items-center justify-center">
      <header className="text-center space-y-6">
        <div className="inline-flex px-10 py-3 bg-primary text-black font-black text-xs uppercase tracking-widest italic glow-primary">
          MISSION COMPLETE
        </div>
        <h1 className="text-7xl lg:text-[8rem] text-impact text-white leading-none italic">VICTORY</h1>
      </header>

      {/* REWARDS BENTO */}
      <div className="w-full bento-card bg-secondary/10 border-secondary/20 p-16 lg:p-20 flex flex-col items-center gap-12 glow-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/5 blur-[120px] pointer-events-none" />
        
        <div className="w-32 h-32 bento-card border-secondary/40 bg-black flex items-center justify-center animate-float shadow-2xl relative z-10">
          <Trophy className="w-16 h-16 text-secondary glow-secondary" />
        </div>

        <div className="text-center space-y-2 relative z-10">
          <p className="text-technical text-white/40">FINAL SCORE</p>
          <h2 className="text-8xl text-impact text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <div className="p-10 bg-black/60 bento-card border-white/10 flex flex-col items-center gap-6 group hover:border-primary transition-all">
            <Zap className="w-12 h-12 text-primary glow-primary" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-2">XP GAINED</p>
              <p className="text-5xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-10 bg-black/60 bento-card border-white/10 flex flex-col items-center gap-6 group hover:border-primary transition-all">
            <Coins className="w-12 h-12 text-yellow-500" />
            <div className="text-center">
              <p className="text-technical text-white/30 mb-2">CREDITS</p>
              <p className="text-5xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="w-full flex flex-col gap-6 pb-20">
        <GameButton className="w-full h-24 text-2xl" variant="primary" onClick={() => router.push("/play")} glow>
          PLAY AGAIN
        </GameButton>
        <div className="grid grid-cols-2 gap-6">
          <button 
            className="h-20 bento-card bg-white/[0.03] border-white/10 text-white font-black uppercase italic tracking-[0.2em] text-lg flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all group" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-6 h-6" /> HOME
          </button>
          <button className="h-20 bento-card bg-white/[0.03] border-white/10 text-white font-black uppercase italic tracking-[0.2em] text-lg flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all group">
            <Share2 className="w-6 h-6" /> SHARE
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