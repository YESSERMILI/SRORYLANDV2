"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Trophy, Zap, ShieldCheck, ChevronRight, ChevronLeft, Terminal, Target } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked_Link',
    desc: 'Competitive simulation for sector supremacy.',
    icon: ShieldCheck,
    cost: 2,
    color: 'text-primary',
    accent: 'bg-primary/[0.03]',
    protocol: 'ALPHA_01'
  },
  {
    id: 'casual',
    title: 'Training_Module',
    desc: 'Low-stakes cognitive enhancement session.',
    icon: Brain,
    cost: 0,
    color: 'text-zinc-500',
    accent: 'bg-zinc-900/40',
    protocol: 'GAMMA_99'
  },
  {
    id: 'event',
    title: 'Elite_Circuit',
    desc: 'Limited-time high-density reward stream.',
    icon: Trophy,
    cost: 5,
    color: 'text-secondary',
    accent: 'bg-secondary/[0.03]',
    protocol: 'OMEGA_X'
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
      <SceneContainer className="flex items-center justify-center">
        <div className="flex flex-col items-center gap-12 text-center animate-in zoom-in duration-500">
          <div className="w-24 h-24 border-4 border-primary border-t-transparent animate-spin rounded-full glow-primary" />
          <div className="space-y-4">
            <h2 className="text-5xl font-black italic uppercase text-primary animate-pulse tracking-tighter">Establishing_Link</h2>
            <p className="text-technical">Synchronizing neural pathways...</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-zinc-950/80 backdrop-blur-md z-20 border-b border-white/5 w-full">
        <div className="flex items-center gap-6">
           <Link href="/home" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
             <ChevronLeft className="w-5 h-5" />
           </Link>
           <div className="flex flex-col">
              <span className="text-technical text-primary">Tactical_Operations</span>
              <h1 className="text-2xl font-black italic uppercase text-white tracking-tighter">Select_Module</h1>
           </div>
        </div>
        <div className="flex items-center gap-4 px-6 py-2 bg-zinc-900 border border-white/10 rounded-xl text-sm font-mono shadow-2xl">
           <Zap className="w-4 h-4 text-primary" />
           <span className="font-bold">{data.energy}/10 Units</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-12 w-full animate-in fade-in duration-700">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {MODES.map((mode) => (
            <button 
              key={mode.id}
              onClick={() => handleModeClick(mode)}
              className={cn(
                "hud-glass p-10 rounded-[2rem] text-left transition-all hover:-translate-y-2 group relative overflow-hidden hud-border",
                mode.accent
              )}
            >
              <div className="flex justify-between items-start mb-16">
                <div className={cn("p-4 rounded-xl bg-black/60 border border-white/10 shadow-2xl", mode.color)}>
                  <mode.icon className="w-8 h-8" />
                </div>
                <span className="text-technical opacity-40">{mode.protocol}</span>
              </div>
              
              <div className="space-y-4 mb-16">
                <h3 className="text-4xl font-black italic uppercase text-white tracking-tighter leading-none">{mode.title}</h3>
                <p className="text-xs text-zinc-500 font-mono leading-relaxed uppercase tracking-wider">{mode.desc}</p>
              </div>

              <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className={cn("w-5 h-5", mode.cost > 0 ? mode.color : "text-zinc-700")} />
                  <span className="text-2xl font-black italic text-white">{mode.cost} <span className="text-[10px] uppercase font-mono text-zinc-500">Units</span></span>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* PERFORMANCE ANALYTICS PANEL */}
        <div className="hud-glass p-12 rounded-[2.5rem] hud-border flex flex-col md:flex-row items-center gap-12">
           <div className="flex items-center gap-6 md:border-r border-white/10 md:pr-12">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <Terminal className="w-6 h-6 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-technical text-primary">Protocol_Analysis</span>
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest italic">Live Efficiency Stream</p>
              </div>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 flex-1">
              {[
                { label: "Avg_Accuracy", val: "92.4%", trend: "STABLE" },
                { label: "Neural_Latency", val: "1.2s", trend: "FAST" },
                { label: "Critical_Success", val: "84%", trend: "HIGH" },
                { label: "XP_Yield", val: "14.2K", trend: "BOOST" }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                   <p className="text-technical">{stat.label}</p>
                   <p className="text-2xl font-black italic text-white leading-none">{stat.val}</p>
                   <p className="text-[8px] font-mono text-primary/60 tracking-widest">{stat.trend}</p>
                </div>
              ))}
           </div>
        </div>
      </main>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md bg-zinc-950 border border-white/10 p-12 rounded-[2.5rem] hud-border">
          <div className="space-y-10">
            <div className="text-center space-y-6">
              <div className={cn("w-20 h-20 mx-auto rounded-2xl flex items-center justify-center bg-black/60 border border-white/10 shadow-2xl", selectedMode.color)}>
                <selectedMode.icon className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <span className="text-technical text-primary">Confirmation_Required</span>
                <h3 className="text-3xl font-black italic uppercase text-white tracking-tighter">{selectedMode.title}</h3>
              </div>
              <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest leading-relaxed">Allocate energy units for link initialization.</p>
            </div>

            <div className="p-8 bg-black/40 rounded-2xl border border-white/10 flex items-center justify-between">
              <span className="text-technical">Allocation_Fee</span>
              <div className="flex items-center gap-3 text-primary">
                <Zap className="w-6 h-6 fill-primary/20" />
                <span className="text-3xl font-black italic">{selectedMode.cost} UNITS</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                className="h-16 rounded-xl bg-primary text-black font-black uppercase italic tracking-widest text-lg hover:opacity-90 transition-all shadow-xl"
                onClick={startMatch}
                disabled={selectedMode.cost > data.energy}
              >
                INITIALIZE_LINK
              </button>
              <button 
                className="h-14 rounded-xl border border-white/10 text-technical hover:bg-white/5 transition-all italic tracking-[0.3em]"
                onClick={() => setShowConfirm(false)}
              >
                ABORT_MISSION
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}