"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { GameButton } from "@/components/game/GameButton";
import { Zap, Sword, Target, Crown, ChevronLeft, Search, Users, Sparkles, Trophy } from "lucide-react";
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
    if (useEnergy(2)) {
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
          <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all group">
            <ChevronLeft className="w-6 h-6 group-hover:text-primary transition-colors" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="font-headline font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs text-primary italic drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">Mission Control</h1>
            <span className="text-sm lg:text-2xl font-black italic uppercase tracking-tighter">Battle Selection</span>
          </div>
          <div className="hud-panel px-4 lg:px-6 py-2 flex items-center gap-3 border-secondary/30 shadow-lg group">
            <Zap className="w-5 h-5 text-secondary fill-secondary/20 animate-pulse" />
            <div className="flex flex-col items-start leading-none gap-1">
               <span className="text-[8px] font-black uppercase tracking-widest text-secondary/60">Energy</span>
               <span className="text-sm lg:text-lg font-black font-headline italic tracking-tighter">{data.energy}/10</span>
            </div>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-10 py-10 flex-1 overflow-y-auto no-scrollbar">
          {/* Main Featured Mode */}
          <div 
            onClick={() => setShowConfirm(true)}
            className="relative min-h-[450px] lg:min-h-[550px] w-full rounded-[4rem] overflow-hidden glass-card group cursor-pointer transition-all active:scale-[0.98] border-primary/40 shadow-[0_0_80px_rgba(167,139,250,0.15)] flex flex-col items-center justify-center text-center p-12 hover:border-primary/60"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-black to-black z-0" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(167,139,250,0.25),transparent_100%)] opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="absolute top-10 flex items-center gap-4 bg-destructive/90 backdrop-blur-md px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-2xl z-10 border border-white/20 animate-pulse">
               <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_white]" /> Ranked Combat Area
            </div>
            
            <div className="flex flex-col items-center gap-10 relative z-10">
              <div className="w-40 h-40 lg:w-56 lg:h-56 rounded-[3.5rem] bg-primary/20 flex items-center justify-center shadow-[0_0_100px_rgba(167,139,250,0.4)] group-hover:scale-110 transition-all duration-700 border border-primary/40 p-10 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-50" />
                <Sword className="w-full h-full text-white relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
              </div>
              <div className="space-y-4">
                <h3 className="text-5xl lg:text-8xl font-black font-headline uppercase tracking-tighter italic leading-none drop-shadow-2xl">Ranked Duel</h3>
                <p className="text-[10px] lg:text-xl text-white/50 font-black uppercase tracking-[0.5em] italic">Climb Tiers • Earn IQ • Secure Status</p>
              </div>
              
              <div className="flex items-center gap-4 text-xs lg:text-lg font-black text-secondary uppercase tracking-[0.3em] bg-black/60 backdrop-blur-xl px-10 py-4 rounded-full border border-white/10 shadow-2xl mt-6 group-hover:bg-secondary/10 group-hover:border-secondary/30 transition-all italic">
                Cost: 2 <Zap className="w-6 h-6 fill-secondary" />
              </div>
            </div>
          </div>

          {/* Sub Modes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-20">
             <div className="relative h-56 lg:h-72 w-full rounded-[3.5rem] overflow-hidden glass-card border-white/5 group cursor-pointer transition-all active:scale-95 shadow-2xl flex items-center p-8 lg:p-14 gap-10 hover:border-secondary/40">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-black to-black" />
                <div className="w-24 h-24 lg:w-36 lg:h-36 rounded-[2.5rem] bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/20 group-hover:rotate-12 transition-transform duration-500 p-8">
                   <Target className="w-full h-full text-white" />
                </div>
                <div className="space-y-4 relative z-10">
                   <div className="flex flex-col gap-2">
                      <h3 className="text-3xl lg:text-5xl font-black font-headline uppercase tracking-tight italic leading-none">Simulation</h3>
                      <span className="text-[10px] lg:text-xs text-secondary font-black uppercase tracking-[0.4em] drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">Learning Module</span>
                   </div>
                   <p className="text-[9px] lg:text-sm text-white/40 font-black uppercase tracking-[0.25em] leading-relaxed">No Stakes • No Energy • Pure Training</p>
                </div>
             </div>

             <div className="relative h-56 lg:h-72 w-full rounded-[3.5rem] overflow-hidden glass-card border-white/5 group cursor-pointer transition-all active:scale-95 shadow-2xl flex items-center p-8 lg:p-14 gap-10 hover:border-yellow-400/40">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-black to-black" />
                <div className="w-24 h-24 lg:w-36 lg:h-36 rounded-[2.5rem] bg-yellow-400/10 flex items-center justify-center shrink-0 border border-yellow-400/20 group-hover:-rotate-12 transition-transform duration-500 p-8">
                   <Trophy className="w-full h-full text-white" />
                </div>
                <div className="space-y-4 relative z-10">
                   <div className="flex flex-col gap-2">
                      <h3 className="text-3xl lg:text-5xl font-black font-headline uppercase tracking-tight italic leading-none text-yellow-400">Grand Draw</h3>
                      <span className="text-[10px] lg:text-xs text-yellow-500 font-black uppercase tracking-[0.4em] drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]">Elite Tier Events</span>
                   </div>
                   <p className="text-[9px] lg:text-sm text-white/40 font-black uppercase tracking-[0.25em] leading-relaxed">Smartphone Prizes • Ticket Entry • High Stakes</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Matchmaking Overlay */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-2xl bg-background/95 backdrop-blur-3xl border-primary/20 p-20 rounded-[5rem] shadow-[0_0_200px_rgba(167,139,250,0.3)] outline-none border-t-4 border-t-primary/40">
          <div className="flex flex-col items-center text-center gap-14 py-10">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/30 blur-[120px] animate-pulse rounded-full" />
                <div className="w-48 h-48 lg:w-72 lg:h-72 border-[12px] lg:border-[20px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center shadow-2xl">
                   <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-full bg-primary/10 flex items-center justify-center animate-pulse shadow-inner border border-primary/20">
                      <Search className="w-16 h-16 lg:w-24 lg:h-24 text-primary drop-shadow-[0_0_20px_rgba(167,139,250,1)]" />
                   </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-secondary rounded-[2.5rem] p-6 border-[10px] border-background shadow-2xl animate-float">
                  <Users className="w-8 h-8 lg:w-12 lg:h-12 text-black" />
                </div>
             </div>
             <div className="space-y-6">
                <h2 className="text-5xl lg:text-7xl font-black font-headline uppercase tracking-tighter italic leading-none drop-shadow-2xl">Searching...</h2>
                <div className="flex flex-col gap-4">
                  <p className="text-[10px] lg:text-base text-white/40 uppercase tracking-[0.6em] font-black italic">Syncing with Rival Sector...</p>
                  <div className="flex justify-center gap-6 mt-8">
                    <div className="w-4 h-4 lg:w-6 lg:h-6 rounded-full bg-primary animate-bounce shadow-[0_0_20px_rgba(167,139,250,1)]" />
                    <div className="w-4 h-4 lg:w-6 lg:h-6 rounded-full bg-secondary animate-bounce shadow-[0_0_20px_rgba(6,182,212,1)] [animation-delay:200ms]" />
                    <div className="w-4 h-4 lg:w-6 lg:h-6 rounded-full bg-primary animate-bounce shadow-[0_0_20px_rgba(167,139,250,1)] [animation-delay:400ms]" />
                  </div>
                </div>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Entry Authorization */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-xl glass-card border-white/10 p-16 rounded-[4rem] shadow-2xl outline-none">
           <DialogHeader>
              <DialogTitle className="font-headline font-black uppercase text-center mb-10 tracking-[0.5em] italic text-[10px] lg:text-xs text-white/40">Battle Authorization</DialogTitle>
           </DialogHeader>
           <div className="space-y-16 text-center">
              <div className="flex flex-col items-center gap-10">
                 <div className="w-36 h-36 lg:w-48 lg:h-48 rounded-[3.5rem] glass flex items-center justify-center border-primary/30 relative shadow-inner group">
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                    <Sword className="w-20 h-20 lg:w-28 lg:h-28 text-primary relative z-10 transition-transform group-hover:scale-110" />
                 </div>
                 <div className="space-y-4">
                    <p className="text-[10px] lg:text-xs font-black uppercase tracking-[0.4em] text-white/50">Deployment Cost</p>
                    <div className="flex items-center justify-center gap-6 text-6xl lg:text-8xl font-black italic text-primary drop-shadow-[0_0_25px_rgba(167,139,250,0.6)]">
                       <Zap className="w-12 h-12 lg:w-16 lg:h-16 fill-primary" /> 2 Units
                    </div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                 <GameButton variant="outline" className="h-20 text-lg rounded-[2.5rem]" onClick={() => setShowConfirm(false)}>Abort</GameButton>
                 <GameButton variant="primary" className="h-20 text-lg rounded-[2.5rem]" onClick={startMatch} glow>Deploy</GameButton>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}