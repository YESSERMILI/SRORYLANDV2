
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { Trophy, Coins, Zap, Share2, RotateCcw, Home } from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { useEffect, useState, Suspense } from "react";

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

  if (!mounted) return null;

  return (
    <div className="flex-1 flex flex-col p-6 items-center justify-center overflow-y-auto no-scrollbar">
      <div className="w-full max-w-[300px] flex flex-col items-center gap-8 animate-in zoom-in duration-700">
         {/* Result Badge */}
         <div className="relative">
            <div className={isVictory ? "absolute inset-0 bg-yellow-400/20 blur-3xl animate-pulse" : "absolute inset-0 bg-red-500/20 blur-3xl"} />
            <div className={`w-32 h-32 rounded-[2rem] flex items-center justify-center rotate-45 relative z-10 border-4 ${isVictory ? 'border-yellow-400 bg-yellow-400/10' : 'border-red-500 bg-red-500/10'}`}>
               <Trophy className={`w-16 h-16 -rotate-45 ${isVictory ? 'text-yellow-400' : 'text-red-500'}`} />
            </div>
         </div>

         {/* Typography */}
         <div className="text-center space-y-2">
            <h1 className={`text-6xl font-black font-headline uppercase tracking-tighter italic ${isVictory ? 'text-white' : 'text-red-500'}`}>
              {isVictory ? 'Victory' : 'Defeat'}
            </h1>
            <p className="text-muted-foreground uppercase tracking-[0.3em] font-bold text-xs">Battle Finalized</p>
         </div>

         {/* Rewards Card */}
         <div className="w-full glass rounded-[2rem] p-6 space-y-6 border-white/10">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                     <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[10px] font-black uppercase text-muted-foreground">XP Gained</span>
                     <span className="text-lg font-black font-headline">+{score + 500}</span>
                  </div>
               </div>
               <div className="flex items-center gap-3 text-right">
                  <div className="flex flex-col">
                     <span className="text-[10px] font-black uppercase text-muted-foreground">Loot Earned</span>
                     <span className="text-lg font-black font-headline text-yellow-400">+{score / 2}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center">
                     <Coins className="w-5 h-5 text-yellow-400" />
                  </div>
               </div>
            </div>

            <div className="pt-4 border-t border-white/5 space-y-2">
               <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  <span>Rank Progress</span>
                  <span className="text-primary">{data.rank}</span>
               </div>
               <div className="h-2 bg-black/40 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-3/4 animate-in slide-in-from-left duration-1000" />
               </div>
            </div>
         </div>

         {/* CTAs */}
         <div className="w-full flex flex-col gap-3">
            <GameButton className="h-14" variant="primary" onClick={() => router.push("/play")}>
              <RotateCcw className="w-5 h-5 mr-2" /> Rematch
            </GameButton>
            <div className="grid grid-cols-2 gap-3">
               <GameButton variant="outline" onClick={() => router.push("/home")}>
                  <Home className="w-5 h-5 mr-2" /> Home
               </GameButton>
               <GameButton variant="outline">
                  <Share2 className="w-5 h-5 mr-2" /> Share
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
      <Suspense fallback={<div>Loading Results...</div>}>
        <ResultsContent />
      </Suspense>
    </SceneContainer>
  );
}
