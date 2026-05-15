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
    title: 'Ranked Session',
    desc: 'Test your limits and climb the global rankings.',
    icon: ShieldCheck,
    cost: 2,
    color: 'bg-primary',
    textColor: 'text-black',
    category: 'Elite'
  },
  {
    id: 'casual',
    title: 'Quick Practice',
    desc: 'Sharpen your cognitive skills with no energy cost.',
    icon: Brain,
    cost: 0,
    color: 'bg-slate-800',
    textColor: 'text-white',
    category: 'Training'
  },
  {
    id: 'event',
    title: 'Live Tournament',
    desc: 'High-stakes events with exclusive rewards.',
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
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-10">
      <NavBar />
      
      <main className="w-full max-w-5xl mx-auto px-6 py-12 lg:py-24 space-y-16">
        <header className="text-center space-y-5">
          <div className="inline-flex px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20 glow-sm">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] italic">Session Hub</span>
          </div>
          <h1 className="text-4xl lg:text-7xl font-black italic uppercase tracking-tighter text-white leading-none drop-shadow-2xl">CHOOSE YOUR CHALLENGE</h1>
          <p className="text-white/40 max-w-xl mx-auto text-sm lg:text-base font-medium">Select a mode to begin your training and earn rewards.</p>
          
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-slate-900/50 border border-white/5 rounded-full shadow-2xl backdrop-blur-xl">
            <Zap className="w-4 h-4 text-primary fill-primary glow-sm" />
            <span className="font-black text-[11px] uppercase tracking-[0.2em] italic text-white/80">Energy Units: {data.energy} / 10</span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className="group bg-slate-900/40 backdrop-blur-xl border border-white/5 p-8 lg:p-12 rounded-[3rem] transition-all hover:border-primary/40 hover:bg-slate-900/60 flex items-center gap-8 text-left shadow-2xl"
            >
              <div className={cn(
                "w-16 h-16 lg:w-20 lg:h-20 rounded-[1.75rem] flex items-center justify-center transition-transform group-hover:scale-105 shadow-2xl",
                mode.color,
                mode.textColor,
                mode.id === 'ranked' && "glow-sm"
              )}>
                <mode.icon className="w-8 h-8 lg:w-10 lg:h-10" />
              </div>
              <div className="flex-1 space-y-1.5">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary italic">{mode.category}</span>
                <h3 className="text-2xl lg:text-3xl font-black italic uppercase tracking-tight text-white leading-none">{mode.title}</h3>
                <p className="text-sm text-white/40 font-medium leading-relaxed max-w-md">{mode.desc}</p>
              </div>
              <div className="hidden sm:flex flex-col items-end gap-2">
                <span className="text-[10px] font-black text-white/20 uppercase tracking-widest italic leading-none">Entry Unit</span>
                <div className="flex items-center gap-2 font-black text-3xl italic text-primary glow-sm">
                  <Zap className="w-6 h-6 fill-primary" />
                  <span>{mode.cost}</span>
                </div>
                <ChevronRight className="w-6 h-6 text-white/10 group-hover:text-primary transition-all group-hover:translate-x-2" />
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Modern Confirmation Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md p-10 bg-slate-950 border border-white/10 rounded-[3rem] shadow-2xl">
          <div className="flex flex-col items-center text-center gap-8">
            <div className={cn("w-24 h-24 rounded-[2rem] flex items-center justify-center shadow-2xl", selectedMode.color, selectedMode.textColor, selectedMode.id === 'ranked' && "glow-md")}>
              <selectedMode.icon className="w-12 h-12" />
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-black uppercase italic tracking-tighter text-white">{selectedMode.title}</h3>
              <p className="text-sm text-white/40 font-medium leading-relaxed px-6">{selectedMode.desc}</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5 mt-10 shadow-inner">
            <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] italic">Required Units</span>
            <div className="flex items-center gap-3 text-3xl font-black italic text-primary glow-sm">
              <Zap className="w-7 h-7 fill-primary" />
              <span>{selectedMode.cost}</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-10">
            <Button 
              className="h-16 text-xs font-black uppercase italic tracking-[0.2em] rounded-2xl bg-primary text-black hover:scale-[1.02] transition-all shadow-2xl glow-md"
              onClick={startMatch}
              disabled={selectedMode.cost > data.energy}
            >
              Start Session
            </Button>
            <button 
              className="text-[11px] font-black text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors py-3 italic"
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