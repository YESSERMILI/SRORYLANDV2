"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { Trophy, Coins, Zap, Share2, RotateCcw, Home, ChevronLeft, Target } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";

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

  const isVictory = score > 400;
  const xpGained = score + 200;
  const coinsGained = Math.floor(score / 4);

  if (!mounted) return null;

  return (
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-10 lg:py-12 overflow-y-auto no-scrollbar pb-32">
      
      <header className="flex items-center justify-between mb-12">
         <Link href="/home" className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center hover:bg-white/5 transition-all">
            <ChevronLeft className="w-5 h-5 text-white/30" />
         </Link>
         <div className="text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary mb-0.5">Session Result</p>
            <span className="text-xs font-black italic uppercase tracking-widest text-white/30">{mode} stage finalized</span>
         </div>
         <div className="w-10" />
      </header>

      <div className="flex flex-col items-center gap-10 animate-in zoom-in-95 duration-700">
         
         <div className="relative group">
            <div className={cn(
               "absolute inset-0 blur-[100px] opacity-10 rounded-full",
               isVictory ? "bg-primary" : "bg-destructive"
            )} />
            <div className={cn(
               "w-36 h-36 lg:w-44 lg:h-44 rounded-[2.5rem] flex items-center justify-center relative z-10 border-2 bg-background shadow-2xl transition-transform group-hover:scale-105",
               isVictory ? "border-primary" : "border-destructive"
            )}>
               <Trophy className={cn(
                  "w-16 h-16 lg:w-20 lg:h-20",
                  isVictory ? "text-primary drop-shadow-[0_0_20px_rgba(37,99,235,0.4)]" : "text-destructive"
               )} />
            </div>
         </div>

         <div className="text-center space-y-2">
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none text-white">
              {isVictory ? 'Victory' : 'Finished'}
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Final Score: {score.toLocaleString()}</p>
         </div>

         <div className="w-full grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl glass-panel border-primary/20 bg-primary/5 text-center space-y-3">
               <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                 <Zap className="w-4 h-4 text-primary" />
               </div>
               <div className="space-y-0.5">
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Intelligence Gain</span>
                  <h4 className="text-2xl font-black tracking-tighter text-white">+{xpGained}</h4>
               </div>
            </div>

            <div className="p-6 rounded-2xl glass-panel border-accent/20 bg-accent/5 text-center space-y-3">
               <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center mx-auto">
                 <Coins className="w-4 h-4 text-accent" />
               </div>
               <div className="space-y-0.5">
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Currency Gained</span>
                  <h4 className="text-2xl font-black tracking-tighter text-white">+{coinsGained}</h4>
               </div>
            </div>
         </div>

         <div className="w-full p-8 glass-panel rounded-[2.5rem] border-white/5 bg-white/[0.01] space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl border border-white/10 p-1 bg-background overflow-hidden">
                     <img src={data.avatar} alt="Profile" className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-lg font-black uppercase tracking-tight text-white">{data.username}</span>
                     <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Level {data.level} Nexus User</span>
                  </div>
               </div>
               <div className="text-right">
                  <span className="text-[8px] font-black text-primary uppercase italic">Rank Status</span>
                  <p className="text-2xl font-black tracking-tighter text-white">{data.rank}</p>
               </div>
            </div>

            <div className="space-y-3">
               <div className="flex justify-between text-[9px] font-black uppercase text-white/30 italic tracking-widest">
                  <span>Level Progress</span>
                  <span>{data.xp % 1000} / 1000 XP</span>
               </div>
               <SegmentedProgress value={(data.xp % 1000) / 10} segments={15} className="h-2" />
            </div>
         </div>

         <div className="w-full flex flex-col gap-4 mt-6">
            <GameButton className="w-full h-18 text-lg rounded-2xl" variant="primary" onClick={() => router.push("/play")} glow>
              <RotateCcw className="w-5 h-5 mr-3" /> Start New Session
            </GameButton>
            <div className="grid grid-cols-2 gap-4">
               <button 
                onClick={() => router.push("/home")}
                className="h-14 glass-panel rounded-xl text-[10px] font-black uppercase transition-all flex items-center justify-center gap-3 hover:bg-white/5"
               >
                  <Home className="w-4 h-4 text-white/40" /> Command Hub
               </button>
               <button 
                className="h-14 glass-panel rounded-xl text-[10px] font-black uppercase transition-all flex items-center justify-center gap-3 hover:bg-white/5"
               >
                  <Share2 className="w-4 h-4 text-white/40" /> Signal Signal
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
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-[10px] font-black text-white/10 uppercase animate-pulse">Syncing_Final_Report...</div>}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}