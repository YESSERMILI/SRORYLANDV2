"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ShieldCheck, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
      <SceneContainer className="flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <div className="w-12 h-12 border-2 border-t-primary border-white/5 animate-spin" />
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary italic">Establishing Connection...</p>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="lg:pt-16 pb-24 lg:pb-12">
      <NavBar />
      
      <main className="w-full max-w-6xl mx-auto p-4 lg:p-10 flex flex-col gap-10">
        <header className="flex flex-col lg:flex-row items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <div className="inline-flex px-3 py-1 border border-primary/20 bg-primary/5">
              <span className="text-[8px] font-black text-primary uppercase tracking-[0.2em] italic">Network Entry</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-black italic uppercase tracking-tighter text-white leading-none">Access Arena</h1>
            <p className="text-white/40 max-w-md text-xs font-medium uppercase tracking-tight italic">Select a module to begin knowledge verification.</p>
          </div>
          
          <div className="modular-border bg-slate-950 p-5 flex flex-col items-end min-w-[160px]">
            <span className="text-[7px] font-black text-white/30 uppercase tracking-[0.2em] mb-1">Energy Cells</span>
            <div className="flex items-center gap-2">
               <Zap className="w-4 h-4 text-primary fill-primary/20" />
               <span className="text-2xl font-black italic text-white leading-none">{data.energy} <span className="text-white/20 text-lg">/ 10</span></span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "modular-border p-8 flex flex-col gap-8 text-left transition-all hover:bg-white/5 group relative",
                mode.accent
              )}
            >
              <div className={cn("w-12 h-12 border flex items-center justify-center", mode.accent, mode.textColor)}>
                <mode.icon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[8px] font-black uppercase tracking-widest text-white/30 italic">{mode.category}</span>
                <h3 className="text-xl font-black italic uppercase tracking-tight text-white leading-none">{mode.title}</h3>
                <p className="text-[10px] text-white/40 font-medium leading-relaxed mt-4 uppercase">{mode.desc}</p>
              </div>
              <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 font-black text-base italic text-white/60">
                  <Zap className="w-3.5 h-3.5" />
                  <span>{mode.cost}</span>
                </div>
                <div className="w-7 h-7 flex items-center justify-center border border-white/10 group-hover:border-primary transition-colors">
                   <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-primary" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md p-0 bg-slate-950 border border-white/10 rounded-none overflow-hidden">
          <div className="p-8 space-y-8">
            <div className="flex flex-col items-center text-center gap-5">
              <div className={cn("w-16 h-16 border flex items-center justify-center", selectedMode.accent, selectedMode.textColor)}>
                <selectedMode.icon className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter text-white">{selectedMode.title}</h3>
                <p className="text-[10px] text-white/40 font-medium leading-relaxed uppercase tracking-tight px-4">{selectedMode.desc}</p>
              </div>
            </div>

            <div className="p-5 bg-white/5 border border-white/5 flex items-center justify-between">
              <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic">Entry Cost</span>
              <div className="flex items-center gap-2 text-xl font-black italic text-primary">
                <Zap className="w-5 h-5 fill-primary/20" />
                <span>{selectedMode.cost} Units</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button 
                className="h-14 rounded-none text-[10px] font-black uppercase italic tracking-[0.2em] bg-primary text-black hover:bg-primary/90 transition-all"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
              >
                Initiate Link
              </Button>
              <button 
                className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors py-1 italic"
                onClick={() => setShowConfirm(false)}
              >
                Abort Protocol
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}