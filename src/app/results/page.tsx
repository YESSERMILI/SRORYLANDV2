"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Button } from "@/components/ui/button";
import { Trophy, Coins, Zap, RotateCcw, Home, Share2 } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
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

  const isVictory = score > 600;

  return (
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-12 space-y-12">
      <header className="text-center space-y-2">
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Quiz Complete!</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{mode} session finished</p>
      </header>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-10 flex flex-col items-center gap-10 shadow-lg text-center">
        <div className="relative">
          <div className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-1000",
            isVictory ? "bg-amber-100 dark:bg-amber-900/20" : "bg-slate-100 dark:bg-slate-800"
          )}>
            <Trophy className={cn("w-12 h-12", isVictory ? "text-amber-500" : "text-slate-300")} />
          </div>
          {isVictory && (
            <div className="absolute inset-0 bg-amber-400 blur-3xl opacity-20 animate-pulse rounded-full" />
          )}
        </div>

        <div className="space-y-1">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Your Final Score</p>
          <h2 className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">{score.toLocaleString()}</h2>
        </div>

        <div className="w-full grid grid-cols-2 gap-4">
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl flex flex-col items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            <div className="text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">XP Gained</p>
              <p className="text-2xl font-black">+{score + 500}</p>
            </div>
          </div>
          <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl flex flex-col items-center gap-2">
            <Coins className="w-6 h-6 text-amber-500" />
            <div className="text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Credits</p>
              <p className="text-2xl font-black">+{Math.floor(score / 2)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl space-y-6">
        <div className="flex items-center gap-4">
          <img src={data.avatar} alt="Avatar" className="w-14 h-14 rounded-full border-2 border-primary" />
          <div className="flex-1">
            <h4 className="text-lg font-bold">{data.username}</h4>
            <p className="text-xs font-bold text-slate-400 uppercase">Level {data.level} Operative</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-primary">{data.rank}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Current Rank</p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-400">
            <span>XP Progress</span>
            <span>{data.xp % 1000}/1000</span>
          </div>
          <Progress value={(data.xp % 1000) / 10} className="h-2" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Button className="h-16 text-lg font-bold rounded-2xl" onClick={() => router.push("/play")}>
          <RotateCcw className="w-5 h-5 mr-3" /> Play Again
        </Button>
        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="h-14 rounded-2xl font-bold" onClick={() => router.push("/home")}>
            <Home className="w-4 h-4 mr-2" /> Back Home
          </Button>
          <Button variant="outline" className="h-14 rounded-2xl font-bold">
            <Share2 className="w-4 h-4 mr-2" /> Share Result
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <SceneContainer className="bg-slate-50 dark:bg-slate-950">
      <Suspense fallback={null}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}
