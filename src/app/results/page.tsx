
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { Trophy, Coins, Zap, Share2, RotateCcw, Home, ChevronLeft } from "lucide-react";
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

  const isVictory = score > 600;
  const xpGained = score + 500;
  const coinsGained = Math.floor(score / 2);

  if (!mounted) return null;

  return (
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-10 lg:py-12 overflow-y-auto no-scrollbar pb-32">
      
      <header className="flex items-center justify-between mb-10">
         <Link href="/home" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all">
            <ChevronLeft className="w-5 h-5 text-white/30" />
         </Link>
         <div className="text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-primary mb-0.5 italic">TERMINATED</p>
            <span className="text-[10px] font-black italic uppercase tracking-[0.2em] text-white/20">{mode} protocol</span>
         </div>
         <div className="w-10" />
      </header>

      <div className="flex flex-col items-center gap-10 animate-in zoom-in-95 duration-500">
         
         <div className="relative group">
            <div className={cn(
               "absolute inset-0 blur-[80px] opacity-10 rounded-full",
               isVictory ? "bg-primary" : "bg-white/10"
            )} />
            <div className={cn(
               "w-40 h-40 lg:w-56 lg:h-56 flex items-center justify-center relative z-10 border-2 bg-black shadow-xl",
               isVictory ? "border-primary" : "border-white/10"
            )}>
               <Trophy className={cn(
                  "w-20 h-20 lg:w-28 lg:h-28",
                  isVictory ? "text-primary drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]" : "text-white/20"
               )} />
            </div>
         </div>

         <div className="text-center space-y-2">
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter italic leading-none text-white">
              {isVictory ? 'DOMINATED' : 'COMPLETE'}
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.6em] text-white/20 italic">SCORE: {score.toLocaleString()}</p>
         </div>

         <div className="w-full grid grid-cols-2 gap-4">
            <div className="p-6 bg-black/40 border border-primary/20 text-center space-y-3 relative">
               <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
               <div className="w-8 h-8 bg-primary/10 flex items-center justify-center mx-auto">
                 <Zap className="w-4 h-4 text-primary" />
               </div>
               <div className="space-y-0.5">
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">INTELLIGENCE_XP</span>
                  <h4 className="text-3xl font-black tracking-tighter text-white italic">+{xpGained}</h4>
               </div>
            </div>

            <div className="p-6 bg-black/40 border border-white/10 text-center space-y-3 relative">
               <div className="w-8 h-8 bg-white/5 flex items-center justify-center mx-auto">
                 <Coins className="w-4 h-4 text-white/60" />
               </div>
               <div className="space-y-0.5">
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">CURRENCY</span>
                  <h4 className="text-3xl font-black tracking-tighter text-white italic">+{coinsGained}</h4>
               </div>
            </div>
         </div>

         <div className="w-full p-8 bg-black/60 border border-white/5 space-y-6 shadow-xl relative">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 border border-white/10 p-1 bg-black relative">
                     <img src={data.avatar} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-xl font-black uppercase tracking-tight italic text-white leading-none mb-1">{data.username}</span>
                     <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.1em] italic">LVL {data.level} OPERATIVE</span>
                  </div>
               </div>
               <div className="text-right">
                  <span className="text-[8px] font-black text-primary uppercase italic tracking-widest">RANK</span>
                  <p className="text-2xl font-black tracking-tighter text-white italic">{data.rank.toUpperCase()}</p>
               </div>
            </div>

            <div className="space-y-3">
               <div className="flex justify-between text-[9px] font-black uppercase text-white/20 italic tracking-[0.2em]">
                  <span>XP_PROGRESS</span>
                  <span>{data.xp % 1000}/1000 XP</span>
               </div>
               <SegmentedProgress value={(data.xp % 1000) / 10} segments={15} className="h-1.5" />
            </div>
         </div>

         <div className="w-full flex flex-col gap-4 mt-4">
            <GameButton className="w-full h-16 text-lg rounded-none italic" variant="primary" onClick={() => router.push("/play")} glow>
              <RotateCcw className="w-5 h-5 mr-3" /> RESTART_SESSION
            </GameButton>
            <div className="grid grid-cols-2 gap-4">
               <button 
                onClick={() => router.push("/home")}
                className="h-14 border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] italic transition-all flex items-center justify-center gap-3 hover:bg-white/5 text-white/30 hover:text-white"
               >
                  <Home className="w-4 h-4" /> HUB
               </button>
               <button 
                className="h-14 border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] italic transition-all flex items-center justify-center gap-3 hover:bg-white/5 text-white/30 hover:text-white"
               >
                  <Share2 className="w-4 h-4" /> SIGNAL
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
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-[10px] font-black text-white/10 uppercase tracking-[0.5em] animate-pulse italic">DECRYPTING...</div>}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}
