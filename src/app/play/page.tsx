"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ShieldCheck, ChevronRight, Activity } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Node',
    desc: 'Competitive simulation for global leaderboard points.',
    icon: ShieldCheck,
    cost: 2,
    accent: 'border-primary',
    textColor: 'text-primary',
    category: 'Competetive'
  },
  {
    id: 'casual',
    title: 'Training Protocol',
    desc: 'Free session to calibrate accuracy and speed.',
    icon: Brain,
    cost: 0,
    accent: 'border-white/10',
    textColor: 'text-white',
    category: 'Calibration'
  },
  {
    id: 'event',
    title: 'Circuit Tourney',
    desc: 'Join scheduled events for high-value rewards.',
    icon: Trophy,
    cost: 5,
    accent: 'border-secondary',
    textColor: 'text-secondary',
    category: 'Major Event'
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

  return (
    <SceneContainer className="lg:pl-20 pb-24 lg:pb-12">
      <NavBar />
      
      <main className="w-full max-w-6xl mx-auto p-6 lg:p-12 flex flex-col gap-12">
        <header className="flex flex-col lg:flex-row items-end justify-between gap-8 border-b border-white/5 pb-12">
          <div className="space-y-4">
            <div className="inline-flex px-3 py-1 border border-primary/20 bg-primary/5">
              <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em] italic">System Initialization</span>
            </div>
            <h1 className="text-4xl lg:text-7xl font-black italic uppercase tracking-tighter text-white leading-none">Accessing Arena</h1>
            <p className="text-white/30 max-w-xl text-sm font-medium uppercase tracking-tight">Select a network node to begin intelligence simulation.</p>
          </div>
          
          <div className="modular-border bg-slate-950 p-6 flex flex-col items-end min-w-[200px]">
            <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] mb-2">Power Reserve</span>
            <div className="flex items-center gap-3">
               <Zap className="w-5 h-5 text-primary fill-primary/20" />
               <span className="text-3xl font-black italic text-white leading-none">{data.energy} <span className="text-white/20 text-xl">/ 10</span></span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "modular-border p-10 flex flex-col gap-10 text-left transition-all hover:bg-white/5 group relative",
                mode.accent
              )}
            >
              <div className={cn("w-14 h-14 border flex items-center justify-center", mode.accent, mode.textColor)}>
                <mode.icon className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase tracking-widest text-white/20">{mode.category}</span>
                <h3 className="text-2xl font-black italic uppercase tracking-tight text-white leading-none">{mode.title}</h3>
                <p className="text-xs text-white/30 font-medium leading-relaxed mt-4">{mode.desc}</p>
              </div>
              <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 font-black text-lg italic text-white/60">
                  <Zap className="w-4 h-4" />
                  <span>{mode.cost}</span>
                </div>
                <div className="w-8 h-8 flex items-center justify-center border border-white/10 group-hover:border-primary transition-colors">
                   <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-primary" />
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
              <div className={cn("w-20 h-20 border flex items-center justify-center", selectedMode.accent, selectedMode.textColor)}>
                <selectedMode.icon className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase italic tracking-tighter text-white">{selectedMode.title}</h3>
                <p className="text-xs text-white/40 font-medium leading-relaxed uppercase tracking-tight px-4">{selectedMode.desc}</p>
              </div>
            </div>

            <div className="p-6 bg-white/5 border border-white/5 flex items-center justify-between">
              <span className="text-[10px] font-black text-white/30 uppercase tracking-widest italic">Entry Requirement</span>
              <div className="flex items-center gap-2 text-2xl font-black italic text-primary">
                <Zap className="w-6 h-6 fill-primary/20" />
                <span>{selectedMode.cost} Units</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button 
                className="h-16 rounded-none text-[11px] font-black uppercase italic tracking-[0.2em] bg-primary text-slate-950 hover:bg-primary/90 transition-all"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
              >
                Establish Connection
              </Button>
              <button 
                className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors py-2 italic"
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
