"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ShieldCheck, ChevronRight, ChevronLeft, Star, Target } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Node',
    desc: 'Competitive play for global points.',
    icon: ShieldCheck,
    cost: 2,
    color: 'bg-primary',
    textColor: 'text-black',
    category: 'Elite'
  },
  {
    id: 'casual',
    title: 'Training Room',
    desc: 'Free sessions to hone your speed.',
    icon: Brain,
    cost: 0,
    color: 'bg-white',
    textColor: 'text-black',
    category: 'Practice'
  },
  {
    id: 'event',
    title: 'Live Event',
    desc: 'Special mode with 5x rewards.',
    icon: Trophy,
    cost: 5,
    color: 'bg-secondary',
    textColor: 'text-white',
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
        <div className="flex flex-col items-center gap-12 animate-in zoom-in-95 duration-700">
          <div className="w-24 h-24 border-8 border-primary border-t-transparent animate-spin glow-primary" />
          <h2 className="text-5xl text-impact text-primary italic">LOADING ARENA...</h2>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-black">
      <NavBar />
      
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-14 h-14 bento-card bg-zinc-900 flex items-center justify-center hover:bg-white hover:text-black transition-all">
             <ChevronLeft className="w-7 h-7" />
           </Link>
           <div className="text-center">
              <h1 className="text-technical text-primary mb-1">ACCESS_PROTOCOL</h1>
              <span className="text-4xl text-impact text-white">SELECT_MODE</span>
           </div>
           <div className="flex items-center gap-4 px-6 py-3 rounded-none bg-primary text-black font-black text-sm italic glow-primary">
              <Zap className="w-5 h-5 fill-black" />
              <span>{data.energy}/10</span>
           </div>
      </header>

      <main className="w-full max-w-6xl mx-auto p-8 lg:p-12 flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "bento-card p-12 flex flex-col gap-16 text-left transition-all hover:-translate-y-2 group",
                mode.color
              )}
            >
              <div className="w-16 h-16 rounded-none bg-black/10 flex items-center justify-center">
                <mode.icon className={cn("w-8 h-8", mode.textColor)} />
              </div>
              <div className="space-y-4">
                <span className={cn("text-[11px] font-black uppercase tracking-widest opacity-60", mode.textColor)}>{mode.category}</span>
                <h3 className={cn("text-5xl text-impact leading-none", mode.textColor)}>{mode.title}</h3>
                <p className={cn("text-xs font-bold opacity-60 uppercase italic", mode.textColor)}>{mode.desc}</p>
              </div>
              <div className="mt-auto pt-10 border-t border-black/10 flex items-center justify-between">
                <div className={cn("flex items-center gap-3 font-black text-4xl italic", mode.textColor)}>
                  <Zap className="w-6 h-6" />
                  <span>{mode.cost}</span>
                </div>
                <ChevronRight className={cn("w-10 h-10 group-hover:translate-x-3 transition-transform", mode.textColor)} />
              </div>
            </button>
          ))}
        </div>

        {/* BOTTOM TIP */}
        <div className="bento-card bg-white/[0.02] p-10 border border-white/5 flex items-center gap-10 animate-in slide-in-from-bottom-8 duration-1000">
           <div className="w-20 h-20 bg-primary/20 flex items-center justify-center">
              <Target className="w-10 h-10 text-primary" />
           </div>
           <div className="space-y-1">
              <p className="text-technical text-white/30">PRO_TIP</p>
              <p className="text-lg font-black text-white uppercase italic leading-tight">RANKED MATCHES PROVIDE DOUBLE CREDITS BUT REQUIRE 2 ENERGY UNITS.</p>
           </div>
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md p-0 bg-black border border-white/10 rounded-none overflow-hidden">
          <div className="p-12 space-y-12">
            <div className="flex flex-col items-center text-center gap-8">
              <div className={cn("w-28 h-28 flex items-center justify-center", selectedMode.color)}>
                <selectedMode.icon className={cn("w-14 h-14", selectedMode.textColor)} />
              </div>
              <div className="space-y-3">
                <h3 className="text-5xl text-impact text-white leading-none">{selectedMode.title}</h3>
                <p className="text-technical text-white/40">{selectedMode.desc}</p>
              </div>
            </div>

            <div className="p-10 bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <span className="text-technical text-white/30">ENTRY COST</span>
              <div className="flex items-center gap-4 text-4xl font-black italic text-primary">
                <Zap className="w-8 h-8 fill-primary/20" />
                <span>{selectedMode.cost} UNITS</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <GameButton 
                variant="primary"
                className="w-full h-24 text-xl"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
                glow
              >
                START GAME
              </GameButton>
              <button 
                className="text-technical text-white/20 hover:text-white transition-colors py-4"
                onClick={() => setShowConfirm(false)}
              >
                CANCEL_SESSION
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}
