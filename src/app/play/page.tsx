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
import { Button } from "@/components/ui/button";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Node',
    desc: 'Competitive simulation for sector supremacy.',
    icon: ShieldCheck,
    cost: 2,
    color: 'text-primary',
    accent: 'bg-primary/5',
    category: 'Protocol 01'
  },
  {
    id: 'casual',
    title: 'Training Module',
    desc: 'Low-stakes cognitive enhancement session.',
    icon: Brain,
    cost: 0,
    color: 'text-zinc-400',
    accent: 'bg-zinc-900/40',
    category: 'Practice'
  },
  {
    id: 'event',
    title: 'Elite Circuit',
    desc: 'Limited-time high-density reward stream.',
    icon: Trophy,
    cost: 5,
    color: 'text-secondary',
    accent: 'bg-secondary/5',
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
      <SceneContainer className="flex items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-12 text-center">
          <div className="w-24 h-24 border-4 border-primary border-t-transparent animate-spin rounded-full glow-primary" />
          <div className="space-y-4">
            <h2 className="text-4xl font-black italic uppercase text-primary animate-pulse">Establishing_Link</h2>
            <p className="text-technical font-mono">Syncing neural pathways...</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-zinc-950/80 backdrop-blur-md z-20 border-b border-white/5 w-full">
           <Link href="/home" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
             <ChevronLeft className="w-5 h-5" />
           </Link>
           <div className="text-center">
              <p className="text-technical text-primary">Tactical Operations</p>
              <h1 className="text-2xl font-black italic uppercase text-white">Select_Module</h1>
           </div>
           <div className="flex items-center gap-4 px-4 py-2 bg-zinc-900 border border-white/10 rounded-lg text-sm font-mono">
              <Zap className="w-4 h-4 text-primary" />
              <span>{data.energy}/10 Units</span>
           </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "hud-glass p-8 rounded-2xl text-left transition-all hover:-translate-y-2 group relative overflow-hidden",
                mode.accent
              )}
            >
              <div className="flex justify-between items-start mb-12">
                <div className={cn("p-4 rounded-xl bg-black/40 border border-white/10", mode.color)}>
                  <mode.icon className="w-8 h-8" />
                </div>
                <span className="text-technical opacity-40">{mode.category}</span>
              </div>
              
              <div className="space-y-4 mb-12">
                <h3 className="text-3xl font-black italic uppercase text-white">{mode.title}</h3>
                <p className="text-xs text-zinc-500 font-mono leading-relaxed">{mode.desc}</p>
              </div>

              <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className={cn("w-4 h-4", mode.cost > 0 ? mode.color : "text-zinc-600")} />
                  <span className="text-xl font-bold italic">{mode.cost} <span className="text-[10px] uppercase font-mono text-zinc-500">Units</span></span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* STATS OVERLAY */}
        <div className="hud-glass p-10 rounded-2xl flex flex-col md:flex-row items-center gap-10">
           <div className="flex items-center gap-4 border-r border-white/10 pr-10">
              <Terminal className="w-6 h-6 text-primary" />
              <span className="text-technical">Protocol Analysis</span>
           </div>
           <div className="flex gap-12 flex-1">
              <div>
                 <p className="text-[10px] font-mono text-zinc-500 uppercase">Avg. Accuracy</p>
                 <p className="text-2xl font-bold italic text-white">92.4%</p>
              </div>
              <div>
                 <p className="text-[10px] font-mono text-zinc-500 uppercase">Neural Speed</p>
                 <p className="text-2xl font-bold italic text-white">1.2s</p>
              </div>
              <div>
                 <p className="text-[10px] font-mono text-zinc-500 uppercase">Success Rate</p>
                 <p className="text-2xl font-bold italic text-white">84%</p>
              </div>
           </div>
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md bg-zinc-950 border border-white/10 p-10 rounded-2xl">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <div className={cn("w-20 h-20 mx-auto rounded-2xl flex items-center justify-center bg-black/40 border border-white/10", selectedMode.color)}>
                <selectedMode.icon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black italic uppercase text-white">{selectedMode.title}</h3>
              <p className="text-xs text-zinc-500 font-mono">Confirm unit allocation for this operation.</p>
            </div>

            <div className="p-6 bg-black/40 rounded-xl border border-white/10 flex items-center justify-between">
              <span className="text-technical">Fee Allocation</span>
              <div className="flex items-center gap-2 text-primary">
                <Zap className="w-5 h-5 fill-primary/20" />
                <span className="text-2xl font-bold italic">{selectedMode.cost} UNITS</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                className="h-14 rounded-xl border border-white/10 text-technical hover:bg-white/5 transition-all"
                onClick={() => setShowConfirm(false)}
              >
                ABORT
              </button>
              <button 
                className="h-14 rounded-xl bg-primary text-black font-bold uppercase italic hover:opacity-90 transition-all disabled:opacity-50"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
              >
                INITIALIZE
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}