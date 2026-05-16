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
    <div className="flex-1 flex flex-col w-full max-w-4xl mx-auto px-8 py-16 lg:py-24 space-y-12 animate-in fade-in zoom-in duration-700 bg-black">
      <header className="text-center space-y-6">
        <div className="inline-flex px-8 py-2.5 bg-secondary text-black rounded-full font-black text-[10px] uppercase tracking-widest italic shadow-xl">
          GAME OVER
        </div>
        <h1 className="text-7xl lg:text-8xl text-impact text-white glow-text-primary">REWARDS UNLOCKED</h1>
      </header>

      {/* WINNER BENTO */}
      <div className="bento-card bg-primary p-12 lg:p-20 flex flex-col items-center gap-12 glow-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 blur-[150px] pointer-events-none" />
        
        <div className="w-40 h-40 rounded-[3rem] bg-white text-primary flex items-center justify-center animate-float shadow-[0_0_80px_rgba(255,255,255,0.4)] relative z-10">
          <Trophy className="w-20 h-20" />
        </div>

        <div className="text-center space-y-2 relative z-10">
          <p className="text-[12px] font-black text-white/60 uppercase tracking-[0.5em] italic">FINAL SCORE</p>
          <h2 className="text-8xl lg:text-9xl text-impact text-white leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="p-12 bg-black/30 rounded-[3rem] border border-white/10 flex flex-col items-center gap-6 group hover:bg-black/40 transition-all shadow-xl">
            <Zap className="w-12 h-12 text-secondary glow-secondary" />
            <div className="text-center">
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">XP GAINED</p>
              <p className="text-5xl text-impact text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-12 bg-black/30 rounded-[3rem] border border-white/10 flex flex-col items-center gap-6 group hover:bg-black/40 transition-all shadow-xl">
            <Coins className="w-12 h-12 text-yellow-400" />
            <div className="text-center">
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">CREDITS</p>
              <p className="text-5xl text-impact text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* PLAYER BENTO */}
      <div className="bento-card bg-zinc-900 border border-white/5 p-12 flex flex-col gap-10 shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="flex items-center gap-12 relative z-10">
          <div className="relative">
             <img src={data.avatar} alt="Avatar" className="w-28 h-28 rounded-3xl border-4 border-primary shadow-2xl" />
             <div className="absolute -bottom-2 -right-2 bg-secondary text-black px-4 py-1 text-xl font-black italic rounded-xl border-4 border-zinc-900">
               {data.level}
             </div>
          </div>
          <div className="flex-1">
            <h4 className="text-4xl text-impact text-white leading-none">{data.username}</h4>
            <div className="flex items-center gap-3 mt-4">
               <Star className="w-5 h-5 text-secondary fill-secondary" />
               <p className="text-sm font-black text-secondary uppercase italic tracking-widest">{data.rank} MASTER</p>
            </div>
          </div>
        </div>
        <div className="space-y-6 relative z-10">
          <div className="flex justify-between text-[11px] font-black text-white/30 uppercase tracking-widest italic">
            <span>LEVEL PROGRESSION</span>
            <span className="text-secondary">{data.xp % 1000} / 1000 XP</span>
          </div>
          <div className="h-5 w-full bg-black/40 rounded-full overflow-hidden p-1 border border-white/5">
             <div className="h-full bg-secondary glow-secondary rounded-full transition-all duration-1000 shadow-2xl" style={{ width: `${(data.xp % 1000) / 10}%` }} />
          </div>
        </div>
      </div>

      {/* ACTIONS BENTO */}
      <div className="flex flex-col gap-8 pb-32">
        <GameButton className="w-full h-28 text-3xl" variant="secondary" onClick={() => router.push("/play")} glow>
          PLAY AGAIN
        </GameButton>
        <div className="grid grid-cols-2 gap-8">
          <button 
            className="h-24 rounded-[2.5rem] bg-zinc-900 border border-white/10 text-white font-black uppercase italic tracking-[0.3em] text-lg flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all shadow-xl group" 
            onClick={() => router.push("/home")}
          >
            <Home className="w-7 h-7 group-hover:scale-110 transition-transform" /> HOME
          </button>
          <button className="h-24 rounded-[2.5rem] bg-zinc-900 border border-white/10 text-white font-black uppercase italic tracking-[0.3em] text-lg flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all shadow-xl group">
            <Share2 className="w-7 h-7 group-hover:scale-110 transition-transform" /> SHARE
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