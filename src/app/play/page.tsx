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
import { GameButton } from "@/components/game/GameButton";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Protocol',
    desc: 'Competitive session for global ladder points.',
    icon: ShieldCheck,
    cost: 2,
    color: 'bg-primary',
    textColor: 'text-white',
    category: 'Competitive'
  },
  {
    id: 'casual',
    title: 'Training Mode',
    desc: 'Free session to calibrate performance.',
    icon: Brain,
    cost: 0,
    color: 'bg-zinc-900',
    textColor: 'text-white',
    category: 'Practice'
  },
  {
    id: 'event',
    title: 'Grand Circuit',
    desc: 'Join active events for premium rewards.',
    icon: Trophy,
    cost: 5,
    color: 'bg-secondary',
    textColor: 'text-black',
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
      <SceneContainer className="flex items-center justify-center bg-black">
        <div className="flex flex-col items-center gap-6 animate-pulse">
          <div className="w-12 h-12 rounded-full border-4 border-secondary border-t-transparent animate-spin" />
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-secondary italic">LOADING...</p>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="lg:pl-28 pb-32 lg:pb-12">
      <NavBar />
      
      <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 rounded-2xl bento-card border border-white/10 flex items-center justify-center hover:bg-white transition-all hover:text-black">
             <ChevronLeft className="w-5 h-5" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[10px] font-black text-secondary tracking-[0.4em] uppercase mb-1 italic">ACCESS ARENA</h1>
              <span className="text-xl lg:text-3xl font-black uppercase tracking-tighter text-white glow-text-secondary italic">SELECT_MODULE</span>
           </div>
           <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-black font-black text-xs italic">
              <Zap className="w-4 h-4 fill-black" />
              <span>{data.energy}/10</span>
           </div>
      </header>

      <main className="w-full max-w-6xl mx-auto p-4 lg:p-10 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "bento-card p-10 flex flex-col gap-12 text-left transition-all hover:scale-105 group relative",
                mode.color
              )}
            >
              <div className="w-16 h-16 rounded-3xl bg-black/20 flex items-center justify-center">
                <mode.icon className={cn("w-8 h-8", mode.textColor)} />
              </div>
              <div className="space-y-4">
                <span className={cn("text-[9px] font-black uppercase tracking-widest opacity-60 italic", mode.textColor)}>{mode.category}</span>
                <h3 className={cn("text-3xl text-impact tracking-tight", mode.textColor)}>{mode.title}</h3>
                <p className={cn("text-xs font-medium leading-relaxed opacity-60 uppercase italic", mode.textColor)}>{mode.desc}</p>
              </div>
              <div className="mt-auto pt-8 border-t border-black/10 flex items-center justify-between">
                <div className={cn("flex items-center gap-3 font-black text-2xl italic", mode.textColor)}>
                  <Zap className="w-5 h-5" />
                  <span>{mode.cost}</span>
                </div>
                <div className="w-10 h-10 flex items-center justify-center rounded-full border border-black/10 group-hover:bg-black group-hover:text-white transition-all">
                   <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md p-0 bg-slate-950 border border-white/10 rounded-[2.5rem] overflow-hidden">
          <div className="p-10 space-y-10">
            <div className="flex flex-col items-center text-center gap-6">
              <div className={cn("w-20 h-20 rounded-[2rem] flex items-center justify-center", selectedMode.color)}>
                <selectedMode.icon className={cn("w-10 h-10", selectedMode.textColor)} />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl text-impact text-white">{selectedMode.title}</h3>
                <p className="text-[10px] text-white/40 font-medium leading-relaxed uppercase tracking-tight px-6 italic">{selectedMode.desc}</p>
              </div>
            </div>

            <div className="p-6 bg-slate-900/60 rounded-[1.5rem] border border-white/10 flex items-center justify-between">
              <span className="text-[9px] font-black text-white/30 uppercase tracking-widest italic">ENTRY COST</span>
              <div className="flex items-center gap-3 text-2xl font-black italic text-secondary">
                <Zap className="w-6 h-6 fill-secondary/20" />
                <span>{selectedMode.cost} UNITS</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <GameButton 
                variant="secondary"
                className="w-full h-16"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
              >
                START GAME
              </GameButton>
              <button 
                className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors py-2 italic"
                onClick={() => setShowConfirm(false)}
              >
                GO BACK
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}