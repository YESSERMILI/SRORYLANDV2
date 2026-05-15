"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ChevronLeft, Cpu, AlertTriangle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Session',
    desc: 'Competitive data protocol for global benchmarks.',
    icon: ShieldCheck,
    cost: 2,
    color: 'primary',
    category: 'Competitive'
  },
  {
    id: 'casual',
    title: 'Casual Link',
    desc: 'Simulated environment for neural recalibration.',
    icon: Brain,
    cost: 0,
    color: 'secondary',
    category: 'Training'
  },
  {
    id: 'event',
    title: 'Elite Circuit',
    desc: 'Timed tournament protocols with high rewards.',
    icon: Trophy,
    cost: 5,
    color: 'amber-500',
    category: 'Special'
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
      }, 2500);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-32 w-full min-h-screen pb-32 lg:pb-8">
        <header className="p-6 lg:p-10 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-12 h-12 glass-panel rounded-xl flex items-center justify-center hover:border-primary/40 transition-all shadow-lg">
            <ChevronLeft className="w-6 h-6 text-white/50" />
          </Link>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl lg:text-4xl font-black italic uppercase leading-none tracking-tighter text-white">SELECT_PROTOCOL</h1>
            <p className="text-[9px] font-black text-primary uppercase tracking-[0.4em] mt-2">NETWORK_AUTHORIZATION_REQUIRED</p>
          </div>
          <div className="glass-panel px-5 py-2.5 rounded-xl flex items-center gap-3 border-primary/20 bg-primary/5">
            <Zap className="w-4 h-4 text-primary fill-primary/20" />
            <span className="text-sm font-black text-white">{data.energy}/10</span>
          </div>
        </header>

        <div className="w-full max-w-6xl mx-auto px-6 lg:px-12 py-10 flex flex-col gap-10 flex-1">
          {/* Main Hero Mode */}
          <div 
            onClick={() => handleModeClick(MODES[0])}
            className="glass-panel min-h-[350px] lg:min-h-[450px] w-full group cursor-pointer rounded-[2.5rem] flex flex-col items-center justify-center text-center p-10 hover:border-primary transition-all relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-80" />
            <div className="flex flex-col items-center gap-10 relative z-10">
              <div className="w-28 h-28 lg:w-40 lg:h-40 rounded-3xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-105 transition-transform duration-500 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                <ShieldCheck className="w-16 h-16 lg:w-24 lg:h-24 text-primary" />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] italic">SECURE_COMPETITIVE_LINK</span>
                <h3 className="text-4xl lg:text-6xl font-black tracking-tighter italic uppercase leading-tight text-white">RANKED ARENA</h3>
                <p className="text-sm lg:text-lg text-white/40 max-w-sm mx-auto font-medium">Verify your intelligence tier and compete for global status benchmarks.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-16 lg:pb-0">
             {MODES.slice(1).map((mode) => (
               <div 
                 key={mode.id}
                 onClick={() => handleModeClick(mode)}
                 className="glass-panel p-8 lg:p-12 flex items-center gap-8 group cursor-pointer hover:border-primary/40 rounded-[2rem] transition-all"
               >
                  <div className="w-20 h-20 lg:w-28 lg:h-28 glass-panel rounded-2xl flex items-center justify-center shrink-0 border border-white/5 group-hover:border-primary/30 transition-all shadow-inner">
                     <mode.icon className={cn("w-10 h-10 lg:w-14 lg:h-14 text-white/20 group-hover:text-primary transition-all duration-300", mode.id === 'event' && 'group-hover:text-amber-500')} />
                  </div>
                  <div className="space-y-2 flex-1">
                     <span className="text-[9px] font-black text-primary uppercase tracking-widest italic">{mode.category}</span>
                     <h3 className="text-2xl lg:text-3xl font-black italic uppercase text-white leading-none">{mode.title}</h3>
                     <p className="text-[10px] lg:text-xs text-white/30 leading-relaxed font-medium uppercase tracking-tight">{mode.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Syncing Dialog */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-xs lg:max-w-md glass-panel p-12 lg:p-20 rounded-[3rem] border-primary/20 outline-none flex flex-col items-center bg-black/95">
          <div className="flex flex-col items-center text-center gap-10 py-4 w-full">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[60px] animate-pulse rounded-full" />
                <div className="w-28 h-28 lg:w-40 lg:h-40 border-[10px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center shadow-2xl">
                   <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-full bg-black flex items-center justify-center border border-primary/10">
                      <Cpu className="w-10 h-10 lg:w-14 lg:h-14 text-primary animate-pulse" />
                   </div>
                </div>
             </div>
             <div className="space-y-3">
                <h2 className="text-3xl lg:text-5xl font-black tracking-tighter italic uppercase text-white">SYNCING...</h2>
                <p className="text-[10px] text-primary font-black uppercase tracking-[0.5em] italic">Establishing Neural Pathway</p>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Entry Confirmation */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-sm lg:max-w-md glass-panel p-10 lg:p-14 rounded-[2.5rem] outline-none border-white/10 bg-black/95">
           <DialogHeader>
              <DialogTitle className="text-[10px] font-black text-center mb-8 tracking-[0.5em] italic uppercase text-white/20">ACCESS_CLEARANCE_PROTOCOL</DialogTitle>
           </DialogHeader>
           <div className="space-y-12 text-center">
              <div className="flex flex-col items-center gap-8">
                 <div className="w-24 h-24 glass-panel rounded-3xl flex items-center justify-center border-primary/30 bg-primary/5 shadow-inner">
                    <selectedMode.icon className="w-12 h-12 text-primary" />
                 </div>
                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Protocol Cost</p>
                    <div className="flex items-center justify-center gap-4 text-5xl lg:text-7xl font-black italic tracking-tighter text-white">
                       {selectedMode.cost > 0 ? (
                         <>
                          <Zap className="w-8 h-8 lg:w-10 lg:h-10 text-primary fill-primary" /> {selectedMode.cost}
                         </>
                       ) : (
                         <span className="text-primary/60">00</span>
                       )}
                    </div>
                 </div>
              </div>
              
              {selectedMode.cost > data.energy && (
                 <div className="flex items-center gap-4 p-5 bg-destructive/10 border border-destructive/20 rounded-2xl">
                    <AlertTriangle className="w-6 h-6 text-destructive shrink-0" />
                    <span className="text-xs font-black text-destructive text-left leading-tight uppercase italic tracking-tighter">System Error: Insufficient neural energy for protocol entry.</span>
                 </div>
              )}

              <div className="grid grid-cols-2 gap-5">
                 <button className="h-16 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black transition-all uppercase italic border border-white/10 text-white/40" onClick={() => setShowConfirm(false)}>ABORT_LINK</button>
                 <button 
                  className="h-16 bg-primary text-black rounded-2xl text-[10px] font-black transition-all disabled:opacity-30 uppercase italic shadow-[0_0_30px_rgba(16,185,129,0.4)]" 
                  onClick={startMatch} 
                  disabled={selectedMode.cost > data.energy}
                >
                  INITIATE_ENTRY
                </button>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}
