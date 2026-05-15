"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Sword, Trophy, Brain, Zap, ChevronLeft, Cpu, AlertTriangle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Mode',
    desc: 'Battle others to climb the leaderboard.',
    icon: ShieldCheck,
    cost: 2,
    color: 'primary',
    tier: 'Competition'
  },
  {
    id: 'sim',
    title: 'Practice Mode',
    desc: 'Sharpen your skills with no energy cost.',
    icon: Brain,
    cost: 0,
    color: 'secondary',
    tier: 'Training'
  },
  {
    id: 'event',
    title: 'Tournament',
    desc: 'Special events with massive prizes.',
    icon: Trophy,
    cost: 5,
    color: 'secondary',
    tier: 'Special Event'
  }
];

export default function PlayPage() {
  const router = useRouter();
  const { data, useEnergy } = useGameData();
  const [isSearching, setIsSearching] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedMode, setSelectedMode] = useState(MODES[0]);

  const handleModeClick = (mode: typeof MODES[0]) => {
    setSelectedMode(mode);
    setShowConfirm(true);
  };

  const startMatch = () => {
    if (selectedMode.cost === 0 || useEnergy(selectedMode.cost)) {
      setShowConfirm(false);
      setIsSearching(true);
      setTimeout(() => {
        router.push("/arena");
      }, 3000);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-28 lg:pb-0 lg:pl-28 w-full min-h-screen">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all border-white/10">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-1">Select Game Mode</h1>
            <span className="text-2xl lg:text-4xl font-black uppercase tracking-tighter">Play Arena</span>
          </div>
          <div className="glass-panel px-5 py-2.5 rounded-2xl flex items-center gap-3 border-primary/20 shadow-xl">
            <Zap className="w-4 h-4 text-primary fill-primary/20" />
            <span className="text-sm font-black italic">{data.energy}/10</span>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-10 py-10 flex flex-col gap-10 flex-1 overflow-y-auto no-scrollbar">
          {/* Main Mode Card */}
          <div 
            onClick={() => handleModeClick(MODES[0])}
            className="glass-panel min-h-[450px] lg:min-h-[550px] w-full group cursor-pointer border-primary/20 rounded-[3rem] flex flex-col items-center justify-center text-center p-12 hover:border-primary/40 transition-all shadow-3xl overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
            <div className="flex flex-col items-center gap-10 relative z-10">
              <div className="w-40 h-40 lg:w-56 lg:h-56 rounded-[2.5rem] bg-primary/10 flex items-center justify-center shadow-[0_0_100px_rgba(0,242,255,0.15)] group-hover:scale-105 transition-all duration-700 border border-primary/30 p-10">
                <selectedMode.icon className="w-full h-full text-primary drop-shadow-[0_0_20px_rgba(0,242,255,0.6)]" />
              </div>
              <div className="space-y-3">
                <h3 className="text-4xl lg:text-7xl font-black uppercase tracking-tighter leading-none">RANKED MATCH</h3>
                <p className="text-[11px] lg:text-sm text-white/40 font-bold uppercase tracking-[0.4em]">Climb the Leaderboards • Win Real Prizes</p>
              </div>
            </div>
          </div>

          {/* Secondary Modes Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-16">
             {MODES.slice(1).map((mode) => (
               <div 
                 key={mode.id}
                 onClick={() => handleModeClick(mode)}
                 className="glass-panel p-10 flex items-center gap-10 group cursor-pointer hover:border-white/20 transition-all rounded-[2.5rem] shadow-2xl bg-white/[0.01]"
               >
                  <div className="w-24 h-24 glass-panel rounded-3xl flex items-center justify-center shrink-0 border border-white/10 group-hover:border-primary/40 transition-all p-6 shadow-inner bg-black/40">
                     <mode.icon className="w-full h-full text-white/50 group-hover:text-primary transition-all duration-500" />
                  </div>
                  <div className="space-y-2.5 flex-1">
                     <span className="text-[10px] font-black text-primary tracking-[0.3em] uppercase">{mode.tier}</span>
                     <h3 className="text-2xl lg:text-3xl font-black uppercase leading-none">{mode.title}</h3>
                     <p className="text-xs text-white/30 font-bold uppercase tracking-widest">{mode.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Loading Match Dialog */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-2xl bg-background/95 backdrop-blur-3xl border-primary/30 p-16 rounded-[3rem] shadow-[0_0_150px_rgba(0,242,255,0.1)] outline-none flex flex-col items-center border-t-4 border-t-primary">
          <DialogHeader className="sr-only">
            <DialogTitle>Looking for Match</DialogTitle>
            <DialogDescription>Please wait while we connect you to the arena.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center text-center gap-12 py-8 w-full">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[120px] animate-pulse rounded-full" />
                <div className="w-44 h-44 lg:w-64 lg:h-64 border-[12px] lg:border-[16px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center">
                   <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-full bg-primary/5 flex items-center justify-center border border-primary/20">
                      <Cpu className="w-16 h-16 lg:w-24 lg:h-24 text-primary drop-shadow-[0_0_20px_rgba(0,242,255,0.8)] animate-pulse" />
                   </div>
                </div>
             </div>
             <div className="space-y-4">
                <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter leading-none">Connecting...</h2>
                <p className="text-[11px] lg:text-base text-white/30 uppercase tracking-[0.4em] font-black">Finding an opponent</p>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md glass-panel border-white/10 p-12 rounded-[2.5rem] shadow-4xl outline-none bg-black/90">
           <DialogHeader>
              <DialogTitle className="text-[10px] font-bold uppercase text-center mb-10 tracking-[0.4em] text-white/40">Game Confirmation</DialogTitle>
              <DialogDescription className="sr-only">Ready to start this match?</DialogDescription>
           </DialogHeader>
           <div className="space-y-12 text-center">
              <div className="flex flex-col items-center gap-10">
                 <div className="w-28 h-28 glass-panel rounded-[2rem] flex items-center justify-center border-primary/20 relative group overflow-hidden bg-black">
                    <selectedMode.icon className="w-14 h-14 text-primary relative z-10 transition-transform group-hover:scale-110" />
                 </div>
                 <div className="space-y-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Energy Required</p>
                    <div className={cn(
                      "flex items-center justify-center gap-4 text-6xl font-black",
                      selectedMode.cost > 0 ? "text-primary" : "text-secondary"
                    )}>
                       {selectedMode.cost > 0 ? (
                         <>
                          <Zap className="w-10 h-10 fill-primary" /> {selectedMode.cost}
                         </>
                       ) : (
                         "FREE"
                       )}
                    </div>
                 </div>
              </div>
              
              {selectedMode.cost > data.energy && (
                 <div className="flex items-center gap-4 p-5 bg-destructive/10 border border-destructive/20 rounded-2xl">
                    <AlertTriangle className="w-6 h-6 text-destructive shrink-0" />
                    <span className="text-xs font-bold text-destructive uppercase text-left leading-tight">You don't have enough energy for this game.</span>
                 </div>
              )}

              <div className="grid grid-cols-2 gap-5">
                 <button className="h-16 bg-white/5 hover:bg-white/10 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all" onClick={() => setShowConfirm(false)}>Cancel</button>
                 <button 
                  className="h-16 bg-primary text-black rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(0,242,255,0.25)] disabled:opacity-30" 
                  onClick={startMatch} 
                  disabled={selectedMode.cost > data.energy}
                >
                  Confirm
                </button>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}
