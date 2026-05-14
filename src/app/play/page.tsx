"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { GameButton } from "@/components/game/GameButton";
import { Zap, Sword, Target, Crown, ChevronLeft, Search, Users, Trophy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function PlayPage() {
  const router = useRouter();
  const { data, useEnergy } = useGameData();
  const [isSearching, setIsSearching] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const startMatch = () => {
    if (data.energy >= 2) {
      useEnergy(2);
      setShowConfirm(false);
      setIsSearching(true);
      setTimeout(() => {
        router.push("/arena");
      }, 3500);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36 max-w-md mx-auto w-full">
        {/* Hub Header */}
        <header className="p-6 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5">
          <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="font-headline font-black uppercase tracking-[0.3em] text-[10px] text-primary">Combat Hub</h1>
            <span className="text-sm font-black italic uppercase tracking-tight">Select Mission</span>
          </div>
          <div className="glass-card px-4 py-2 rounded-2xl flex items-center gap-3 border-secondary/30 shadow-lg">
            <Zap className="w-4 h-4 text-secondary fill-secondary/20" />
            <span className="text-xs font-black font-headline italic tracking-tighter">{data.energy}/10</span>
          </div>
        </header>

        <div className="px-6 space-y-8 overflow-y-auto no-scrollbar pt-8 flex-1">
          {/* Mode 1: Ranked - High Stakes */}
          <div 
            onClick={() => setShowConfirm(true)}
            className="relative h-60 w-full rounded-[3rem] overflow-hidden glass-card group cursor-pointer transition-all active:scale-95 border-primary/40 shadow-[0_0_50px_rgba(139,92,246,0.1)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-black/60 to-black/90 z-0" />
            <div className="absolute top-6 left-6 bg-destructive/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-xl z-10 border border-white/10">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" /> Live Arena
            </div>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center gap-5 z-10">
              <div className="w-24 h-24 rounded-[2rem] bg-primary/20 flex items-center justify-center shadow-[0_0_60px_rgba(167,139,250,0.3)] group-hover:scale-110 transition-transform duration-700 border border-primary/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                <Sword className="w-12 h-12 text-white relative z-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl font-black font-headline uppercase tracking-tighter italic leading-none">Ranked Duel</h3>
                <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.3em]">Win Rewards • Gain Elo • 1v1</p>
              </div>
            </div>
            
            <div className="absolute bottom-6 left-0 right-0 flex justify-center z-10">
               <div className="flex items-center gap-3 text-[10px] font-black text-secondary uppercase tracking-widest bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-lg">
                  Deploy Cost: 2 <Zap className="w-3.5 h-3.5 fill-secondary" />
               </div>
            </div>
          </div>

          {/* Mode 2: Training & Others */}
          <div className="grid grid-cols-1 gap-6 pb-12">
            <div className="relative h-44 w-full rounded-[2.5rem] overflow-hidden glass-card border-white/10 group cursor-pointer transition-all active:scale-95 shadow-xl">
               <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-black/60 to-black/90" />
               <div className="absolute inset-0 flex items-center p-8 gap-8">
                  <div className="w-20 h-20 rounded-[1.75rem] bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/30 group-hover:rotate-12 transition-transform duration-500 shadow-inner">
                    <Target className="w-10 h-10 text-white" />
                  </div>
                  <div className="space-y-3">
                     <div className="flex flex-col">
                        <h3 className="text-2xl font-black font-headline uppercase tracking-tight italic leading-none">Training</h3>
                        <span className="text-[9px] text-secondary font-black uppercase tracking-[0.2em] mt-1">Practice Mode</span>
                     </div>
                     <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.2em] leading-relaxed">No Stakes • Instant Play • Refine Skills</p>
                  </div>
               </div>
            </div>

            <div className="relative h-44 w-full rounded-[2.5rem] overflow-hidden glass-card border-yellow-400/20 group cursor-pointer transition-all active:scale-95 shadow-xl">
               <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-black/60 to-black/90" />
               <div className="absolute inset-0 flex items-center p-8 gap-8">
                  <div className="w-20 h-20 rounded-[1.75rem] bg-yellow-400/10 flex items-center justify-center shrink-0 border border-yellow-400/30 group-hover:-rotate-12 transition-transform duration-500 shadow-inner">
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                  <div className="space-y-3">
                     <div className="flex flex-col">
                        <h3 className="text-2xl font-black font-headline uppercase tracking-tight italic leading-none">Grand Draw</h3>
                        <span className="text-[9px] text-yellow-400 font-black uppercase tracking-[0.2em] mt-1">Golden Tournament</span>
                     </div>
                     <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.2em] leading-relaxed">Prizes: iPhone 16 • PS5 • Real Rewards</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Matchmaking Overlay */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-[360px] bg-background/95 backdrop-blur-3xl border-primary/20 p-12 rounded-[3.5rem] shadow-[0_0_120px_rgba(139,92,246,0.3)] outline-none">
          <div className="flex flex-col items-center text-center gap-10 py-6">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[80px] animate-pulse rounded-full" />
                <div className="w-32 h-32 border-[8px] border-primary/10 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center shadow-inner">
                   <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center animate-pulse">
                      <Search className="w-10 h-10 text-primary" />
                   </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-secondary rounded-full p-2 border-4 border-background shadow-xl">
                  <Users className="w-4 h-4 text-black" />
                </div>
             </div>
             <div className="space-y-4">
                <h2 className="text-3xl font-black font-headline uppercase tracking-tighter italic leading-none">Scanning Arena</h2>
                <div className="flex flex-col gap-1">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-[0.4em] font-black italic">Identifying Rival Nodes...</p>
                  <div className="flex justify-center gap-3 mt-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-secondary animate-bounce shadow-[0_0_10px_rgba(6,182,212,0.8)] [animation-delay:200ms]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce shadow-[0_0_10px_rgba(167,139,250,0.8)] [animation-delay:400ms]" />
                  </div>
                </div>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Entry Confirm */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-[360px] glass-card border-white/10 p-10 rounded-[3rem] shadow-2xl outline-none">
           <DialogHeader>
              <DialogTitle className="font-headline font-black uppercase text-center mb-8 tracking-[0.3em] italic text-[10px] text-white/60">Arena Authorization</DialogTitle>
           </DialogHeader>
           <div className="space-y-12 text-center">
              <div className="flex flex-col items-center gap-8">
                 <div className="w-28 h-28 rounded-[2.5rem] glass flex items-center justify-center border-primary/30 relative overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-full" />
                    <Sword className="w-12 h-12 text-primary relative z-10" />
                 </div>
                 <div className="space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Secure Connection</p>
                    <div className="flex items-center justify-center gap-4 text-4xl font-black italic text-primary drop-shadow-[0_0_15px_rgba(167,139,250,0.4)]">
                       <Zap className="w-8 h-8 fill-primary" /> 2 Units
                    </div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                 <GameButton variant="outline" className="h-16" onClick={() => setShowConfirm(false)}>Abort</GameButton>
                 <GameButton variant="primary" className="h-16" onClick={startMatch} glow>Deploy</GameButton>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}