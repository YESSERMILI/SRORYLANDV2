"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, Clock, Target, Shield, Sword, ChevronLeft, Zap, Coins, Globe } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const EVENTS = [
  {
    id: 1,
    title: "NEURAL_RAID_X",
    type: "Timed Survival",
    prize: "Legendary Crate",
    timeLeft: "04:22:15",
    difficulty: "HARD",
    color: "primary",
    active: true
  },
  {
    id: 2,
    title: "CYBER_DASH",
    type: "Speed Run",
    prize: "500 Credits",
    timeLeft: "12:45:00",
    difficulty: "NORMAL",
    color: "secondary",
    active: true
  },
  {
    id: 3,
    title: "OPERATOR_TRIALS",
    type: "Tournament",
    prize: "50 Premium Tickets",
    timeLeft: "02d 12h",
    difficulty: "EXPERT",
    color: "orange-500",
    active: false
  }
];

export default function EventsPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-20 w-full min-h-screen">
        <header className="p-4 lg:p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/[0.03] w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-9 h-9 hud-panel rounded flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-4 h-4 text-white/40" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[8px] font-technical text-primary tracking-[0.4em] uppercase italic">Sector_Events</h1>
            <span className="text-sm font-black italic uppercase">raids & tournaments</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="flex items-center gap-2 px-3 py-1.5 rounded hud-panel">
                <Zap className="w-3 h-3 text-primary" />
                <span className="text-[9px] font-black italic">{data.energy}/10</span>
             </div>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-6 py-8 flex flex-col gap-6 flex-1">
          {/* Featured Raid Card */}
          <div className="hud-panel p-8 rounded-lg relative overflow-hidden group border-primary/20 bg-primary/[0.02]">
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <Target className="w-48 h-48" />
             </div>
             <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                   <span className="text-[10px] font-technical text-primary italic uppercase tracking-widest">LIVE_SURVIVAL_RAID</span>
                </div>
                <div className="space-y-1">
                   <h2 className="text-4xl lg:text-6xl font-black font-headline italic uppercase tracking-tighter">{EVENTS[0].title}</h2>
                   <p className="text-xs text-white/40 font-black uppercase tracking-[0.4em] italic">Sector 07 :: Elite Level Access</p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                   <div className="space-y-1">
                      <span className="text-[7px] font-technical text-white/20 uppercase">Remaining</span>
                      <p className="text-xl font-black italic text-primary">{EVENTS[0].timeLeft}</p>
                   </div>
                   <div className="space-y-1">
                      <span className="text-[7px] font-technical text-white/20 uppercase">Potential Prize</span>
                      <p className="text-xl font-black italic">{EVENTS[0].prize}</p>
                   </div>
                </div>
                <button className="h-14 px-12 bg-primary text-black font-black uppercase italic tracking-widest text-xs rounded shadow-[0_0_30px_rgba(0,242,255,0.2)] hover:scale-105 transition-all">DEPlOY_NOW</button>
             </div>
          </div>

          {/* Grid of Other Events */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-12">
             {EVENTS.slice(1).map((event) => (
               <div key={event.id} className={cn(
                 "hud-panel p-6 rounded-lg flex items-center justify-between group transition-all",
                 !event.active && "opacity-50 grayscale pointer-events-none"
               )}>
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 rounded hud-panel flex items-center justify-center bg-black/40">
                        <Trophy className={cn("w-7 h-7", event.active ? `text-${event.color}` : "text-white/20")} />
                     </div>
                     <div className="space-y-1">
                        <span className="text-[7px] font-technical text-white/40 uppercase">{event.type}</span>
                        <h3 className="text-xl font-black italic uppercase leading-none">{event.title}</h3>
                        <div className="flex items-center gap-4 text-[9px] font-black uppercase text-white/20">
                           <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {event.timeLeft}</span>
                           <span className="flex items-center gap-1.5"><Shield className="w-3 h-3" /> {event.difficulty}</span>
                        </div>
                     </div>
                  </div>
                  <button className="h-10 px-6 rounded hud-panel text-[8px] font-technical hover:bg-white/5 uppercase transition-all">LINK_GRID</button>
               </div>
             ))}
          </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
