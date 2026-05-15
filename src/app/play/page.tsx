"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ChevronLeft, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Challenge',
    desc: 'Compete for points and climb the rankings.',
    icon: ShieldCheck,
    cost: 2,
    color: 'bg-primary',
    textColor: 'text-black',
    category: 'Competitive'
  },
  {
    id: 'casual',
    title: 'Quick Training',
    desc: 'Free practice to improve your skills.',
    icon: Brain,
    cost: 0,
    color: 'bg-slate-800',
    textColor: 'text-white',
    category: 'Casual'
  },
  {
    id: 'event',
    title: 'Major Event',
    desc: 'Special tournaments with high rewards.',
    icon: Trophy,
    cost: 5,
    color: 'bg-amber-600',
    textColor: 'text-white',
    category: 'Elite'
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
    <SceneContainer className="lg:pl-32 pb-24 lg:pb-0 dark">
      <NavBar />
      
      <main className="w-full max-w-4xl mx-auto px-6 py-12 lg:py-20 space-y-12">
        <header className="text-center space-y-4">
          <div className="inline-flex px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20 mb-2">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Select Mode</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter">Ready to play?</h1>
          <p className="text-white/40 max-w-lg mx-auto text-sm">Pick a game mode to start earning experience and climb the leaderboard.</p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/40 border border-white/5 rounded-full shadow-2xl">
            <Zap className="w-4 h-4 text-primary fill-primary" />
            <span className="font-bold text-xs uppercase tracking-widest">Energy: {data.energy}/10</span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className="group bg-card/40 backdrop-blur-xl border border-white/5 p-6 lg:p-10 rounded-[2.5rem] shadow-xl hover:border-primary/40 transition-all flex items-center gap-6 lg:gap-10 text-left"
            >
              <div className={cn(
                "w-16 h-16 lg:w-20 lg:h-20 rounded-3xl flex items-center justify-center transition-transform group-hover:scale-105",
                mode.color,
                mode.textColor
              )}>
                <mode.icon className="w-8 h-8 lg:w-10 lg:h-10" />
              </div>
              <div className="flex-1 space-y-1">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">{mode.category}</span>
                <h3 className="text-2xl font-black italic uppercase tracking-tight">{mode.title}</h3>
                <p className="text-xs text-white/40 font-medium leading-relaxed">{mode.desc}</p>
              </div>
              <div className="hidden sm:flex flex-col items-end gap-1">
                <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest italic">Entry Cost</span>
                <div className="flex items-center gap-2 font-black text-2xl italic text-primary">
                  <Zap className="w-5 h-5 fill-primary" />
                  <span>{mode.cost}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Loading Dialog */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-xs p-10 flex flex-col items-center text-center gap-8 bg-card border-white/10 rounded-[2.5rem]">
          <div className="w-16 h-16 border-4 border-t-primary border-white/5 rounded-full animate-spin shadow-[0_0_40px_rgba(251,191,36,0.2)]" />
          <div className="space-y-2">
            <h2 className="text-xl font-black uppercase italic">Connecting...</h2>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Finding the best quiz for you</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Entry Confirmation */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-sm p-10 space-y-10 bg-card border-white/10 rounded-[2.5rem]">
          <div className="flex flex-col items-center text-center gap-6">
            <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center", selectedMode.color, selectedMode.textColor)}>
              <selectedMode.icon className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter">{selectedMode.title}</h3>
              <p className="text-xs text-white/40 leading-relaxed px-4">{selectedMode.desc}</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest italic">Cost to play</span>
            <div className="flex items-center gap-2 text-2xl font-black italic text-primary">
              <Zap className="w-6 h-6 fill-primary" />
              <span>{selectedMode.cost}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Button 
              className="h-16 text-xs font-black uppercase italic tracking-widest rounded-2xl bg-primary text-black hover:scale-[1.02] transition-all"
              onClick={startMatch}
              disabled={selectedMode.cost > data.energy}
            >
              Start Playing
            </Button>
            <button 
              className="text-[10px] font-bold text-white/20 uppercase tracking-widest hover:text-white transition-colors py-2 italic"
              onClick={() => setShowConfirm(false)}
            >
              Go Back
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}