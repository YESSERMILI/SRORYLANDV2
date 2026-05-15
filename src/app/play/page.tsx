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
      <div className="flex-1 flex flex-col pb-28 lg:pb-0 lg:pl-28 w-full min-h-screen">
        <header className="p-6 lg:p-10 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight italic uppercase">Quiz Hub</h1>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Select your session type</p>
          </div>
          <div className="glass-panel px-4 py-2 rounded-2xl flex items-center gap-3">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold">{data.energy}/10</span>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col gap-10 flex-1 overflow-y-auto no-scrollbar">
          {/* Featured Mode */}
          <div 
            onClick={() => handleModeClick(MODES[0])}
            className="glass-panel min-h-[400px] w-full group cursor-pointer rounded-[3rem] flex flex-col items-center justify-center text-center p-12 hover:border-primary/40 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-60" />
            <div className="flex flex-col items-center gap-8 relative z-10">
              <div className="w-40 h-40 lg:w-48 lg:h-48 rounded-[2.5rem] bg-primary/10 flex items-center justify-center border border-primary/20 shadow-inner p-10 group-hover:scale-105 transition-all duration-500">
                <ShieldCheck className="w-full h-full text-primary" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-bold text-primary uppercase tracking-widest">Featured Session</span>
                <h3 className="text-4xl lg:text-5xl font-extrabold tracking-tight italic uppercase">RANKED MATCH</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">Climb the global standings and prove your tactical mastery.</p>
              </div>
            </div>
          </div>

          {/* Other Modes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-16">
             {MODES.slice(1).map((mode) => (
               <div 
                 key={mode.id}
                 onClick={() => handleModeClick(mode)}
                 className="glass-panel p-10 flex items-center gap-8 group cursor-pointer hover:border-white/20 rounded-[2.5rem] bg-white/[0.01]"
               >
                  <div className="w-24 h-24 glass-panel rounded-3xl flex items-center justify-center shrink-0 border border-white/10 group-hover:border-primary/30 p-6 shadow-inner transition-all">
                     <mode.icon className={cn("w-full h-full text-muted-foreground group-hover:text-primary transition-colors duration-500", mode.id === 'event' && 'group-hover:text-amber-500')} />
                  </div>
                  <div className="space-y-1.5 flex-1">
                     <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{mode.category}</span>
                     <h3 className="text-2xl font-bold italic uppercase">{mode.title}</h3>
                     <p className="text-xs text-muted-foreground leading-relaxed">{mode.desc}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Matchmaking Dialog */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-md glass-panel p-16 rounded-[3rem] border-primary/20 outline-none flex flex-col items-center bg-black/95">
          <DialogHeader className="sr-only">
            <DialogTitle>Establishing Link</DialogTitle>
            <DialogDescription>Connecting to the global quiz environment.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center text-center gap-10 py-4 w-full">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[100px] animate-pulse rounded-full" />
                <div className="w-48 h-48 border-[12px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center">
                   <div className="w-32 h-32 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10">
                      <Cpu className="w-16 h-16 text-primary animate-pulse" />
                   </div>
                </div>
             </div>
             <div className="space-y-3">
                <h2 className="text-3xl font-extrabold tracking-tight italic uppercase">Connecting...</h2>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Initializing Session Protocol</p>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md glass-panel p-12 rounded-[2.5rem] outline-none bg-black/95 border-white/10">
           <DialogHeader>
              <DialogTitle className="text-lg font-bold text-center mb-10 tracking-tight italic uppercase">Session Authorization</DialogTitle>
           </DialogHeader>
           <div className="space-y-12 text-center">
              <div className="flex flex-col items-center gap-8">
                 <div className="w-24 h-24 glass-panel rounded-[2rem] flex items-center justify-center border-primary/20 overflow-hidden bg-black/40">
                    <selectedMode.icon className="w-12 h-12 text-primary" />
                 </div>
                 <div className="space-y-3">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Entry Requirement</p>
                    <div className="flex items-center justify-center gap-4 text-5xl font-extrabold italic">
                       {selectedMode.cost > 0 ? (
                         <>
                          <Zap className="w-8 h-8 text-primary fill-primary" /> {selectedMode.cost}
                         </>
                       ) : (
                         "Free"
                       )}
                    </div>
                 </div>
              </div>
              
              {selectedMode.cost > data.energy && (
                 <div className="flex items-center gap-4 p-5 bg-destructive/10 border border-destructive/20 rounded-2xl">
                    <AlertTriangle className="w-6 h-6 text-destructive shrink-0" />
                    <span className="text-xs font-bold text-destructive text-left leading-tight">Insufficient energy to authorize session.</span>
                 </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                 <button className="h-14 bg-white/5 hover:bg-white/10 rounded-2xl text-sm font-bold transition-all uppercase italic" onClick={() => setShowConfirm(false)}>Cancel</button>
                 <button 
                  className="h-14 bg-primary text-black rounded-2xl text-sm font-bold transition-all disabled:opacity-30 uppercase italic" 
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