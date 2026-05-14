"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { Trophy, Coins, Zap, Share2, RotateCcw, Home, Ticket, Star, TrendingUp } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";
import { cn } from "@/lib/utils";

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
    <div className="flex-1 flex flex-col p-6 items-center justify-center overflow-y-auto no-scrollbar py-20">
      <div className="w-full max-w-2xl flex flex-col items-center gap-12 animate-in zoom-in-95 duration-1000">
         
         {/* Hero Badge */}
         <div className="relative group">
            <div className={cn(
               "absolute inset-0 blur-[120px] animate-pulse rounded-full",
               isVictory ? "bg-yellow-400/30" : "bg-destructive/20"
            )} />
            <div className={cn(
               "w-44 h-44 lg:w-64 lg:h-64 rounded-[4rem] flex items-center justify-center rotate-45 relative z-10 border-[6px] lg:border-[10px] shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-110 duration-700",
               isVictory ? "border-yellow-400 bg-yellow-400/10 shadow-yellow-400/20" : "border-destructive bg-destructive/10 shadow-destructive/20"
            )}>
               <Trophy className={cn(
                  "w-24 h-24 lg:w-32 lg:h-32 -rotate-45 drop-shadow-2xl",
                  isVictory ? "text-yellow-400" : "text-destructive"
               )} />
            </div>
            {isVictory && <Star className="absolute -top-6 -right-6 w-20 h-20 text-yellow-400 animate-float opacity-50" />}
         </div>

         {/* Victory/Defeat Callout */}
         <div className="text-center space-y-4">
            <h1 className={cn(
               "text-7xl lg:text-9xl font-black font-headline uppercase tracking-tighter italic leading-none drop-shadow-2xl",
               isVictory ? "text-white" : "text-destructive"
            )}>
              {isVictory ? 'Victory' : 'Defeat'}
            </h1>
            <div className="flex items-center justify-center gap-4">
               <div className="h-px w-12 bg-white/20" />
               <p className="text-white/40 uppercase tracking-[0.5em] font-black text-[10px] lg:text-sm italic">Battle Finalized</p>
               <div className="h-px w-12 bg-white/20" />
            </div>
         </div>

         {/* Rewards HUD Grid */}
         <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-[3rem] p-8 space-y-6 border-primary/30 flex flex-col items-center text-center">
               <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-inner">
                  <Zap className="w-8 h-8 text-primary animate-pulse" />
               </div>
               <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">XP Acquired</span>
                  <h4 className="text-4xl lg:text-6xl font-black font-headline italic tracking-tighter text-primary">+{xpGained.toLocaleString()}</h4>
               </div>
            </div>

            <div className="glass-card rounded-[3rem] p-8 space-y-6 border-yellow-400/30 flex flex-col items-center text-center">
               <div className="w-16 h-16 rounded-2xl bg-yellow-400/10 flex items-center justify-center border border-yellow-400/20 shadow-inner">
                  <Coins className="w-8 h-8 text-yellow-400" />
               </div>
               <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Coins Gained</span>
                  <h4 className="text-4xl lg:text-6xl font-black font-headline italic tracking-tighter text-yellow-400">+{coinsGained.toLocaleString()}</h4>
               </div>
            </div>
         </div>

         {/* Progression Stats HUD */}
         <div className="w-full glass rounded-[3.5rem] p-10 border-white/5 space-y-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5">
               <TrendingUp className="w-32 h-32 text-white" />
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
               <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-[1.75rem] border-2 border-primary/40 p-1 bg-black/40 overflow-hidden shadow-xl">
                     <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-[1.25rem]" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-xl lg:text-3xl font-black italic uppercase tracking-tight">{data.username}</span>
                     <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em]">{data.rank} Rank Sector</span>
                  </div>
               </div>
               <div className="text-right">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">Season Standing</span>
                  <p className="text-3xl lg:text-5xl font-black italic tracking-tighter text-white">#42</p>
               </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-white/5">
               <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 italic">Tier Progression</span>
                  <span className="text-[10px] font-black text-primary italic">LVL {data.level} NEXT IN {1000 - data.xp} IQ</span>
               </div>
               <div className="p-1 glass rounded-full border-white/5 bg-black/40">
                  <div className="h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(167,139,250,0.6)] animate-in slide-in-from-left duration-1000" style={{ width: '75%' }} />
               </div>
            </div>
         </div>

         {/* Action HUD */}
         <div className="w-full flex flex-col md:flex-row gap-6">
            <GameButton className="flex-1 h-20 text-xl italic rounded-[2.5rem]" variant="primary" onClick={() => router.push("/play")} glow>
              <RotateCcw className="w-6 h-6 mr-3" /> Deploy Again
            </GameButton>
            <div className="flex flex-1 gap-6">
               <GameButton variant="outline" className="flex-1 h-20 text-lg rounded-[2.5rem]" onClick={() => router.push("/home")}>
                  <Home className="w-6 h-6 mr-3" /> Hub
               </GameButton>
               <GameButton variant="outline" className="flex-1 h-20 text-lg rounded-[2.5rem]">
                  <Share2 className="w-6 h-6 mr-3" /> Share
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
      <Suspense fallback={<div className="flex-1 flex items-center justify-center font-black uppercase tracking-[0.5em] text-white/20 italic animate-pulse">Calculating Rewards...</div>}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}