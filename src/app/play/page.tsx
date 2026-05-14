"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { GameButton } from "@/components/game/GameButton";
import { Zap, Sword, Target, Crown, ChevronLeft, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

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
      }, 3000);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36">
        {/* Header - Fixed & Refined */}
        <div className="p-6 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5">
          <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:bg-white/10 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="font-headline font-black uppercase tracking-[0.2em] text-sm">Mission Hub</h1>
          <div className="glass-card px-4 py-2 rounded-2xl flex items-center gap-3 border-secondary/30">
            <Zap className="w-4 h-4 text-secondary fill-secondary/20" />
            <span className="text-xs font-black font-headline italic">{data.energy}/10</span>
          </div>
        </div>

        <div className="px-6 space-y-8 overflow-y-auto no-scrollbar pt-8">
          {/* Mode 1: Ranked - High Stakes Design */}
          <div 
            onClick={() => setShowConfirm(true)}
            className="relative h-56 w-full rounded-[2.5rem] overflow-hidden glass-card group cursor-pointer transition-all active:scale-95 border-primary/30"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-black/40 to-black/80" />
            <div className="absolute top-6 left-6 bg-destructive px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-lg z-10">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" /> Live Now
            </div>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center gap-4">
              <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center shadow-[0_0_40px_rgba(167,139,250,0.4)] group-hover:scale-110 transition-transform duration-500 border border-primary/40">
                <Sword className="w-10 h-10 text-white" />
              </div>
              <div className="space-y-1">
                <h3 className="text-3xl font-black font-headline uppercase tracking-tighter italic leading-none">Ranked Duel</h3>
                <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.2em]">Stakes: 200 Coins • Elo Gained</p>
              </div>
            </div>
            
            <div className="absolute bottom-6 right-8 flex items-center gap-2 text-[10px] font-black text-secondary uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full border border-white/10">
               Entry: 2 <Zap className="w-3 h-3 fill-secondary" />
            </div>
          </div>

          {/* Mode 2: Practice - Refined */}
          <div className="relative h-44 w-full rounded-[2rem] overflow-hidden glass-card border-white/10 group cursor-pointer transition-all active:scale-95">
             <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-black/40 to-black/80" />
             <div className="absolute inset-0 flex items-center p-8 gap-8">
                <div className="w-16 h-16 rounded-[1.5rem] bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/30 group-hover:rotate-12 transition-transform">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-2">
                   <h3 className="text-xl font-black font-headline uppercase tracking-tight italic leading-none">Training Grounds</h3>
                   <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.2em]">No Risk • Infinite Practice</p>
                   <p className="text-[10px] text-secondary font-black uppercase tracking-widest italic">Free Entry</p>
                </div>
             </div>
          </div>

          {/* Mode 3: Tournament - Refined */}
          <div className="relative h-44 w-full rounded-[2rem] overflow-hidden glass-card border-yellow-400/20 group cursor-pointer transition-all active:scale-95">
             <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-black/40 to-black/80" />
             <div className="absolute inset-0 flex items-center p-8 gap-8">
                <div className="w-16 h-16 rounded-[1.5rem] bg-yellow-400/10 flex items-center justify-center shrink-0 border border-yellow-400/30 group-hover:-rotate-12 transition-transform">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-2">
                   <h3 className="text-xl font-black font-headline uppercase tracking-tight italic leading-none">Grand Finals</h3>
                   <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.2em]">Weekly Rewards • Real Prizes</p>
                   <p className="text-[10px] text-yellow-400 font-black uppercase tracking-widest italic">Entry: 1 Golden Ticket</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Matchmaking Overlay - High Fidelity */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-[340px] bg-background/95 backdrop-blur-3xl border-primary/20 p-10 rounded-[3rem] shadow-[0_0_100px_rgba(139,92,246,0.2)]">
          <div className="flex flex-col items-center text-center gap-10 py-6">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[60px] animate-pulse rounded-full" />
                <div className="w-28 h-28 border-[6px] border-primary/20 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center">
                   <Search className="w-12 h-12 text-primary animate-pulse" />
                </div>
             </div>
             <div className="space-y-3">
                <h2 className="text-3xl font-black font-headline uppercase tracking-tighter italic italic">Finding Rival</h2>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-black italic">Syncing Arena Nodes...</p>
             </div>
             <div className="flex gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce" />
                <div className="w-2.5 h-2.5 rounded-full bg-secondary animate-bounce [animation-delay:200ms]" />
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce [animation-delay:400ms]" />
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Entry Confirm - High Fidelity */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-[340px] glass-card border-white/10 p-8 rounded-[2.5rem] shadow-2xl">
           <DialogHeader>
              <DialogTitle className="font-headline font-black uppercase text-center mb-6 tracking-[0.2em] italic text-sm">Arena Verification</DialogTitle>
           </DialogHeader>
           <div className="space-y-10 text-center">
              <div className="flex flex-col items-center gap-6">
                 <div className="w-24 h-24 rounded-3xl glass flex items-center justify-center border-primary/30 relative">
                    <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full" />
                    <Sword className="w-12 h-12 text-primary relative z-10" />
                 </div>
                 <div className="space-y-2">
                    <p className="text-xs font-black uppercase tracking-widest text-white/50">Authorize Entrance</p>
                    <div className="flex items-center justify-center gap-3 text-2xl font-black italic text-primary">
                       <Zap className="w-6 h-6 fill-primary" /> 2 Units
                    </div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <GameButton variant="outline" onClick={() => setShowConfirm(false)}>Abort</GameButton>
                 <GameButton variant="primary" onClick={startMatch}>Deploy</GameButton>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}