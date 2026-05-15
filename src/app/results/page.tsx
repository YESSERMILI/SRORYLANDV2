"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Button } from "@/components/ui/button";
import { Trophy, Coins, Zap, RotateCcw, Home, Share2, ChevronRight } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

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
    <div className="flex-1 flex flex-col w-full max-w-3xl mx-auto px-6 py-12 lg:py-24 space-y-10">
      <header className="text-center space-y-3">
        <div className="inline-flex px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20 glow-sm">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] italic">Session Finished</span>
        </div>
        <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white drop-shadow-2xl">REWARDS SECURED</h1>
      </header>

      {/* Main Results Surface */}
      <div className="bg-slate-900/60 border border-white/5 rounded-[2.5rem] p-10 lg:p-16 flex flex-col items-center gap-10 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-[120px] pointer-events-none" />
        
        <div className={cn(
          "w-24 h-24 lg:w-28 lg:h-28 rounded-3xl flex items-center justify-center transition-all duration-1000 shadow-2xl",
          isVictory ? "bg-primary text-black glow-indigo" : "bg-white/5 text-white/20"
        )}>
          <Trophy className="w-12 h-12 lg:w-16 lg:h-16" />
        </div>

        <div className="text-center space-y-1">
          <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.5em] italic">Total Score</p>
          <h2 className="text-6xl lg:text-8xl font-black text-white tracking-tighter italic uppercase leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-8 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center gap-2 group hover:bg-white/10 transition-all">
            <Zap className="w-5 h-5 text-primary glow-indigo" />
            <div className="text-center">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Knowledge Points</p>
              <p className="text-2xl lg:text-3xl font-black italic text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-8 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center gap-2 group hover:bg-white/10 transition-all">
            <Coins className="w-5 h-5 text-primary glow-indigo" />
            <div className="text-center">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Market Credits</p>
              <p className="text-2xl lg:text-3xl font-black italic text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Player Progress Snapshot */}
      <div className="bg-slate-900/40 border border-white/5 p-8 rounded-[2rem] space-y-6 shadow-xl">
        <div className="flex items-center gap-5">
          <img src={data.avatar} alt="Avatar" className="w-14 h-14 rounded-xl border-2 border-primary/50 shadow-xl" />
          <div className="flex-1">
            <h4 className="text-lg font-black italic uppercase tracking-tight text-white">{data.username}</h4>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{data.rank} Rank Player</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-primary italic uppercase tracking-tighter leading-none glow-indigo">LVL {data.level}</p>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="flex justify-between text-[8px] font-black text-white/30 uppercase tracking-widest">
            <span>Next Level Progression</span>
            <span className="text-primary">{data.xp % 1000} / 1000 XP</span>
          </div>
          <Progress value={(data.xp % 1000) / 10} className="h-1.5 bg-white/5" />
        </div>
      </div>

      {/* Final Actions */}
      <div className="flex flex-col gap-3 pb-20">
        <Button className="h-14 text-[10px] font-black uppercase italic tracking-[0.2em] rounded-xl bg-primary text-black hover:scale-[1.02] transition-all shadow-2xl glow-indigo" onClick={() => router.push("/play")}>
          <RotateCcw className="w-4 h-4 mr-3" /> Start New Session
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-12 rounded-xl font-black uppercase italic tracking-[0.2em] text-[9px] border-white/10 hover:bg-white/5 text-white/60" onClick={() => router.push("/home")}>
            <Home className="w-3.5 h-3.5 mr-2" /> Home
          </Button>
          <Button variant="outline" className="h-12 rounded-xl font-black uppercase italic tracking-[0.2em] text-[9px] border-white/10 hover:bg-white/5 text-white/60">
            <Share2 className="w-3.5 h-3.5 mr-2" /> Share Result
          </Button>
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