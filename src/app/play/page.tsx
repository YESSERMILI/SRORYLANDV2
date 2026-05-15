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
    title: 'Ranked Match',
    desc: 'Compete for global ranking points and elite rewards.',
    icon: ShieldCheck,
    cost: 2,
    color: 'bg-primary',
    textColor: 'text-black',
    category: 'Competetive'
  },
  {
    id: 'casual',
    title: 'Quick Play',
    desc: 'Free practice session to sharpen your accuracy.',
    icon: Brain,
    cost: 0,
    color: 'bg-slate-800',
    textColor: 'text-white',
    category: 'Training'
  },
  {
    id: 'event',
    title: 'Tournament',
    desc: 'Join scheduled live events for exclusive prizes.',
    icon: Trophy,
    cost: 5,
    color: 'bg-slate-800',
    textColor: 'text-primary',
    category: 'Championship'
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
    <SceneContainer className="pt-24 lg:pt-32 pb-32 lg:pb-10">
      <NavBar />
      
      <main className="w-full max-w-5xl mx-auto px-6 py-12 space-y-12">
        <header className="text-center space-y-4">
          <div className="inline-flex px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20 glow-sm">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] italic">Mode Selection</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none drop-shadow-2xl">SELECT YOUR SESSION</h1>
          <p className="text-white/40 max-w-xl mx-auto text-sm lg:text-base font-medium">Earn experience and market credits in different formats.</p>
          
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-slate-900/50 border border-white/5 rounded-full shadow-2xl backdrop-blur-xl">
            <Zap className="w-4 h-4 text-primary fill-primary glow-indigo" />
            <span className="font-black text-[10px] uppercase tracking-widest italic text-white/80">Available Energy: {data.energy} / 10</span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className="group bg-slate-900/40 backdrop-blur-xl border border-white/5 p-8 lg:p-10 rounded-[2.5rem] transition-all hover:border-primary/40 hover:bg-slate-900/60 flex items-center gap-8 text-left shadow-2xl"
            >
              <div className={cn(
                "w-14 h-14 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-2xl",
                mode.color,
                mode.textColor,
                mode.id === 'ranked' && "glow-indigo"
              )}>
                <mode.icon className="w-7 h-7" />
              </div>
              <div className="flex-1 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary italic leading-none">{mode.category}</span>
                <h3 className="text-xl lg:text-2xl font-black italic uppercase tracking-tight text-white leading-none">{mode.title}</h3>
                <p className="text-xs text-white/40 font-medium leading-relaxed max-w-md">{mode.desc}</p>
              </div>
              <div className="hidden sm:flex flex-col items-end gap-1">
                <span className="text-[8px] font-black text-white/20 uppercase tracking-widest italic leading-none">Entry Cost</span>
                <div className="flex items-center gap-2 font-black text-2xl italic text-primary">
                  <Zap className="w-5 h-5 fill-primary" />
                  <span>{mode.cost}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-primary transition-all group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md p-8 bg-slate-950 border border-white/10 rounded-[2.5rem] shadow-2xl">
          <div className="flex flex-col items-center text-center gap-6">
            <div className={cn("w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl", selectedMode.color, selectedMode.textColor, selectedMode.id === 'ranked' && "glow-indigo")}>
              <selectedMode.icon className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter text-white">{selectedMode.title}</h3>
              <p className="text-xs text-white/40 font-medium leading-relaxed px-4">{selectedMode.desc}</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 mt-8 shadow-inner">
            <span className="text-[10px] font-black text-white/30 uppercase tracking-widest italic">Entry Cost</span>
            <div className="flex items-center gap-2 text-2xl font-black italic text-primary">
              <Zap className="w-6 h-6 fill-primary" />
              <span>{selectedMode.cost}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-8">
            <Button 
              className="h-14 text-[10px] font-black uppercase italic tracking-[0.2em] rounded-xl bg-primary text-black hover:scale-[1.02] transition-all shadow-2xl glow-indigo"
              onClick={startMatch}
              disabled={selectedMode.cost > data.energy}
            >
              Start Session
            </Button>
            <button 
              className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors py-2 italic"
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