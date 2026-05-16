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
    title: 'Ranked Protocol',
    desc: 'Competitive matches for global points.',
    icon: ShieldCheck,
    cost: 2,
    color: 'bg-primary',
    textColor: 'text-white',
    category: 'Elite'
  },
  {
    id: 'casual',
    title: 'Training Node',
    desc: 'Free sessions to hone your logic.',
    icon: Brain,
    cost: 0,
    color: 'bg-white',
    textColor: 'text-black',
    category: 'Practice'
  },
  {
    id: 'event',
    title: 'Grand Circuit',
    desc: 'Special tournaments with rewards.',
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
        <div className="flex flex-col items-center gap-8 animate-in zoom-in-95 duration-700">
          <div className="w-24 h-24 rounded-full border-8 border-secondary border-t-transparent animate-spin" />
          <h2 className="text-4xl text-impact text-secondary italic">LOADING ARENA...</h2>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-black">
      <NavBar />
      
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 bento-card bg-zinc-900 flex items-center justify-center hover:bg-white hover:text-black transition-all">
             <ChevronLeft className="w-6 h-6" />
           </Link>
           <div className="text-center">
              <h1 className="text-[10px] font-black text-secondary tracking-[0.4em] uppercase mb-1">ACCESS TERMINAL</h1>
              <span className="text-3xl text-impact text-white">SELECT_MODE</span>
           </div>
           <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-secondary text-black font-black text-xs italic">
              <Zap className="w-4 h-4 fill-black" />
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
                "bento-card p-10 flex flex-col gap-16 text-left transition-all hover:-translate-y-2 group",
                mode.color
              )}
            >
              <div className="w-16 h-16 rounded-3xl bg-black/10 flex items-center justify-center">
                <mode.icon className={cn("w-8 h-8", mode.textColor)} />
              </div>
              <div className="space-y-4">
                <span className={cn("text-[10px] font-black uppercase tracking-widest opacity-60", mode.textColor)}>{mode.category}</span>
                <h3 className={cn("text-4xl text-impact", mode.textColor)}>{mode.title}</h3>
                <p className={cn("text-xs font-bold opacity-60 uppercase italic", mode.textColor)}>{mode.desc}</p>
              </div>
              <div className="mt-auto pt-10 border-t border-black/10 flex items-center justify-between">
                <div className={cn("flex items-center gap-3 font-black text-3xl", mode.textColor)}>
                  <Zap className="w-6 h-6" />
                  <span>{mode.cost}</span>
                </div>
                <ChevronRight className={cn("w-8 h-8 group-hover:translate-x-2 transition-transform", mode.textColor)} />
              </div>
            </button>
          ))}
        </div>

        {/* BOTTOM TIP */}
        <div className="bento-card bg-zinc-900/50 p-8 border border-white/5 flex items-center gap-8">
           <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center">
              <Target className="w-8 h-8 text-secondary" />
           </div>
           <div>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">PRO TIP</p>
              <p className="text-sm font-bold text-white uppercase italic">RANKED MATCHES PROVIDE 2X CREDITS BUT REQUIRE 2 ENERGY UNITS.</p>
           </div>
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md p-0 bg-black border border-white/10 rounded-[2.5rem] overflow-hidden">
          <div className="p-12 space-y-12">
            <div className="flex flex-col items-center text-center gap-6">
              <div className={cn("w-24 h-24 rounded-[2.5rem] flex items-center justify-center", selectedMode.color)}>
                <selectedMode.icon className={cn("w-12 h-12", selectedMode.textColor)} />
              </div>
              <div className="space-y-2">
                <h3 className="text-4xl text-impact text-white">{selectedMode.title}</h3>
                <p className="text-[10px] text-white/40 font-black uppercase tracking-widest italic">{selectedMode.desc}</p>
              </div>
            </div>

            <div className="p-8 bg-zinc-900 rounded-[2rem] border border-white/5 flex items-center justify-between">
              <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">ENTRY COST</span>
              <div className="flex items-center gap-4 text-3xl font-black italic text-secondary">
                <Zap className="w-8 h-8 fill-secondary/20" />
                <span>{selectedMode.cost} UNITS</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <GameButton 
                variant="secondary"
                className="w-full h-20 text-lg"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
              >
                START GAME
              </GameButton>
              <button 
                className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors py-4 italic"
                onClick={() => setShowConfirm(false)}
              >
                CANCEL SESSION
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}