
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Sword, Trophy, Brain, Zap, ChevronLeft, Target, Shield, Globe, Cpu, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Grid',
    desc: 'Battle for status and premium tickets.',
    icon: Sword,
    cost: 2,
    color: 'primary',
    tier: 'Elite'
  },
  {
    id: 'sim',
    title: 'Simulation',
    desc: 'Zero stakes. Train your mental agility.',
    icon: Brain,
    cost: 0,
    color: 'secondary',
    tier: 'Training'
  },
  {
    id: 'event',
    title: 'Sector Raid',
    desc: 'High-risk event with exclusive gear.',
    icon: Trophy,
    cost: 5,
    color: 'secondary',
    tier: 'Legendary'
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
      }, 3500);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-24 w-full min-h-screen">
        <header className="p-4 lg:p-8 flex items-center justify-between sticky top-0 bg-background/40 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 hud-glass rounded-lg flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all border-white/10">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[9px] font-black text-primary tracking-[0.5em] uppercase italic">Sector_Deployment</h1>
            <span className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter">Mission Select</span>
          </div>
          <div className="hud-glass px-4 py-2 flex items-center gap-3 border-primary/20 shadow-lg group transition-all">
            <Zap className="w-4 h-4 text-primary fill-primary/20" />
            <span className="text-[11px] font-black italic">{data.energy}/10</span>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-8 flex flex-col gap-8 flex-1 overflow-y-auto no-scrollbar">
          
          {/* Main Hero Deployment */}
          <div 
            onClick={() => handleModeClick(MODES[0])}
            className="hud-panel min-h-[400px] lg:min-h-[500px] w-full group cursor-pointer border-primary/30 flex flex-col items-center justify-center text-center p-8 hover:border-primary transition-all shadow-[0_20px_60px_rgba(0,0,0,0.5)] cyber-grid-bg"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-50" />
            <div className="absolute top-6 flex items-center gap-2 bg-destructive/10 px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.3em] border border-destructive/20 z-10 italic text-destructive">
               <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-ping" /> Ranked Nodes Live
            </div>
            
            <div className="flex flex-col items-center gap-8 relative z-10">
              <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-2xl bg-primary/10 flex items-center justify-center shadow-[0_0_80px_rgba(195,100,50,0.2)] group-hover:scale-110 transition-all duration-700 border border-primary/30 p-8">
                <Sword className="w-full h-full text-primary drop-shadow-[0_0_15px_rgba(195,100,50,0.8)]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl lg:text-7xl font-black font-headline uppercase tracking-tighter italic leading-none drop-shadow-2xl">RANKED GRID</h3>
                <p className="text-[10px] lg:text-sm text-white/40 font-black uppercase tracking-[0.5em] italic">Climb Sector Ranks • Earn Tickets</p>
              </div>
              <div className="flex items-center gap-3 bg-black/60 backdrop-blur-xl px-8 py-3 rounded-lg border border-white/10 group-hover:border-primary/40 transition-all">
                <span className="text-[10px] font-black text-primary tracking-[0.3em]">COST: 2</span>
                <Zap className="w-4 h-4 text-primary fill-primary" />
              </div>
            </div>
          </div>

          {/* Sub Modules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
             {MODES.slice(1).map((mode) => (
               <div 
                 key={mode.id}
                 onClick={() => handleModeClick(mode)}
                 className="hud-panel p-8 flex items-center gap-8 group cursor-pointer hover:border-white/20 transition-all shadow-xl cyber-grid-bg"
               >
                  <div className="w-20 h-20 hud-glass rounded-xl flex items-center justify-center shrink-0 border border-white/10 group-hover:border-primary/40 transition-all p-5 shadow-inner">
                     <mode.icon className="w-full h-full text-white/60 group-hover:text-primary transition-all duration-500" />
                  </div>
                  <div className="space-y-2 flex-1">
                     <span className="text-[8px] font-black text-primary tracking-[0.4em] uppercase">{mode.tier}_PROTOCOL</span>
                     <h3 className="text-xl lg:text-2xl font-black italic uppercase leading-none">{mode.title}</h3>
                     <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest italic">{mode.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Syncing Overlay */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-2xl bg-background/95 backdrop-blur-3xl border-primary/30 p-16 rounded-2xl shadow-[0_0_150px_rgba(195,100,50,0.2)] outline-none flex flex-col items-center border-t-4 border-t-primary">
          <DialogTitle className="sr-only">Neural Grid Synchronizing</DialogTitle>
          <DialogDescription className="sr-only">Please wait while we establish a tactical link to the IQ Arena.</DialogDescription>
          <div className="flex flex-col items-center text-center gap-10 py-6 w-full">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[100px] animate-pulse rounded-full" />
                <div className="w-40 h-40 lg:w-56 lg:h-56 border-[12px] lg:border-[18px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center">
                   <div className="w-28 h-28 lg:w-40 lg:h-40 rounded-full bg-primary/5 flex items-center justify-center border border-primary/20">
                      <Cpu className="w-14 h-14 lg:w-20 lg:h-20 text-primary drop-shadow-[0_0_15px_rgba(195,100,50,1)] animate-pulse" />
                   </div>
                </div>
             </div>
             <div className="space-y-4">
                <h2 className="text-4xl lg:text-6xl font-black font-headline uppercase tracking-tighter italic leading-none">Grid Syncing...</h2>
                <p className="text-[10px] lg:text-sm text-white/30 uppercase tracking-[0.4em] font-black italic">Extracting Rival Intelligence</p>
                <div className="flex justify-center gap-4 mt-6">
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce shadow-[0_0_10px_rgba(195,100,50,1)]" />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce shadow-[0_0_10px_rgba(195,100,50,1)] [animation-delay:200ms]" />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce shadow-[0_0_10px_rgba(195,100,50,1)] [animation-delay:400ms]" />
                </div>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Deployment Confirmation */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md hud-glass border-white/10 p-10 rounded-2xl shadow-4xl outline-none">
           <DialogHeader>
              <DialogTitle className="text-[9px] font-black uppercase text-center mb-8 tracking-[0.4em] text-white/20 italic">Tactical Clearance</DialogTitle>
              <DialogDescription className="sr-only">Confirm deployment to the selected mission sector.</DialogDescription>
           </DialogHeader>
           <div className="space-y-12 text-center">
              <div className="flex flex-col items-center gap-8">
                 <div className="w-24 h-24 hud-glass rounded-2xl flex items-center justify-center border-primary/20 relative group overflow-hidden">
                    <selectedMode.icon className="w-12 h-12 text-primary relative z-10 transition-transform group-hover:scale-110" />
                 </div>
                 <div className="space-y-4">
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/40 italic">Energy Depletion</p>
                    <div className={cn(
                      "flex items-center justify-center gap-3 text-5xl font-black italic",
                      selectedMode.cost > 0 ? "text-primary" : "text-secondary"
                    )}>
                       {selectedMode.cost > 0 ? (
                         <>
                          <Zap className="w-8 h-8 fill-primary" /> {selectedMode.cost}
                         </>
                       ) : (
                         "FREE"
                       )}
                    </div>
                 </div>
              </div>
              
              {selectedMode.cost > data.energy && (
                 <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
                    <span className="text-[9px] font-black text-destructive uppercase text-left leading-tight">Insufficient energy core output. Wait for recharge.</span>
                 </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                 <button className="h-14 bg-white/5 hover:bg-white/10 rounded-lg text-[11px] font-black uppercase italic tracking-widest transition-all" onClick={() => setShowConfirm(false)}>Abort</button>
                 <button 
                  className="h-14 bg-primary text-black rounded-lg text-[11px] font-black uppercase italic tracking-widest transition-all shadow-[0_0_20px_rgba(195,100,50,0.3)] disabled:opacity-50" 
                  onClick={startMatch} 
                  disabled={selectedMode.cost > data.energy}
                >
                  Deploy
                </button>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}
