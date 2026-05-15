"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { Trophy, Coins, Zap, Share2, RotateCcw, Home, ChevronLeft } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const score = parseInt(searchParams.get("score") || "0");
  const { data } = useGameData();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isVictory = score > 0;
  const xpGained = score + 200;
  const coinsGained = Math.floor(score / 4);

  if (!mounted) return null;

  return (
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-12 lg:py-16 overflow-y-auto no-scrollbar">
      
      <div className="flex items-center justify-between mb-12">
         <Link href="/home" className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center hover:bg-white/10">
            <ChevronLeft className="w-5 h-5 text-white/40" />
         </Link>
         <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Round Finished</span>
         <div className="w-10" />
      </div>

      <div className="flex flex-col items-center gap-8 animate-in zoom-in-95 duration-500">
         
         <div className="relative">
            <div className={cn(
               "absolute inset-0 blur-[60px] opacity-20 rounded-full",
               isVictory ? "bg-primary" : "bg-destructive"
            )} />
            <div className={cn(
               "w-32 h-32 lg:w-40 lg:h-40 rounded-full flex items-center justify-center relative z-10 border-4 shadow-2xl",
               isVictory ? "border-primary bg-primary/10" : "border-destructive bg-destructive/10"
            )}>
               <Trophy className={cn(
                  "w-16 h-16 lg:w-20 lg:h-20",
                  isVictory ? "text-primary" : "text-destructive"
               )} />
            </div>
         </div>

         <div className="text-center space-y-2">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
              {isVictory ? 'Great Job!' : 'Nice Try!'}
            </h1>
            <p className="text-white/40 uppercase tracking-widest font-bold text-[9px]">Session Summary</p>
         </div>

         <div className="w-full grid grid-cols-2 gap-4">
            <div className="glass-panel rounded-3xl p-6 flex flex-col items-center text-center gap-3 border-primary/20 bg-primary/5">
               <Zap className="w-5 h-5 text-primary" />
               <div className="space-y-0.5">
                  <span className="text-[9px] font-bold uppercase text-white/30 tracking-wider">Experience</span>
                  <h4 className="text-2xl font-bold text-primary">+{xpGained}</h4>
               </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 flex flex-col items-center text-center gap-3 border-yellow-500/20 bg-yellow-500/5">
               <Coins className="w-5 h-5 text-yellow-500" />
               <div className="space-y-0.5">
                  <span className="text-[9px] font-bold uppercase text-white/30 tracking-wider">Coins Earned</span>
                  <h4 className="text-2xl font-bold text-yellow-500">+{coinsGained}</h4>
               </div>
            </div>
         </div>

         <div className="w-full glass-panel rounded-[2rem] p-8 border-white/5 space-y-6 bg-black/20">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl border border-white/10 overflow-hidden">
                     <img src={data.avatar} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-lg font-bold">{data.username}</span>
                     <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Level {data.level} Player</span>
                  </div>
               </div>
               <div className="text-right">
                  <span className="text-[9px] font-bold text-primary/60 uppercase">Total Score</span>
                  <p className="text-2xl font-bold">{score.toLocaleString()}</p>
               </div>
            </div>

            <div className="space-y-2">
               <div className="flex justify-between text-[9px] font-bold uppercase text-white/40">
                  <span>Level Progress</span>
                  <span>{data.xp % 1000} / 1000 XP</span>
               </div>
               <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${(data.xp % 1000) / 10}%` }} 
                  />
               </div>
            </div>
         </div>

         <div className="w-full flex flex-col gap-3 pt-4">
            <GameButton className="w-full h-16 text-lg rounded-2xl" variant="primary" onClick={() => router.push("/play")} glow>
              <RotateCcw className="w-5 h-5 mr-3" /> Play Again
            </GameButton>
            <div className="grid grid-cols-2 gap-3">
               <button 
                onClick={() => router.push("/home")}
                className="h-14 bg-white/5 hover:bg-white/10 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2"
               >
                  <Home className="w-4 h-4" /> Go Home
               </button>
               <button 
                className="h-14 bg-white/5 hover:bg-white/10 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2"
               >
                  <Share2 className="w-4 h-4" /> Share
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <SceneContainer>
      <Suspense fallback={<div className="flex-1 flex items-center justify-center font-bold uppercase tracking-widest text-white/20 animate-pulse">Loading Results...</div>}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}