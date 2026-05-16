"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ShieldCheck, ChevronRight, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Protocol',
    desc: 'Competitive session for global ladder points.',
    icon: ShieldCheck,
    cost: 2,
    accent: 'border-primary',
    textColor: 'text-primary',
    category: 'Competitive'
  },
  {
    id: 'casual',
    title: 'Training Mode',
    desc: 'Free session to calibrate performance.',
    icon: Brain,
    cost: 0,
    accent: 'border-white/10',
    textColor: 'text-white',
    category: 'Practice'
  },
  {
    id: 'event',
    title: 'Grand Circuit',
    desc: 'Join active events for premium rewards.',
    icon: Trophy,
    cost: 5,
    accent: 'border-secondary',
    textColor: 'text-secondary',
    category: 'Tournament'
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
      }, 1500);
    }
  };

  if (isSearching) {
    return (
      <SceneContainer className="flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-6">
          <div className="w-12 h-12 modular-border border-secondary animate-spin" />
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-secondary italic">Establishing Connection...</p>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="lg:pl-24 pb-24 lg:pb-12">
      <NavBar />
      
      <header className="p-4 lg:p-8 flex items-center justify-between sticky top-0 bg-slate-950/80 backdrop-blur-xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-10 h-10 modular-border flex items-center justify-center hover:bg-white/10 transition-all border-white/10">
             <ChevronLeft className="w-5 h-5 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[10px] font-black text-secondary tracking-[0.4em] uppercase mb-1 italic">NETWORK_ENTRY</h1>
              <span className="text-xl lg:text-3xl font-black uppercase tracking-tighter text-white glow-text-secondary italic">ACCESS ARENA</span>
           </div>
           <div className="flex items-center gap-2 px-3 py-1.5 modular-border border-secondary/20 bg-secondary/5">
              <Zap className="w-3.5 h-3.5 text-secondary fill-secondary/20" />
              <span className="text-xs font-black text-white italic">{data.energy}/10</span>
           </div>
      </header>

      <main className="w-full max-w-6xl mx-auto p-4 lg:p-10 flex flex-col gap-10">
        <div className="text-left space-y-2 px-2">
            <p className="text-white/40 max-w-md text-xs font-black uppercase tracking-widest italic">Select a module to begin knowledge verification.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "modular-border p-10 flex flex-col gap-10 text-left transition-all hover:bg-white/5 group relative bg-slate-900/60",
                mode.accent
              )}
            >
              <div className={cn("w-14 h-14 modular-border flex items-center justify-center", mode.accent, mode.textColor)}>
                <mode.icon className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase tracking-widest text-white/30 italic">{mode.category}</span>
                <h3 className="text-2xl font-black italic uppercase tracking-tight text-white leading-none">{mode.title}</h3>
                <p className="text-[10px] text-white/40 font-medium leading-relaxed mt-6 uppercase italic">{mode.desc}</p>
              </div>
              <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3 font-black text-xl italic text-white/80">
                  <Zap className="w-4 h-4 text-secondary" />
                  <span>{mode.cost}</span>
                </div>
                <div className="w-10 h-10 flex items-center justify-center modular-border border-white/10 group-hover:border-secondary transition-colors">
                   <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-secondary" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md p-0 bg-slate-950 border border-white/10 rounded-none overflow-hidden">
          <div className="p-10 space-y-10">
            <div className="flex flex-col items-center text-center gap-6">
              <div className={cn("w-20 h-20 modular-border flex items-center justify-center", selectedMode.accent, selectedMode.textColor)}>
                <selectedMode.icon className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase italic tracking-tighter text-white">{selectedMode.title}</h3>
                <p className="text-[10px] text-white/40 font-medium leading-relaxed uppercase tracking-tight px-6 italic">{selectedMode.desc}</p>
              </div>
            </div>

            <div className="p-6 bg-slate-900/60 modular-border border-white/10 flex items-center justify-between">
              <span className="text-[9px] font-black text-white/30 uppercase tracking-widest italic">ENTRY_COST</span>
              <div className="flex items-center gap-3 text-2xl font-black italic text-secondary">
                <Zap className="w-6 h-6 fill-secondary/20" />
                <span>{selectedMode.cost} UNITS</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button 
                className="h-16 rounded-none text-[11px] font-black uppercase italic tracking-[0.2em] bg-secondary text-slate-950 hover:bg-secondary/90 transition-all border-none"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
              >
                INITIATE_LINK
              </Button>
              <button 
                className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors py-2 italic"
                onClick={() => setShowConfirm(false)}
              >
                ABORT_PROTOCOL
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}