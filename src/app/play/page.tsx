"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ShieldCheck, ChevronRight, ChevronLeft, Terminal } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Match',
    desc: 'Compete for global rankings and big rewards.',
    icon: ShieldCheck,
    cost: 2,
    color: 'text-primary',
    accent: 'bg-primary/5',
    protocol: 'Standard'
  },
  {
    id: 'casual',
    title: 'Practice',
    desc: 'Relaxed mode to sharpen your skills.',
    icon: Brain,
    cost: 0,
    color: 'text-zinc-500',
    accent: 'bg-zinc-900/40',
    protocol: 'Free'
  },
  {
    id: 'event',
    title: 'Pro Tournament',
    desc: 'High-stakes events with exclusive items.',
    icon: Trophy,
    cost: 5,
    color: 'text-secondary',
    accent: 'bg-secondary/5',
    protocol: 'Special'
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
      <SceneContainer className="flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-8 text-center animate-in zoom-in duration-500">
          <div className="w-20 h-20 border-4 border-primary border-t-transparent animate-spin rounded-full shadow-[0_0_30px_rgba(230,255,0,0.4)]" />
          <div className="space-y-2">
            <h2 className="text-4xl font-black italic uppercase text-primary animate-pulse tracking-tighter">Connecting...</h2>
            <p className="text-technical">Finding a match for you</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <header className="p-6 md:p-10 flex items-center justify-between sticky top-0 bg-zinc-950/80 backdrop-blur-md z-20 border-b border-white/5 w-full">
        <div className="flex items-center gap-4">
           <Link href="/home" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
             <ChevronLeft className="w-5 h-5" />
           </Link>
           <div>
              <span className="text-technical text-primary">Game Selection</span>
              <h1 className="text-xl md:text-2xl font-black italic uppercase text-white tracking-tighter">Select Mode</h1>
           </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-zinc-900 border border-white/10 rounded-xl text-sm font-mono shadow-xl">
           <Zap className="w-4 h-4 text-primary" />
           <span className="font-bold">{data.energy}/10 Energy</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-8 lg:p-12 flex flex-col gap-8 w-full animate-in fade-in duration-700">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "hud-glass p-8 rounded-3xl text-left transition-all hover:-translate-y-1 group relative overflow-hidden hud-border flex flex-col h-full",
                mode.accent
              )}
            >
              <div className="flex justify-between items-start mb-10">
                <div className={cn("p-3 rounded-xl bg-black/60 border border-white/10", mode.color)}>
                  <mode.icon className="w-6 h-6" />
                </div>
                <span className="text-[8px] font-mono opacity-40 uppercase tracking-widest">{mode.protocol}</span>
              </div>
              
              <div className="space-y-2 flex-1">
                <h3 className="text-2xl font-black italic uppercase text-white tracking-tighter">{mode.title}</h3>
                <p className="text-[10px] text-zinc-500 font-medium leading-relaxed uppercase tracking-wider">{mode.desc}</p>
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-8">
                <div className="flex items-center gap-2">
                  <Zap className={cn("w-4 h-4", mode.cost > 0 ? mode.color : "text-zinc-700")} />
                  <span className="text-xl font-black italic text-white">{mode.cost} <span className="text-[9px] uppercase font-mono text-zinc-500">Units</span></span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* STATS FOOTER */}
        <div className="hud-glass p-8 rounded-3xl hud-border flex flex-col md:flex-row items-center gap-8 mt-4">
           <div className="flex items-center gap-4 md:border-r border-white/10 md:pr-8">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                <Terminal className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="text-technical text-primary">Your Performance</span>
                <p className="text-[10px] font-bold text-white/40 uppercase italic">Recent Stats</p>
              </div>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 flex-1 w-full">
              {[
                { label: "Accuracy", val: "92%" },
                { label: "Speed", val: "1.2s" },
                { label: "Wins", val: "84" },
                { label: "XP / Match", val: "450" }
              ].map((stat, i) => (
                <div key={i} className="text-center md:text-left">
                   <p className="text-technical mb-1">{stat.label}</p>
                   <p className="text-xl font-black italic text-white leading-none">{stat.val}</p>
                </div>
              ))}
           </div>
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md bg-zinc-950 border border-white/10 p-8 rounded-[2rem]">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <div className={cn("w-16 h-16 mx-auto rounded-2xl flex items-center justify-center bg-black/60 border border-white/10 shadow-xl", selectedMode.color)}>
                <selectedMode.icon className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-black italic uppercase text-white tracking-tighter">{selectedMode.title}</h3>
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">Entry Confirmation</p>
              </div>
            </div>

            <div className="p-6 bg-black/40 rounded-xl border border-white/10 flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-white/40">Cost</span>
              <div className="flex items-center gap-2 text-primary">
                <Zap className="w-5 h-5 fill-primary/20" />
                <span className="text-2xl font-black italic">{selectedMode.cost} Energy</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                className="h-14 rounded-xl bg-primary text-black font-black uppercase italic tracking-widest text-lg hover:opacity-90 transition-all shadow-xl disabled:opacity-20"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
              >
                START GAME
              </button>
              <button 
                className="h-12 rounded-xl border border-white/10 text-[10px] font-mono uppercase text-zinc-500 hover:bg-white/5 transition-all italic"
                onClick={() => setShowConfirm(false)}
              >
                CANCEL
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}