"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Trophy, Coins, Zap, RotateCcw, Home, Share2 } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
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

  const isVictory = score > 500;

  return (
    <div className="flex-1 flex flex-col w-full max-w-3xl mx-auto px-6 py-12 lg:py-24 space-y-12 animate-in fade-in zoom-in-95 duration-700">
      <header className="text-center space-y-4">
        <div className="inline-flex px-5 py-2 bg-secondary/10 rounded-full border border-secondary/20">
          <span className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] italic">Session Finished</span>
        </div>
        <h1 className="text-5xl lg:text-7xl text-impact text-white">REWARDS SECURED</h1>
      </header>

      {/* Main Results Surface */}
      <div className="bento-card bg-primary p-12 lg:p-20 flex flex-col items-center gap-12 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 blur-[120px] pointer-events-none" />
        
        <div className={cn(
          "w-24 h-24 lg:w-32 lg:h-32 rounded-[2.5rem] flex items-center justify-center transition-all duration-1000 shadow-2xl bg-white text-primary",
        )}>
          <Trophy className="w-12 h-12 lg:w-16 lg:h-16" />
        </div>

        <div className="text-center space-y-2">
          <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.5em] italic">Total Score</p>
          <h2 className="text-7xl lg:text-9xl text-impact text-white glow-text-primary">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-10 bg-black/20 rounded-[2rem] border border-white/10 flex flex-col items-center gap-3">
            <Zap className="w-6 h-6 text-white" />
            <div className="text-center">
              <p className="text-[8px] font-black text-white/40 uppercase tracking-widest mb-1">Knowledge Points</p>
              <p className="text-3xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-10 bg-black/20 rounded-[2rem] border border-white/10 flex flex-col items-center gap-3">
            <Coins className="w-6 h-6 text-white" />
            <div className="text-center">
              <p className="text-[8px] font-black text-white/40 uppercase tracking-widest mb-1">Market Credits</p>
              <p className="text-3xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Player Progress Snapshot */}
      <div className="bento-card bg-zinc-900 border border-white/5 p-10 flex flex-col gap-8 shadow-xl">
        <div className="flex items-center gap-6">
          <img src={data.avatar} alt="Avatar" className="w-20 h-20 rounded-[1.5rem] border-2 border-primary" />
          <div className="flex-1">
            <h4 className="text-2xl text-impact text-white">{data.username}</h4>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{data.rank} Rank Player</p>
          </div>
          <div className="text-right">
            <p className="text-4xl text-impact text-primary italic leading-none">LVL {data.level}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between text-[8px] font-black text-white/30 uppercase tracking-widest">
            <span>Next Level Progression</span>
            <span className="text-primary">{data.xp % 1000} / 1000 XP</span>
          </div>
          <Progress value={(data.xp % 1000) / 10} className="h-2 bg-white/5" />
        </div>
      </div>

      {/* Final Actions */}
      <div className="flex flex-col gap-4 pb-20">
        <GameButton className="w-full h-20 text-lg" variant="secondary" onClick={() => router.push("/play")}>
          START NEW SESSION
        </GameButton>
        <div className="grid grid-cols-2 gap-4">
          <button 
            className="h-16 rounded-[1.5rem] bento-card border border-white/10 font-black uppercase italic tracking-widest text-[11px] flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-4 h-4" /> HOME
          </button>
          <button className="h-16 rounded-[1.5rem] bento-card border border-white/10 font-black uppercase italic tracking-widest text-[11px] flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all">
            <Share2 className="w-4 h-4" /> SHARE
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