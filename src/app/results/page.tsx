"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Trophy, Coins, Zap, RotateCcw, Home, Share2, Star } from "lucide-react";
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

  return (
    <div className="flex-1 flex flex-col w-full max-w-4xl mx-auto px-8 py-16 lg:py-24 space-y-12 animate-in fade-in zoom-in-95 duration-700 bg-black">
      <header className="text-center space-y-4">
        <div className="inline-flex px-6 py-2 bg-secondary text-black rounded-full font-black text-[10px] uppercase tracking-widest italic">
          SESSION_COMPLETE
        </div>
        <h1 className="text-6xl lg:text-8xl text-impact text-white glow-text-primary">REWARDS SECURED</h1>
      </header>

      {/* WINNER BENTO */}
      <div className="bento-card bg-primary p-12 lg:p-24 flex flex-col items-center gap-12 glow-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 blur-[120px] pointer-events-none" />
        
        <div className="w-32 h-32 rounded-[2.5rem] bg-white text-primary flex items-center justify-center animate-float shadow-2xl relative z-10">
          <Trophy className="w-16 h-16" />
        </div>

        <div className="text-center space-y-2 relative z-10">
          <p className="text-[12px] font-black text-white/60 uppercase tracking-[0.5em] italic">TOTAL_SCORE</p>
          <h2 className="text-8xl lg:text-9xl text-impact text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="p-10 bg-black/20 rounded-[2rem] border border-white/10 flex flex-col items-center gap-4 group hover:bg-black/30 transition-colors">
            <Zap className="w-10 h-10 text-secondary" />
            <div className="text-center">
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">XP EARNED</p>
              <p className="text-4xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-10 bg-black/20 rounded-[2rem] border border-white/10 flex flex-col items-center gap-4 group hover:bg-black/30 transition-colors">
            <Coins className="w-10 h-10 text-yellow-400" />
            <div className="text-center">
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">CREDITS</p>
              <p className="text-4xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* PLAYER BENTO */}
      <div className="bento-card bg-zinc-900 border border-white/5 p-12 flex flex-col gap-10">
        <div className="flex items-center gap-10">
          <img src={data.avatar} alt="Avatar" className="w-24 h-24 rounded-3xl border-4 border-primary" />
          <div className="flex-1">
            <h4 className="text-3xl text-impact text-white leading-none">{data.username}</h4>
            <div className="flex items-center gap-2 mt-2">
               <Star className="w-4 h-4 text-secondary fill-secondary" />
               <p className="text-xs font-black text-secondary uppercase italic">{data.rank} RANK PLAYER</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-5xl text-impact text-primary italic leading-none">LVL {data.level}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between text-[10px] font-black text-white/30 uppercase tracking-widest">
            <span>LEVEL PROGRESSION</span>
            <span className="text-secondary">{data.xp % 1000} / 1000 XP</span>
          </div>
          <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-[2px]">
             <div className="h-full bg-secondary glow-secondary rounded-full transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
          </div>
        </div>
      </div>

      {/* ACTIONS BENTO */}
      <div className="flex flex-col gap-6 pb-24">
        <GameButton className="w-full h-24 text-2xl" variant="secondary" onClick={() => router.push("/play")} glow>
          START NEW GAME
        </GameButton>
        <div className="grid grid-cols-2 gap-6">
          <button 
            className="h-20 rounded-[2rem] bg-zinc-900 border border-white/10 text-white font-black uppercase italic tracking-widest text-sm flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-6 h-6" /> HOME
          </button>
          <button className="h-20 rounded-[2rem] bg-zinc-900 border border-white/10 text-white font-black uppercase italic tracking-widest text-sm flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all">
            <Share2 className="w-6 h-6" /> SHARE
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