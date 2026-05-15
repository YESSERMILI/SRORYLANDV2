"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { Trophy, Coins, Zap, Share2, RotateCcw, Home, ChevronLeft, ArrowRight } from "lucide-react";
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
    <div className="flex-1 flex flex-col w-full max-w-3xl mx-auto px-6 py-10 lg:py-16 overflow-y-auto no-scrollbar pb-32">
      
      <header className="flex items-center justify-between mb-16">
         <Link href="/home" className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all">
            <ChevronLeft className="w-6 h-6 text-white/30" />
         </Link>
         <div className="text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary mb-1 italic">SESSION_TERMINATED</p>
            <span className="text-[11px] font-black italic uppercase tracking-[0.3em] text-white/20">{mode} protocol finalized</span>
         </div>
         <div className="w-12" />
      </header>

      <div className="flex flex-col items-center gap-12 animate-in zoom-in-95 duration-700">
         
         <div className="relative group">
            <div className={cn(
               "absolute inset-0 blur-[120px] opacity-20 rounded-full",
               isVictory ? "bg-primary" : "bg-white/10"
            )} />
            <div className={cn(
               "w-48 h-48 lg:w-64 lg:h-64 flex items-center justify-center relative z-10 border-2 bg-black shadow-2xl transition-transform group-hover:scale-105",
               isVictory ? "border-primary" : "border-white/10"
            )}>
               <Trophy className={cn(
                  "w-24 h-24 lg:w-32 lg:h-32",
                  isVictory ? "text-primary drop-shadow-[0_0_40px_rgba(255,102,0,0.4)]" : "text-white/20"
               )} />
            </div>
         </div>

         <div className="text-center space-y-4">
            <h1 className="text-7xl lg:text-9xl font-black uppercase tracking-tighter italic leading-none text-white">
              {isVictory ? 'DOMINATED' : 'COMPLETE'}
            </h1>
            <p className="text-[11px] font-black uppercase tracking-[0.8em] text-white/20 italic">FINAL_SCORE: {score.toLocaleString()}</p>
         </div>

         <div className="w-full grid grid-cols-2 gap-6">
            <div className="p-8 bg-black/40 border border-primary/20 text-center space-y-4 relative">
               <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
               <div className="w-10 h-10 bg-primary/10 flex items-center justify-center mx-auto">
                 <Zap className="w-5 h-5 text-primary" />
               </div>
               <div className="space-y-1">
                  <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">INTELLIGENCE_XP</span>
                  <h4 className="text-4xl font-black tracking-tighter text-white italic">+{xpGained}</h4>
               </div>
            </div>

            <div className="p-8 bg-black/40 border border-white/10 text-center space-y-4 relative">
               <div className="w-10 h-10 bg-white/5 flex items-center justify-center mx-auto">
                 <Coins className="w-5 h-5 text-white/60" />
               </div>
               <div className="space-y-1">
                  <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">CREDIT_CURRENCY</span>
                  <h4 className="text-4xl font-black tracking-tighter text-white italic">+{coinsGained}</h4>
               </div>
            </div>
         </div>

         <div className="w-full p-10 bg-black/60 border border-white/5 space-y-8 shadow-2xl relative">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 border border-white/10 p-1.5 bg-black overflow-hidden relative">
                     <img src={data.avatar} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-2xl font-black uppercase tracking-tight italic text-white leading-none mb-1">{data.username}</span>
                     <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] italic">LVL {data.level} OPERATIVE</span>
                  </div>
               </div>
               <div className="text-right">
                  <span className="text-[9px] font-black text-primary uppercase italic tracking-widest">RANK_SECTOR</span>
                  <p className="text-3xl font-black tracking-tighter text-white italic">{data.rank.toUpperCase()}</p>
               </div>
            </div>

            <div className="space-y-4">
               <div className="flex justify-between text-[10px] font-black uppercase text-white/20 italic tracking-[0.4em]">
                  <span>STABILITY_PROGRESS</span>
                  <span>{data.xp % 1000} / 1000 XP</span>
               </div>
               <SegmentedProgress value={(data.xp % 1000) / 10} segments={20} className="h-2" colorClassName="bg-primary" />
            </div>
         </div>

         <div className="w-full flex flex-col gap-6 mt-6">
            <GameButton className="w-full h-20 text-xl rounded-none italic" variant="primary" onClick={() => router.push("/play")} glow>
              <RotateCcw className="w-6 h-6 mr-4" /> RESTART_PROTOCOL
            </GameButton>
            <div className="grid grid-cols-2 gap-6">
               <button 
                onClick={() => router.push("/home")}
                className="h-16 border border-white/10 text-[11px] font-black uppercase tracking-[0.4em] italic transition-all flex items-center justify-center gap-4 hover:bg-white/5 text-white/40 hover:text-white"
               >
                  <Home className="w-5 h-5" /> HUB
               </button>
               <button 
                className="h-16 border border-white/10 text-[11px] font-black uppercase tracking-[0.4em] italic transition-all flex items-center justify-center gap-4 hover:bg-white/5 text-white/40 hover:text-white"
               >
                  <Share2 className="w-5 h-5" /> SIGNAL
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
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-[11px] font-black text-white/10 uppercase tracking-[1em] animate-pulse italic">DECRYPTING_FINAL_STATUS...</div>}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}