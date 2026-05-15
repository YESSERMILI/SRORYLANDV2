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
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-12 lg:py-16 overflow-y-auto no-scrollbar">
      
      <header className="flex items-center justify-between mb-16">
         <Link href="/home" className="w-12 h-12 hud-glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-5 h-5 text-white/40" />
         </Link>
         <div className="text-center">
            <p className="text-technical text-[9px] text-primary mb-1">Session_Protocol_Finalized</p>
            <span className="text-sm font-black italic uppercase tracking-widest text-white/40">{mode} Complete</span>
         </div>
         <div className="w-12" />
      </header>

      <div className="flex flex-col items-center gap-10 animate-in zoom-in-95 duration-700">
         
         <div className="relative group">
            <div className={cn(
               "absolute inset-0 blur-[100px] opacity-20 rounded-full transition-all group-hover:opacity-40",
               isVictory ? "bg-primary" : "bg-destructive"
            )} />
            <div className={cn(
               "w-40 h-40 lg:w-48 lg:h-48 rounded-[3rem] flex items-center justify-center relative z-10 border-2 bg-black/60 shadow-2xl transition-transform group-hover:scale-105",
               isVictory ? "border-primary" : "border-destructive"
            )}>
               <Trophy className={cn(
                  "w-20 h-20 lg:w-24 lg:h-24",
                  isVictory ? "text-primary drop-shadow-[0_0_20px_rgba(0,242,255,0.5)]" : "text-destructive"
               )} />
            </div>
         </div>

         <div className="text-center space-y-3">
            <h1 className="text-6xl lg:text-8xl font-black uppercase italic tracking-tighter leading-none">
              {isVictory ? 'Victory' : 'Finished'}
            </h1>
            <p className="text-technical text-[10px] text-white/20 tracking-[0.5em]">Sector Score: {score.toLocaleString()}</p>
         </div>

         <div className="w-full grid grid-cols-2 gap-5">
            <div className="hud-panel rounded-[2rem] p-8 flex flex-col items-center text-center gap-4 border-primary/20 bg-primary/5">
               <Zap className="w-6 h-6 text-primary" />
               <div className="space-y-1">
                  <span className="text-[9px] font-black text-white/30 uppercase tracking-widest italic">Intelligence Gain</span>
                  <h4 className="text-3xl font-black italic tracking-tighter text-primary">+{xpGained}</h4>
               </div>
            </div>

            <div className="hud-panel rounded-[2rem] p-8 flex flex-col items-center text-center gap-4 border-yellow-500/20 bg-yellow-500/5">
               <Coins className="w-6 h-6 text-yellow-500" />
               <div className="space-y-1">
                  <span className="text-[9px] font-black text-white/30 uppercase tracking-widest italic">Currency Extracted</span>
                  <h4 className="text-3xl font-black italic tracking-tighter text-yellow-500">+{coinsGained}</h4>
               </div>
            </div>
         </div>

         <div className="w-full hud-panel rounded-[2.5rem] p-10 border-white/5 space-y-8 bg-black/40 shadow-2xl">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl border border-white/10 p-1 bg-black/60">
                     <img src={data.avatar} alt="Profile" className="w-full h-full object-cover rounded-xl" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-xl font-black italic uppercase tracking-tight">{data.username}</span>
                     <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Level {data.level} Operative</span>
                  </div>
               </div>
               <div className="text-right">
                  <span className="text-[9px] font-black text-primary uppercase italic">Personal Rank</span>
                  <p className="text-3xl font-black italic tracking-tighter">{data.rank}</p>
               </div>
            </div>

            <div className="space-y-3">
               <div className="flex justify-between text-[9px] font-black uppercase text-white/20 italic tracking-widest">
                  <span>Level Progress</span>
                  <span>{data.xp % 1000} / 1000 XP</span>
               </div>
               <SegmentedProgress value={(data.xp % 1000) / 10} segments={20} className="h-2" />
            </div>
         </div>

         <div className="w-full flex flex-col gap-4 mt-8 pb-10">
            <GameButton className="w-full h-20 text-xl rounded-2xl" variant="primary" onClick={() => router.push("/play")} glow>
              <RotateCcw className="w-6 h-6 mr-3" /> Re-Deploy Session
            </GameButton>
            <div className="grid grid-cols-2 gap-4">
               <button 
                onClick={() => router.push("/home")}
                className="h-16 hud-glass rounded-2xl text-[10px] font-black uppercase italic transition-all flex items-center justify-center gap-3 hover:bg-white/10"
               >
                  <Home className="w-5 h-5 text-white/40" /> Command Center
               </button>
               <button 
                className="h-16 hud-glass rounded-2xl text-[10px] font-black uppercase italic transition-all flex items-center justify-center gap-3 hover:bg-white/10"
               >
                  <Share2 className="w-5 h-5 text-white/40" /> Signal Broadcast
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
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-technical text-white/10 animate-pulse">Decrypting_Results...</div>}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}
