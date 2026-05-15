"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Button } from "@/components/ui/button";
import { Trophy, Coins, Zap, RotateCcw, Home, Share2 } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const score = parseInt(searchParams.get("score") || "0");
  const mode = searchParams.get("mode") || "casual";
  const { data } = useGameData();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isVictory = score > 500;

  return (
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-12 lg:py-20 space-y-12 dark">
      <header className="text-center space-y-4">
        <div className="inline-flex px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Session Finished</span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter">Quiz Complete!</h1>
      </header>

      <div className="bg-card/40 backdrop-blur-xl border border-white/5 rounded-[3rem] p-10 flex flex-col items-center gap-10 shadow-2xl text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none" />
        
        <div className="relative">
          <div className={cn(
            "w-24 h-24 rounded-3xl flex items-center justify-center transition-all duration-1000 rotate-12",
            isVictory ? "bg-primary text-black shadow-[0_0_50px_rgba(251,191,36,0.3)]" : "bg-white/5 text-white/20"
          )}>
            <Trophy className="w-12 h-12" />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em]">Final Score</p>
          <h2 className="text-7xl font-black text-white tracking-tighter italic uppercase">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-2 gap-4">
          <div className="p-6 bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            <div className="text-center">
              <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">XP Reward</p>
              <p className="text-2xl font-black italic text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-6 bg-white/5 rounded-[2rem] border border-white/5 flex flex-col items-center gap-2">
            <Coins className="w-6 h-6 text-primary" />
            <div className="text-center">
              <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">Coins Earned</p>
              <p className="text-2xl font-black italic text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card/40 backdrop-blur-xl border border-white/5 p-8 rounded-[2.5rem] space-y-6">
        <div className="flex items-center gap-5">
          <img src={data.avatar} alt="Avatar" className="w-16 h-16 rounded-full border-2 border-primary" />
          <div className="flex-1">
            <h4 className="text-xl font-black italic uppercase tracking-tight">{data.username}</h4>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Rank {data.rank} Operative</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black text-primary italic uppercase tracking-tighter leading-none">LVL {data.level}</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between text-[10px] font-black text-white/30 uppercase tracking-widest">
            <span>Progress to level up</span>
            <span>{data.xp % 1000} / 1000 XP</span>
          </div>
          <Progress value={(data.xp % 1000) / 10} className="h-1.5" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Button className="h-18 text-xs font-black uppercase italic tracking-[0.2em] rounded-2xl bg-primary text-black hover:scale-[1.02] transition-all" onClick={() => router.push("/play")}>
          <RotateCcw className="w-5 h-5 mr-3" /> Play Again
        </Button>
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="h-14 rounded-2xl font-black uppercase italic tracking-widest text-[10px] border-white/10 hover:bg-white/5" onClick={() => router.push("/home")}>
            <Home className="w-4 h-4 mr-2" /> Home
          </Button>
          <Button variant="outline" className="h-14 rounded-2xl font-black uppercase italic tracking-widest text-[10px] border-white/10 hover:bg-white/5">
            <Share2 className="w-4 h-4 mr-2" /> Share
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