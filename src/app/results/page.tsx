"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { Trophy, Coins, Zap, Share2, RotateCcw, Home, Star, TrendingUp, ChevronLeft } from "lucide-react";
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
  const xpGained = score + 500;
  const coinsGained = Math.floor(score / 5);

  if (!mounted) return null;

  return (
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-12 lg:py-20 overflow-y-auto">
      
      {/* Top Navigation Emergency Escape */}
      <div className="flex items-center justify-between mb-12 w-full">
         <Link href="/home" className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all">
            <ChevronLeft className="w-5 h-5 text-white/40" />
         </Link>
         <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] italic">Session_Summary</span>
         <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="flex flex-col items-center gap-10 animate-in zoom-in-95 duration-700">
         
         {/* Hero Badge - Scaled for visibility */}
         <div className="relative group">
            <div className={cn(
               "absolute inset-0 blur-[80px] animate-pulse rounded-full",
               isVictory ? "bg-yellow-400/20" : "bg-destructive/10"
            )} />
            <div className={cn(
               "w-36 h-36 lg:w-48 lg:h-48 rounded-[3rem] flex items-center justify-center rotate-45 relative z-10 border-[4px] lg:border-[8px] shadow-2xl transition-transform group-hover:scale-105 duration-700",
               isVictory ? "border-yellow-400 bg-yellow-400/10 shadow-yellow-400/20" : "border-destructive bg-destructive/10 shadow-destructive/20"
            )}>
               <Trophy className={cn(
                  "w-16 h-16 lg:w-24 lg:h-24 -rotate-45 drop-shadow-2xl",
                  isVictory ? "text-yellow-400" : "text-destructive"
               )} />
            </div>
         </div>

         {/* Victory/Defeat Callout */}
         <div className="text-center space-y-3">
            <h1 className={cn(
               "text-6xl lg:text-8xl font-black font-headline uppercase tracking-tighter italic leading-none",
               isVictory ? "text-white" : "text-destructive"
            )}>
              {isVictory ? 'Victory' : 'Defeat'}
            </h1>
            <p className="text-white/40 uppercase tracking-[0.5em] font-black text-[9px] italic">Protocol Finalized</p>
         </div>

         {/* Rewards HUD Grid */}
         <div className="w-full grid grid-cols-2 gap-4 lg:gap-6">
            <div className="glass-panel rounded-[2rem] p-6 space-y-4 border-primary/20 flex flex-col items-center text-center">
               <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Zap className="w-5 h-5 text-primary" />
               </div>
               <div className="space-y-1">
                  <span className="text-[8px] font-black uppercase tracking-widest text-white/30">XP Gain</span>
                  <h4 className="text-2xl lg:text-4xl font-black font-headline italic tracking-tighter text-primary">+{xpGained}</h4>
               </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-6 space-y-4 border-yellow-400/20 flex flex-col items-center text-center">
               <div className="w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center border border-yellow-400/20">
                  <Coins className="w-5 h-5 text-yellow-400" />
               </div>
               <div className="space-y-1">
                  <span className="text-[8px] font-black uppercase tracking-widest text-white/30">Coins</span>
                  <h4 className="text-2xl lg:text-4xl font-black font-headline italic tracking-tighter text-yellow-400">+{coinsGained}</h4>
               </div>
            </div>
         </div>

         {/* Progression Stats HUD */}
         <div className="w-full glass-panel rounded-[2.5rem] p-8 border-white/5 space-y-8 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between relative z-10">
               <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl border border-primary/20 p-1 bg-black/40 overflow-hidden">
                     <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-xl" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-lg lg:text-xl font-black italic uppercase tracking-tight">{data.username}</span>
                     <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.4em]">{data.rank} Division</span>
                  </div>
               </div>
               <div className="text-right">
                  <span className="text-[8px] font-black uppercase tracking-widest text-primary/60">Season Rank</span>
                  <p className="text-2xl lg:text-3xl font-black italic tracking-tighter text-white">#42</p>
               </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-white/5">
               <div className="flex justify-between items-end">
                  <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white/40 italic">Mastery Progress</span>
                  <span className="text-[8px] font-black text-primary italic">LVL {data.level} // {(data.xp % 1000)} / 1000 XP</span>
               </div>
               <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000 shadow-[0_0_15px_rgba(0,242,255,0.4)]" 
                    style={{ width: `${(data.xp % 1000) / 10}%` }} 
                  />
               </div>
            </div>
         </div>

         {/* Action HUD - Fixed vertical arrangement for better mobile accessibility */}
         <div className="w-full flex flex-col gap-4 pt-4">
            <GameButton className="w-full h-20 text-xl italic rounded-[2rem]" variant="primary" onClick={() => router.push("/play")} glow>
              <RotateCcw className="w-6 h-6 mr-3" /> Start New Match
            </GameButton>
            <div className="grid grid-cols-2 gap-4">
               <GameButton variant="outline" className="h-16 text-sm rounded-[1.5rem]" onClick={() => router.push("/home")}>
                  <Home className="w-4 h-4 mr-2" /> Hub
               </GameButton>
               <GameButton variant="outline" className="h-16 text-sm rounded-[1.5rem]">
                  <Share2 className="w-4 h-4 mr-2" /> Share
               </GameButton>
            </div>
         </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <SceneContainer>
      <Suspense fallback={<div className="flex-1 flex items-center justify-center font-black uppercase tracking-[0.5em] text-white/20 italic animate-pulse">Syncing Standings...</div>}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}
