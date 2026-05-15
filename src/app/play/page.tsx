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
    title: 'Ranked Match',
    desc: 'Compete for global ranking and high rewards.',
    icon: ShieldCheck,
    cost: 2,
    color: 'primary',
    category: 'Competitive'
  },
  {
    id: 'casual',
    title: 'Casual Practice',
    desc: 'Learn at your own pace with no energy cost.',
    icon: Brain,
    cost: 0,
    color: 'secondary',
    category: 'Training'
  },
  {
    id: 'event',
    title: 'Pro Tournament',
    desc: 'Elite events with specialized prize pools.',
    icon: Trophy,
    cost: 5,
    color: 'amber-500',
    category: 'Featured'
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
      <div className="flex-1 flex flex-col lg:pl-32 w-full min-h-screen pb-32 lg:pb-10">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 lg:w-12 lg:h-12 glass-panel rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all shrink-0">
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
          </Link>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-xl lg:text-3xl font-extrabold tracking-tight italic uppercase leading-none">Quiz Hub</h1>
            <p className="text-[8px] lg:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Select Session Protocol</p>
          </div>
          <div className="glass-panel px-3 lg:px-4 py-2 rounded-2xl flex items-center gap-2 lg:gap-3 shrink-0">
            <Zap className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-primary" />
            <span className="text-xs lg:text-sm font-bold">{data.energy}/10</span>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-10 py-6 lg:py-10 flex flex-col gap-8 lg:gap-12 flex-1">
          {/* Featured Mode */}
          <div 
            onClick={() => handleModeClick(MODES[0])}
            className="glass-panel min-h-[300px] lg:min-h-[450px] w-full group cursor-pointer rounded-[2.5rem] lg:rounded-[4rem] flex flex-col items-center justify-center text-center p-8 lg:p-16 hover:border-primary/40 shadow-2xl relative overflow-hidden transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-60" />
            <div className="flex flex-col items-center gap-6 lg:gap-10 relative z-10">
              <div className="w-32 h-32 lg:w-56 lg:h-56 rounded-[2rem] lg:rounded-[3.5rem] bg-primary/10 flex items-center justify-center border border-primary/20 shadow-inner p-8 lg:p-14 group-hover:scale-110 transition-all duration-700">
                <ShieldCheck className="w-full h-full text-primary" />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] lg:text-xs font-black text-primary uppercase tracking-[0.3em]">Featured Session</span>
                <h3 className="text-3xl lg:text-6xl font-black tracking-tighter italic uppercase leading-tight">RANKED MATCH</h3>
                <p className="text-xs lg:text-lg text-muted-foreground max-w-md mx-auto font-medium">Prove your tactical superiority in the global standings.</p>
              </div>
            </div>
          </div>

          {/* Other Modes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 pb-16 lg:pb-0">
             {MODES.slice(1).map((mode) => (
               <div 
                 key={mode.id}
                 onClick={() => handleModeClick(mode)}
                 className="glass-panel p-6 lg:p-12 flex items-center gap-6 lg:gap-10 group cursor-pointer hover:border-white/20 rounded-[2rem] lg:rounded-[3rem] bg-white/[0.01] transition-all"
               >
                  <div className="w-20 h-20 lg:w-32 lg:h-32 glass-panel rounded-3xl flex items-center justify-center shrink-0 border border-white/10 group-hover:border-primary/30 p-5 lg:p-8 shadow-inner transition-all">
                     <mode.icon className={cn("w-full h-full text-muted-foreground group-hover:text-primary transition-all duration-500", mode.id === 'event' && 'group-hover:text-amber-500')} />
                  </div>
                  <div className="space-y-1 lg:space-y-2 flex-1">
                     <span className="text-[8px] lg:text-[10px] font-black text-primary uppercase tracking-widest">{mode.category}</span>
                     <h3 className="text-xl lg:text-3xl font-black italic uppercase leading-none">{mode.title}</h3>
                     <p className="text-[10px] lg:text-sm text-muted-foreground leading-relaxed font-medium">{mode.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Matchmaking Dialog */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-md glass-panel p-10 lg:p-20 rounded-[3rem] border-primary/20 outline-none flex flex-col items-center bg-black/95">
          <DialogHeader className="sr-only">
            <DialogTitle>Establishing Link</DialogTitle>
            <DialogDescription>Connecting to the global environment.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center text-center gap-8 py-4 w-full">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[80px] animate-pulse rounded-full" />
                <div className="w-32 h-32 lg:w-56 lg:h-56 border-[8px] lg:border-[12px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center">
                   <div className="w-20 h-20 lg:w-40 lg:h-40 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10">
                      <Cpu className="w-10 h-10 lg:w-20 lg:h-20 text-primary animate-pulse" />
                   </div>
                </div>
             </div>
             <div className="space-y-2">
                <h2 className="text-2xl lg:text-4xl font-black tracking-tighter italic uppercase">Connecting...</h2>
                <p className="text-[9px] lg:text-[11px] text-muted-foreground font-black uppercase tracking-[0.4em]">Initializing Session Protocol</p>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md glass-panel p-8 lg:p-14 rounded-[2.5rem] lg:rounded-[3.5rem] outline-none bg-black/98 border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
           <DialogHeader>
              <DialogTitle className="text-xs lg:text-sm font-black text-center mb-8 tracking-[0.4em] italic uppercase text-white/40">Session Authorization</DialogTitle>
           </DialogHeader>
           <div className="space-y-10 lg:space-y-14 text-center">
              <div className="flex flex-col items-center gap-6 lg:gap-10">
                 <div className="w-24 h-24 lg:w-32 lg:h-32 glass-panel rounded-[2rem] lg:rounded-[2.5rem] flex items-center justify-center border-primary/20 overflow-hidden bg-black/40">
                    <selectedMode.icon className="w-10 h-10 lg:w-16 lg:h-16 text-primary" />
                 </div>
                 <div className="space-y-2">
                    <p className="text-[9px] lg:text-[11px] font-black text-muted-foreground uppercase tracking-widest">Requirement Code</p>
                    <div className="flex items-center justify-center gap-3 lg:gap-5 text-4xl lg:text-6xl font-black italic tracking-tighter leading-none">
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
                 <div className="flex items-center gap-4 p-5 bg-destructive/10 border border-destructive/20 rounded-2xl animate-in fade-in duration-300">
                    <AlertTriangle className="w-5 h-5 lg:w-6 lg:h-6 text-destructive shrink-0" />
                    <span className="text-[10px] lg:text-xs font-black text-destructive text-left leading-tight uppercase italic">Insufficient energy levels for session authorization.</span>
                 </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                 <button className="h-14 lg:h-18 bg-white/5 hover:bg-white/10 rounded-2xl lg:rounded-3xl text-xs lg:text-sm font-black transition-all uppercase italic border border-white/5" onClick={() => setShowConfirm(false)}>Abort</button>
                 <button 
                  className="h-14 lg:h-18 bg-primary text-black rounded-2xl lg:rounded-3xl text-xs lg:text-sm font-black transition-all disabled:opacity-30 uppercase italic shadow-[0_0_30px_rgba(16,185,129,0.3)]" 
                  onClick={startMatch} 
                  disabled={selectedMode.cost > data.energy}
                >
                  Confirm Entry
                </button>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}
