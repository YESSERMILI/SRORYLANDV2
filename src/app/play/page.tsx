
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { GameButton } from "@/components/game/GameButton";
import { Zap, Sword, Target, Crown, ChevronLeft, Info, Search } from "lucide-react";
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
      setIsSearching(true);
      setTimeout(() => {
        router.push("/arena");
      }, 2500);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32">
        {/* Header */}
        <div className="p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-10">
          <Link href="/home" className="w-10 h-10 glass rounded-xl flex items-center justify-center">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-headline font-black uppercase tracking-wider text-lg">Mission Hub</h1>
          <div className="glass px-3 py-1.5 rounded-xl flex items-center gap-2 border-secondary/20">
            <Zap className="w-4 h-4 text-secondary fill-secondary/20" />
            <span className="text-xs font-black font-headline">{data.energy}/10</span>
          </div>
        </div>

        <div className="px-6 space-y-6 overflow-y-auto no-scrollbar pt-4">
          {/* Mode 1: Ranked */}
          <div 
            onClick={() => setShowConfirm(true)}
            className="relative h-48 w-full rounded-2xl overflow-hidden glass border-primary/30 group cursor-pointer transition-all active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-black/80" />
            <div className="absolute top-4 left-4 bg-red-500/90 text-[8px] font-black uppercase px-2 py-0.5 rounded flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live Now
            </div>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                <Sword className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-black font-headline uppercase tracking-tight">Ranked Duel</h3>
              <p className="text-[10px] text-white/70 font-bold uppercase tracking-widest mt-1">Stakes: 200 Coins • Rank Points</p>
            </div>
            
            <div className="absolute bottom-4 right-4 flex items-center gap-1 text-[10px] font-black text-secondary uppercase">
               Entry: 2 <Zap className="w-3 h-3 fill-secondary" />
            </div>
          </div>

          {/* Mode 2: Practice */}
          <div className="relative h-40 w-full rounded-2xl overflow-hidden glass border-white/10 group cursor-pointer transition-all active:scale-95">
             <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 to-black/80" />
             <div className="absolute inset-0 flex items-center p-6 gap-6">
                <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center shrink-0">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                   <h3 className="text-xl font-black font-headline uppercase tracking-tight leading-none">Quick Play</h3>
                   <p className="text-[10px] text-white/70 font-bold uppercase tracking-widest mt-2">No Risk • Practice Training</p>
                   <p className="text-[10px] text-secondary font-black uppercase tracking-widest mt-1">Free Entry</p>
                </div>
             </div>
          </div>

          {/* Mode 3: Tournament */}
          <div className="relative h-40 w-full rounded-2xl overflow-hidden glass border-yellow-400/30 group cursor-pointer transition-all active:scale-95">
             <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/30 to-black/80" />
             <div className="absolute inset-0 flex items-center p-6 gap-6">
                <div className="w-16 h-16 rounded-2xl bg-yellow-400/20 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(250,204,21,0.2)]">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <div>
                   <h3 className="text-xl font-black font-headline uppercase tracking-tight leading-none">Grand Tournament</h3>
                   <p className="text-[10px] text-white/70 font-bold uppercase tracking-widest mt-2">Weekly Finals • Massive Loot</p>
                   <p className="text-[10px] text-yellow-400 font-black uppercase tracking-widest mt-1">Entry: 1 Golden Ticket</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Matchmaking Overlay */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-[320px] bg-background/95 backdrop-blur-xl border-primary/20 p-8 rounded-[2rem]">
          <div className="flex flex-col items-center text-center gap-8 py-4">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse rounded-full" />
                <div className="w-24 h-24 border-4 border-primary border-t-transparent rounded-full animate-spin relative z-10 flex items-center justify-center">
                   <Search className="w-10 h-10 text-primary animate-pulse" />
                </div>
             </div>
             <div className="space-y-2">
                <h2 className="text-2xl font-black font-headline uppercase tracking-tighter">Finding Opponent</h2>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Scanning Server Nodes...</p>
             </div>
             <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-secondary animate-bounce delay-100" />
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-200" />
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Entry Confirm */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-[320px] glass border-white/10 p-6 rounded-3xl">
           <DialogHeader>
              <DialogTitle className="font-headline font-black uppercase text-center mb-4">Ranked Entrance</DialogTitle>
           </DialogHeader>
           <div className="space-y-6 text-center">
              <div className="flex flex-col items-center gap-4">
                 <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center">
                    <Sword className="w-10 h-10 text-primary" />
                 </div>
                 <div className="space-y-1">
                    <p className="text-sm font-bold">Entry Fee Required</p>
                    <div className="flex items-center justify-center gap-2 text-primary font-black">
                       <Zap className="w-4 h-4 fill-primary" /> 2 Energy
                    </div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                 <GameButton variant="outline" onClick={() => setShowConfirm(false)}>Cancel</GameButton>
                 <GameButton variant="primary" onClick={startMatch}>Accept</GameButton>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}
