"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ShieldCheck } from "lucide-react";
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
    color: 'bg-primary/20',
    textColor: 'text-primary',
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
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-0">
      <NavBar />
      
      <main className="w-full max-w-4xl mx-auto px-6 py-12 lg:py-16 space-y-12">
        <header className="text-center space-y-4">
          <div className="inline-flex px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-[9px] font-bold text-primary uppercase tracking-[0.3em]">Game Station</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white">READY TO PLAY?</h1>
          <p className="text-white/40 max-w-md mx-auto text-sm">Select a game mode to start earning XP and climbing the leaderboard.</p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 border border-white/5 rounded-full">
            <Zap className="w-3.5 h-3.5 text-primary fill-primary" />
            <span className="font-black text-[10px] uppercase tracking-widest italic">Energy: {data.energy}/10</span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className="group bg-slate-900 border border-white/5 p-6 lg:p-8 rounded-[2rem] transition-all hover:border-primary/40 flex items-center gap-6 text-left"
            >
              <div className={cn(
                "w-16 h-16 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105",
                mode.color,
                mode.textColor
              )}>
                <mode.icon className="w-8 h-8 lg:w-9 lg:h-9" />
              </div>
              <div className="flex-1 space-y-1">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">{mode.category}</span>
                <h3 className="text-xl lg:text-2xl font-black italic uppercase tracking-tight text-white">{mode.title}</h3>
                <p className="text-xs text-white/40 font-medium leading-relaxed max-w-sm">{mode.desc}</p>
              </div>
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[8px] font-bold text-white/20 uppercase tracking-widest italic">Entry Fee</span>
                <div className="flex items-center gap-1.5 font-black text-2xl italic text-primary">
                  <Zap className="w-5 h-5 fill-primary" />
                  <span>{mode.cost}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Entry Confirmation */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-sm p-10 bg-slate-900 border border-white/10 rounded-[2.5rem]">
          <div className="flex flex-col items-center text-center gap-6">
            <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center", selectedMode.color, selectedMode.textColor)}>
              <selectedMode.icon className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter text-white">{selectedMode.title}</h3>
              <p className="text-xs text-white/40 leading-relaxed px-4">{selectedMode.desc}</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
            <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest italic">Entry Cost</span>
            <div className="flex items-center gap-2 text-2xl font-black italic text-primary">
              <Zap className="w-6 h-6 fill-primary" />
              <span>{selectedMode.cost}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Button 
              className="h-14 text-[10px] font-black uppercase italic tracking-widest rounded-xl bg-primary text-black hover:scale-[1.02] transition-all"
              onClick={startMatch}
              disabled={selectedMode.cost > data.energy}
            >
              Confirm & Start
            </Button>
            <button 
              className="text-[9px] font-bold text-white/20 uppercase tracking-widest hover:text-white transition-colors py-2 italic"
              onClick={() => setShowConfirm(false)}
            >
              Cancel
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}