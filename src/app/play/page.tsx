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
    desc: 'Authorized competitive extracted data protocol for global standings.',
    icon: ShieldCheck,
    cost: 2,
    color: 'primary',
    category: 'Competitive'
  },
  {
    id: 'casual',
    title: 'Casual Link',
    desc: 'Simulated environment for neural recalibration. No energy cost.',
    icon: Brain,
    cost: 0,
    color: 'secondary',
    category: 'Training'
  },
  {
    id: 'event',
    title: 'Elite Circuit',
    desc: 'Timed tournament protocols with high-value coin yields.',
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
      }, 3000);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-32 w-full min-h-screen pb-32 lg:pb-12">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-12 h-12 hud-panel-solid rounded-xl flex items-center justify-center hover:border-primary/40 active:scale-95 transition-all">
            <ChevronLeft className="w-6 h-6 text-white/50" />
          </Link>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl lg:text-4xl font-black italic uppercase leading-none tracking-tighter text-white">Select Protocol</h1>
            <p className="text-[9px] font-black text-primary uppercase tracking-[0.5em] mt-2">Neural_Interface_v4.2</p>
          </div>
          <div className="hud-panel-solid px-5 py-2.5 rounded-xl flex items-center gap-3">
            <Zap className="w-4 h-4 text-primary fill-primary/20" />
            <span className="text-sm font-black text-white">{data.energy} / 10</span>
          </div>
        </header>

        <div className="w-full max-w-6xl mx-auto px-4 lg:px-10 py-10 flex flex-col gap-10 flex-1">
          {/* Main Hero Card */}
          <div 
            onClick={() => handleModeClick(MODES[0])}
            className="hud-panel-solid tactical-border min-h-[400px] lg:min-h-[500px] w-full group cursor-pointer rounded-[2rem] flex flex-col items-center justify-center text-center p-10 hover:border-primary shadow-2xl relative transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-60" />
            <div className="flex flex-col items-center gap-10 relative z-10">
              <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-[2rem] bg-primary/10 flex items-center justify-center border border-primary/20 shadow-inner group-hover:scale-110 transition-transform duration-700">
                <ShieldCheck className="w-16 h-16 lg:w-24 lg:h-24 text-primary" />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] lg:text-xs font-black text-primary uppercase tracking-[0.4em] italic">Authorized Competitive Entry</span>
                <h3 className="text-4xl lg:text-7xl font-black tracking-tighter italic uppercase leading-tight text-white">RANKED ARENA</h3>
                <p className="text-sm lg:text-lg text-white/40 max-w-md mx-auto font-medium">Calibrate your neural links and compete for global status benchmarks.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-20 lg:pb-0">
             {MODES.slice(1).map((mode) => (
               <div 
                 key={mode.id}
                 onClick={() => handleModeClick(mode)}
                 className="hud-panel-solid p-8 lg:p-12 flex items-center gap-8 group cursor-pointer hover:border-primary/40 rounded-[2rem] transition-all"
               >
                  <div className="w-20 h-20 lg:w-28 lg:h-28 hud-panel-solid rounded-2xl flex items-center justify-center shrink-0 border border-white/10 group-hover:border-primary/30 transition-all">
                     <mode.icon className={cn("w-10 h-10 lg:w-14 lg:h-14 text-white/20 group-hover:text-primary transition-all duration-500", mode.id === 'event' && 'group-hover:text-amber-500')} />
                  </div>
                  <div className="space-y-2 flex-1">
                     <span className="text-[9px] lg:text-[10px] font-black text-primary uppercase tracking-widest italic">{mode.category} PROTOCOL</span>
                     <h3 className="text-2xl lg:text-3xl font-black italic uppercase text-white leading-none">{mode.title}</h3>
                     <p className="text-[10px] lg:text-sm text-white/30 leading-relaxed font-medium uppercase tracking-tight">{mode.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      <Dialog open={isSearching}>
        <DialogContent className="max-w-md hud-panel-solid p-16 rounded-[3rem] border-primary/20 outline-none flex flex-col items-center">
          <DialogHeader className="sr-only">
            <DialogTitle>Establishing Link</DialogTitle>
            <DialogDescription>Connecting to the global environment.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center text-center gap-10 py-4 w-full">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[80px] animate-pulse rounded-full" />
                <div className="w-32 h-32 lg:w-48 lg:h-48 border-[10px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center">
                   <div className="w-20 h-20 lg:w-32 lg:h-32 rounded-full bg-black flex items-center justify-center border border-primary/10">
                      <Cpu className="w-10 h-10 lg:w-16 lg:h-16 text-primary animate-pulse" />
                   </div>
                </div>
             </div>
             <div className="space-y-3">
                <h2 className="text-3xl lg:text-5xl font-black tracking-tighter italic uppercase text-white">SYNCING...</h2>
                <p className="text-[10px] lg:text-[12px] text-primary font-black uppercase tracking-[0.5em] italic">Link Protocol Initialized</p>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md hud-panel-solid p-10 rounded-[2.5rem] outline-none border-white/10 shadow-2xl">
           <DialogHeader>
              <DialogTitle className="text-[10px] font-black text-center mb-10 tracking-[0.5em] italic uppercase text-white/30">Entry Authorization</DialogTitle>
           </DialogHeader>
           <div className="space-y-12 text-center">
              <div className="flex flex-col items-center gap-8">
                 <div className="w-24 h-24 lg:w-28 lg:h-28 hud-panel-solid rounded-[2rem] flex items-center justify-center border-primary/20 bg-black">
                    <selectedMode.icon className="w-12 h-12 text-primary" />
                 </div>
                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Energy Requirement</p>
                    <div className="flex items-center justify-center gap-4 text-5xl lg:text-7xl font-black italic tracking-tighter leading-none text-white">
                       {selectedMode.cost > 0 ? (
                         <>
                          <Zap className="w-8 h-8 lg:w-10 lg:h-10 text-primary fill-primary" /> {selectedMode.cost}
                         </>
                       ) : (
                         <span className="text-primary/60">FREE</span>
                       )}
                    </div>
                 </div>
              </div>
              
              {selectedMode.cost > data.energy && (
                 <div className="flex items-center gap-5 p-5 bg-destructive/10 border border-destructive/20 rounded-xl animate-in fade-in duration-300">
                    <AlertTriangle className="w-6 h-6 text-destructive shrink-0" />
                    <span className="text-[11px] font-black text-destructive text-left leading-tight uppercase italic tracking-tighter">Insufficient core energy for authorized session entry.</span>
                 </div>
              )}

              <div className="grid grid-cols-2 gap-5">
                 <button className="h-16 bg-white/5 hover:bg-white/10 rounded-2xl text-[11px] font-black transition-all uppercase italic border border-white/10 text-white/50" onClick={() => setShowConfirm(false)}>ABORT</button>
                 <button 
                  className="h-16 bg-primary text-black rounded-2xl text-[11px] font-black transition-all disabled:opacity-30 uppercase italic shadow-[0_0_30px_rgba(16,185,129,0.3)]" 
                  onClick={startMatch} 
                  disabled={selectedMode.cost > data.energy}
                >
                  CONFIRM_LINK
                </button>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}