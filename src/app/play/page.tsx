
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { GameButton } from "@/components/game/GameButton";
import { Zap, Sword, Target, Crown, ChevronLeft, Search, Users, Shield } from "lucide-react";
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
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-24 w-full min-h-screen">
        {/* Hub Header HUD */}
        <header className="p-6 lg:p-8 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="font-headline font-black uppercase tracking-[0.3em] text-[10px] lg:text-xs text-primary">Combat Mission Hub</h1>
            <span className="text-sm lg:text-xl font-black italic uppercase tracking-tight">Select Arena Profile</span>
          </div>
          <div className="glass-card px-4 lg:px-6 py-2 rounded-2xl flex items-center gap-3 border-secondary/30 shadow-lg">
            <Zap className="w-4 h-4 text-secondary fill-secondary/20" />
            <span className="text-xs lg:text-base font-black font-headline italic tracking-tighter">{data.energy}/10</span>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-10 py-10 flex-1">
          {/* Featured Mode: Ranked Arena */}
          <div 
            onClick={() => setShowConfirm(true)}
            className="relative min-h-[400px] lg:min-h-[500px] w-full rounded-[3.5rem] overflow-hidden glass-card group cursor-pointer transition-all active:scale-[0.98] border-primary/40 shadow-[0_0_80px_rgba(139,92,246,0.15)] flex flex-col items-center justify-center text-center p-12"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-black/70 to-black/90 z-0" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.2),transparent_100%)]" />
            
            <div className="absolute top-8 left-1/2 -translate-x-1/2 lg:left-12 lg:translate-x-0 bg-destructive/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.25em] flex items-center gap-3 shadow-2xl z-10 border border-white/20">
              <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" /> Active Battle Sector
            </div>
            
            <div className="flex flex-col items-center gap-8 relative z-10">
              <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-[3rem] bg-primary/20 flex items-center justify-center shadow-[0_0_80px_rgba(167,139,250,0.4)] group-hover:scale-110 transition-transform duration-700 border border-primary/40 relative overflow-hidden p-8">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                <Sword className="w-full h-full text-white relative z-10" />
              </div>
              <div className="space-y-4">
                <h3 className="text-5xl lg:text-7xl font-black font-headline uppercase tracking-tighter italic leading-none">Ranked Duel</h3>
                <p className="text-xs lg:text-lg text-white/50 font-black uppercase tracking-[0.4em]">Earn Elo • Secure Loot • 1v1 Arena</p>
              </div>
              
              <div className="flex items-center gap-4 text-xs lg:text-base font-black text-secondary uppercase tracking-widest bg-black/60 backdrop-blur-md px-8 py-3 rounded-full border border-white/20 shadow-2xl mt-4">
                Deploy Cost: 2 <Zap className="w-5 h-5 fill-secondary" />
              </div>
            </div>
          </div>

          {/* Sub Modes Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
            <div className="relative h-48 lg:h-64 w-full rounded-[3rem] overflow-hidden glass-card border-white/10 group cursor-pointer transition-all active:scale-95 shadow-2xl flex items-center p-8 lg:p-12 gap-8">
               <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-black/60 to-black/90" />
               <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-[2rem] bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/30 group-hover:rotate-12 transition-transform duration-500 shadow-inner p-6">
                 <Target className="w-full h-full text-white" />
               </div>
               <div className="space-y-4 relative z-10">
                  <div className="flex flex-col">
                     <h3 className="text-3xl lg:text-4xl font-black font-headline uppercase tracking-tight italic leading-none">Simulation</h3>
                     <span className="text-[10px] lg:text-xs text-secondary font-black uppercase tracking-[0.3em] mt-2">Training Environment</span>
                  </div>
                  <p className="text-[10px] lg:text-sm text-white/40 font-black uppercase tracking-[0.2em] leading-relaxed">No Stakes • Instant Access • Skill Refinement</p>
               </div>
            </div>

            <div className="relative h-48 lg:h-64 w-full rounded-[3rem] overflow-hidden glass-card border-yellow-400/20 group cursor-pointer transition-all active:scale-95 shadow-2xl flex items-center p-8 lg:p-12 gap-8">
               <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-black/60 to-black/90" />
               <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-[2rem] bg-yellow-400/10 flex items-center justify-center shrink-0 border border-yellow-400/30 group-hover:-rotate-12 transition-transform duration-500 shadow-inner p-6">
                 <Crown className="w-full h-full text-white" />
               </div>
               <div className="space-y-4 relative z-10">
                  <div className="flex flex-col">
                     <h3 className="text-3xl lg:text-4xl font-black font-headline uppercase tracking-tight italic leading-none">Grand Draw</h3>
                     <span className="text-[10px] lg:text-xs text-yellow-400 font-black uppercase tracking-[0.3em] mt-2">Golden Championship</span>
                  </div>
                  <p className="text-[10px] lg:text-sm text-white/40 font-black uppercase tracking-[0.2em] leading-relaxed">Premium Prizes • High Stakes • Elite Entry</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Matchmaking Simulation Overlay */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-xl bg-background/95 backdrop-blur-3xl border-primary/20 p-16 rounded-[4rem] shadow-[0_0_150px_rgba(139,92,246,0.4)] outline-none">
          <div className="flex flex-col items-center text-center gap-12 py-10">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[100px] animate-pulse rounded-full" />
                <div className="w-40 h-40 lg:w-56 lg:h-56 border-[10px] lg:border-[16px] border-primary/10 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center shadow-inner">
                   <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-primary/5 flex items-center justify-center animate-pulse">
                      <Search className="w-12 h-12 lg:w-16 lg:h-16 text-primary" />
                   </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-secondary rounded-[2rem] p-4 border-8 border-background shadow-2xl">
                  <Users className="w-6 h-6 lg:w-8 lg:h-8 text-black" />
                </div>
             </div>
             <div className="space-y-6">
                <h2 className="text-4xl lg:text-6xl font-black font-headline uppercase tracking-tighter italic leading-none">Arena Search</h2>
                <div className="flex flex-col gap-4">
                  <p className="text-xs lg:text-sm text-muted-foreground uppercase tracking-[0.5em] font-black italic">Identifying Rival Signal...</p>
                  <div className="flex justify-center gap-4 mt-6">
                    <div className="w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-primary animate-bounce shadow-[0_0_15px_rgba(167,139,250,0.8)]" />
                    <div className="w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-secondary animate-bounce shadow-[0_0_15px_rgba(6,182,212,0.8)] [animation-delay:200ms]" />
                    <div className="w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-primary animate-bounce shadow-[0_0_15px_rgba(167,139,250,0.8)] [animation-delay:400ms]" />
                  </div>
                </div>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Entry Authorization */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-xl glass-card border-white/10 p-16 rounded-[4rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] outline-none">
           <DialogHeader>
              <DialogTitle className="font-headline font-black uppercase text-center mb-12 tracking-[0.4em] italic text-xs lg:text-sm text-white/60">Arena Authorization Protocol</DialogTitle>
           </DialogHeader>
           <div className="space-y-16 text-center">
              <div className="flex flex-col items-center gap-10">
                 <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-[3rem] glass flex items-center justify-center border-primary/30 relative overflow-hidden shadow-inner p-8">
                    <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
                    <Sword className="w-full h-full text-primary relative z-10" />
                 </div>
                 <div className="space-y-4">
                    <p className="text-[10px] lg:text-xs font-black uppercase tracking-[0.4em] text-white/40">Secure Combat Link</p>
                    <div className="flex items-center justify-center gap-6 text-5xl lg:text-7xl font-black italic text-primary drop-shadow-[0_0_20px_rgba(167,139,250,0.5)]">
                       <Zap className="w-10 h-10 lg:w-16 lg:h-16 fill-primary" /> 2 Units
                    </div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                 <GameButton variant="outline" className="h-20 text-lg" onClick={() => setShowConfirm(false)}>Abort</GameButton>
                 <GameButton variant="primary" className="h-20 text-lg" onClick={startMatch} glow>Deploy Now</GameButton>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}
