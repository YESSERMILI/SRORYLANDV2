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
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-12 lg:py-16 space-y-10">
      <header className="text-center space-y-3">
        <div className="inline-flex px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
          <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">Evaluation Finished</span>
        </div>
        <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white">MISSION COMPLETE</h1>
      </header>

      <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-10 flex flex-col items-center gap-10 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-3xl pointer-events-none" />
        
        <div className="relative">
          <div className={cn(
            "w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-1000",
            isVictory ? "bg-primary text-black shadow-lg" : "bg-white/5 text-white/20"
          )}>
            <Trophy className="w-10 h-10" />
          </div>
        </div>

        <div className="text-center space-y-1">
          <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em]">Final IQ Score</p>
          <h2 className="text-6xl lg:text-8xl font-black text-white tracking-tighter italic uppercase">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-2 gap-4">
          <div className="p-5 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            <div className="text-center leading-none">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">XP Reward</p>
              <p className="text-xl font-black italic text-white">+{score + 500}</p>
            </div>
          </div>
          <div className="p-5 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center gap-2">
            <Coins className="w-5 h-5 text-primary" />
            <div className="text-center leading-none">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">Credits</p>
              <p className="text-xl font-black italic text-white">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-white/5 p-6 rounded-[2rem] space-y-5">
        <div className="flex items-center gap-4">
          <img src={data.avatar} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-primary/50" />
          <div className="flex-1">
            <h4 className="text-lg font-black italic uppercase tracking-tight text-white">{data.username}</h4>
            <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Rank {data.rank} Operative</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-primary italic uppercase tracking-tighter leading-none">LVL {data.level}</p>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="flex justify-between text-[8px] font-black text-white/20 uppercase tracking-widest">
            <span>Next Level Protocol</span>
            <span>{data.xp % 1000} / 1000 XP</span>
          </div>
          <Progress value={(data.xp % 1000) / 10} className="h-1.5 bg-white/5" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button className="h-14 text-[10px] font-black uppercase italic tracking-widest rounded-xl bg-primary text-black hover:scale-[1.02] transition-all" onClick={() => router.push("/play")}>
          <RotateCcw className="w-4 h-4 mr-2" /> Start New Session
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-12 rounded-xl font-black uppercase italic tracking-widest text-[9px] border-white/10 hover:bg-white/5 text-white/60" onClick={() => router.push("/home")}>
            <Home className="w-3.5 h-3.5 mr-2" /> Home
          </Button>
          <Button variant="outline" className="h-12 rounded-xl font-black uppercase italic tracking-widest text-[9px] border-white/10 hover:bg-white/5 text-white/60">
            <Share2 className="w-3.5 h-3.5 mr-2" /> Export
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <SceneContainer className="bg-slate-950">
      <Suspense fallback={null}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}