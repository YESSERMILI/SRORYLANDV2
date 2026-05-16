"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ShieldCheck, ChevronRight, ChevronLeft, Target } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked',
    desc: 'Compete for global nodes.',
    icon: ShieldCheck,
    cost: 2,
    color: 'bg-primary',
    textColor: 'text-black',
    category: 'Elite'
  },
  {
    id: 'casual',
    title: 'Training',
    desc: 'Hone your neural speed.',
    icon: Brain,
    cost: 0,
    color: 'bg-zinc-900',
    textColor: 'text-white',
    category: 'Practice'
  },
  {
    id: 'event',
    title: 'Circuit',
    desc: 'Special mode with 5X XP.',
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
        <div className="flex flex-col items-center gap-16 animate-in zoom-in-95 duration-700">
          <div className="w-32 h-32 border-[12px] border-primary border-t-transparent animate-spin glow-primary" />
          <h2 className="text-7xl text-impact text-primary italic">LOADING_ARENA</h2>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-black">
      <NavBar />
      
      <header className="p-10 lg:p-16 flex items-center justify-between sticky top-0 bg-black/90 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-[1600px] mx-auto">
           <Link href="/home" className="w-16 h-16 bento-card bg-zinc-900 flex items-center justify-center hover:bg-white hover:text-black transition-all border-2">
             <ChevronLeft className="w-8 h-8" />
           </Link>
           <div className="text-center">
              <h1 className="text-technical text-primary mb-2">NEURAL_PROTOCOLS</h1>
              <span className="text-6xl text-impact text-white italic uppercase">SELECT MODE</span>
           </div>
           <div className="flex items-center gap-6 px-8 py-4 bg-primary text-black font-black text-xl italic glow-primary">
              <Zap className="w-6 h-6 fill-black" />
              <span>{data.energy}/10</span>
           </div>
      </header>

      <main className="w-full max-w-[1600px] mx-auto p-10 lg:p-16 flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "bento-card p-16 flex flex-col gap-20 text-left transition-all hover:-translate-y-4 group border-none shadow-3xl min-h-[500px]",
                mode.color
              )}
            >
              <div className="w-20 h-20 rounded-none bg-black/10 flex items-center justify-center">
                <mode.icon className={cn("w-10 h-10", mode.textColor)} />
              </div>
              <div className="space-y-6">
                <span className={cn("text-technical opacity-50", mode.textColor)}>{mode.category}_MODULE</span>
                <h3 className={cn("text-7xl text-impact leading-none", mode.textColor)}>{mode.title}</h3>
                <p className={cn("text-sm font-black opacity-60 uppercase italic leading-tight", mode.textColor)}>{mode.desc}</p>
              </div>
              <div className="mt-auto pt-12 border-t border-black/10 flex items-center justify-between">
                <div className={cn("flex items-center gap-4 font-black text-5xl italic", mode.textColor)}>
                  <Zap className="w-8 h-8" />
                  <span>{mode.cost}</span>
                </div>
                <ChevronRight className={cn("w-12 h-12 group-hover:translate-x-6 transition-transform", mode.textColor)} />
              </div>
            </button>
          ))}
        </div>

        {/* TIP CARD */}
        <div className="bento-card bg-white/[0.03] p-12 border-2 border-white/5 flex items-center gap-12 animate-in slide-in-from-bottom-12 duration-1000">
           <div className="w-24 h-24 bg-primary/20 flex items-center justify-center shrink-0">
              <Target className="w-12 h-12 text-primary" />
           </div>
           <div className="space-y-2">
              <p className="text-technical text-white/30">OPERATIONAL_TIP</p>
              <p className="text-2xl font-black text-white uppercase italic leading-tight">RANKED CHALLENGES PROVIDE DOUBLE CREDIT REWARDS BUT REQUIRE 2 ENERGY UNITS PER SESSION.</p>
           </div>
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-2xl p-0 bg-black border-4 border-white/10 rounded-none overflow-hidden">
          <div className="p-16 space-y-16">
            <div className="flex flex-col items-center text-center gap-10">
              <div className={cn("w-32 h-32 flex items-center justify-center", selectedMode.color)}>
                <selectedMode.icon className={cn("w-16 h-16", selectedMode.textColor)} />
              </div>
              <div className="space-y-4">
                <h3 className="text-6xl text-impact text-white leading-none italic">{selectedMode.title}</h3>
                <p className="text-technical text-white/40">{selectedMode.desc}</p>
              </div>
            </div>

            <div className="p-12 bg-white/5 border-2 border-white/10 flex items-center justify-between">
              <span className="text-technical text-white/30 tracking-[0.4em]">ARENA_ENTRY_FEE</span>
              <div className="flex items-center gap-6 text-6xl font-black italic text-primary">
                <Zap className="w-10 h-10 fill-primary/20" />
                <span>{selectedMode.cost} UNITS</span>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <GameButton 
                variant="primary"
                className="w-full h-28 text-2xl"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
                glow
              >
                START GAME
              </GameButton>
              <button 
                className="text-technical text-white/20 hover:text-white transition-colors py-6 uppercase tracking-[0.5em]"
                onClick={() => setShowConfirm(false)}
              >
                CANCEL_LOG
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}