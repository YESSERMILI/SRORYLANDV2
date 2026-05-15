"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ChevronLeft, ShieldCheck, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Match',
    desc: 'Compete for points and climb the leaderboard.',
    icon: ShieldCheck,
    cost: 2,
    color: 'bg-blue-500',
    category: 'Competitive'
  },
  {
    id: 'casual',
    title: 'Quick Play',
    desc: 'Relaxed mode for learning and practice.',
    icon: Brain,
    cost: 0,
    color: 'bg-emerald-500',
    category: 'Training'
  },
  {
    id: 'event',
    title: 'Tournament',
    desc: 'Special events with massive credit prizes.',
    icon: Trophy,
    cost: 5,
    color: 'bg-amber-500',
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
      }, 2000);
    }
  };

  return (
    <SceneContainer className="lg:pt-16 pb-20 lg:pb-0">
      <NavBar />
      
      <main className="w-full max-w-4xl mx-auto px-4 py-12 space-y-12">
        <header className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Select Game Mode</h1>
          <p className="text-slate-500 max-w-lg mx-auto">Choose how you want to play today. Competitive modes require energy but offer higher rewards.</p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full shadow-sm">
            <Zap className="w-4 h-4 text-primary fill-primary" />
            <span className="font-bold text-sm">Energy: {data.energy}/10</span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 lg:p-10 rounded-3xl shadow-sm hover:shadow-md hover:border-primary transition-all flex items-center gap-6 lg:gap-10 text-left"
            >
              <div className={cn(
                "w-16 h-16 lg:w-24 lg:h-24 rounded-2xl flex items-center justify-center text-white transition-transform group-hover:scale-105",
                mode.color
              )}>
                <mode.icon className="w-8 h-8 lg:w-12 lg:h-12" />
              </div>
              <div className="flex-1 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{mode.category}</span>
                <h3 className="text-2xl font-bold tracking-tight">{mode.title}</h3>
                <p className="text-sm text-slate-500 font-medium">{mode.desc}</p>
              </div>
              <div className="hidden sm:flex flex-col items-end gap-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Cost</span>
                <div className="flex items-center gap-1.5 font-bold text-lg">
                  <Zap className="w-5 h-5 text-primary" />
                  <span>{mode.cost}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Loading Dialog */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-xs p-10 flex flex-col items-center text-center gap-6">
          <div className="w-16 h-16 border-4 border-t-primary border-slate-200 rounded-full animate-spin" />
          <div className="space-y-1">
            <h2 className="text-xl font-bold">Connecting...</h2>
            <p className="text-xs text-slate-500 font-medium">Preparing your quiz session</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Entry Confirmation */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-sm p-8 space-y-8">
          <div className="flex flex-col items-center text-center gap-4">
            <div className={cn("w-20 h-20 rounded-2xl flex items-center justify-center text-white", selectedMode.color)}>
              <selectedMode.icon className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-bold">{selectedMode.title}</h3>
              <p className="text-sm text-slate-500">{selectedMode.desc}</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
            <span className="text-sm font-bold text-slate-500">Entry Cost</span>
            <div className="flex items-center gap-2 text-xl font-bold">
              <Zap className="w-5 h-5 text-primary" />
              <span>{selectedMode.cost} Energy</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Button 
              className="h-14 text-lg font-bold rounded-xl"
              onClick={startMatch}
              disabled={selectedMode.cost > data.energy}
            >
              Let&apos;s Play
            </Button>
            <Button 
              variant="ghost" 
              className="font-bold text-slate-400"
              onClick={() => setShowConfirm(false)}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
