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
    <div className="flex-1 flex flex-col w-full max-w-3xl mx-auto px-6 py-12 lg:py-24 space-y-12">
      <header className="text-center space-y-4">
        <div className="inline-flex px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20 glow-sm">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] italic">Session Completed</span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-white drop-shadow-2xl">MISSION SUCCESS</h1>
      </header>

      {/* Main Results Surface */}
      <div className="bg-slate-900/60 border border-white/5 rounded-[3rem] p-12 lg:p-20 flex flex-col items-center gap-12 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-[120px] pointer-events-none" />
        
        <div className={cn(
          "w-28 h-28 lg:w-36 lg:h-36 rounded-[2rem] flex items-center justify-center transition-all duration-1000 shadow-2xl",
          isVictory ? "bg-primary text-black glow-md" : "bg-white/5 text-white/20"
        )}>
          <Trophy className="w-14 h-14 lg:w-20 lg:h-20" />
        </div>

        <div className="text-center space-y-2">
          <p className="text-[11px] font-black text-white/30 uppercase tracking-[0.5em] italic">Performance Rating</p>
          <h2 className="text-7xl lg:text-9xl font-black text-white tracking-tighter italic uppercase leading-none">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center gap-3 group hover:bg-white/10 transition-all">
            <Zap className="w-6 h-6 text-primary glow-sm" />
            <div className="text-center">
              <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">Knowledge Points</p>
              <p className="text-3xl font-black italic text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-8 bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center gap-3 group hover:bg-white/10 transition-all">
            <Coins className="w-6 h-6 text-primary glow-sm" />
            <div className="text-center">
              <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1">Market Credits</p>
              <p className="text-3xl font-black italic text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Player Progress Snapshot */}
      <div className="bg-slate-900/40 border border-white/5 p-8 lg:p-10 rounded-[2.5rem] space-y-8 shadow-xl">
        <div className="flex items-center gap-6">
          <img src={data.avatar} alt="Avatar" className="w-16 h-16 rounded-2xl border-2 border-primary/50 shadow-xl" />
          <div className="flex-1">
            <h4 className="text-xl font-black italic uppercase tracking-tight text-white">{data.username}</h4>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Rank {data.rank} Operator</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black text-primary italic uppercase tracking-tighter leading-none glow-sm">LVL {data.level}</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">
            <span>Next Level Progression</span>
            <span className="text-primary">{data.xp % 1000} / 1000 XP</span>
          </div>
          <Progress value={(data.xp % 1000) / 10} className="h-2 bg-white/5 shadow-inner" />
        </div>
      </div>

      {/* Final Actions */}
      <div className="flex flex-col gap-4 pb-20">
        <Button className="h-16 text-xs font-black uppercase italic tracking-[0.2em] rounded-2xl bg-primary text-black hover:scale-[1.02] transition-all shadow-2xl glow-md" onClick={() => router.push("/play")}>
          <RotateCcw className="w-4 h-4 mr-3" /> Initiate New Session
        </Button>
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="h-14 rounded-2xl font-black uppercase italic tracking-[0.2em] text-[10px] border-white/10 hover:bg-white/5 text-white/60" onClick={() => router.push("/home")}>
            <Home className="w-4 h-4 mr-3" /> Return Home
          </Button>
          <Button variant="outline" className="h-14 rounded-2xl font-black uppercase italic tracking-[0.2em] text-[10px] border-white/10 hover:bg-white/5 text-white/60">
            <Share2 className="w-4 h-4 mr-3" /> Export Summary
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