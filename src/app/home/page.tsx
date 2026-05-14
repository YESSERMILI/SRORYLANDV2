"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Flame, Coins, Play, Zap, Target, Trophy, Bell, Activity, Sparkles, ChevronRight, Cpu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-24 w-full min-h-screen">
        
        {/* Superior Data Stream Header */}
        <header className="p-4 lg:p-8 flex items-center justify-between w-full max-w-7xl mx-auto animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative">
              <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-xl border border-white/10 overflow-hidden bg-black/40 p-0.5 group">
                <Image src={data.avatar} alt="User" width={64} height={64} className="object-cover rounded-lg group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-primary text-black text-[10px] font-black rounded flex items-center justify-center border-2 border-background">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                 <span className="text-[8px] font-black text-primary tracking-[0.3em] uppercase">{data.rank} TIER</span>
                 <div className="w-1 h-1 rounded-full bg-white/20" />
                 <Activity className="w-3 h-3 text-white/20" />
              </div>
              <h2 className="text-lg lg:text-2xl font-black font-headline italic uppercase tracking-tight">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-4">
             <div className="hidden sm:flex items-center gap-2 glass px-4 py-2 rounded-lg border-white/5">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-[10px] font-black italic">{data.streak}D</span>
             </div>
             <div className="flex items-center gap-2 glass px-4 py-2 rounded-lg border-white/5">
                <Coins className="w-4 h-4 text-yellow-400" />
                <span className="text-[10px] font-black italic">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 glass px-4 py-2 rounded-lg border-white/5 border-primary/20">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-[10px] font-black italic">{data.energy}/10</span>
             </div>
             <button className="w-10 h-10 glass rounded-lg flex items-center justify-center border-white/5 hover:bg-white/5 transition-all">
                <Bell className="w-5 h-5 text-white/30" />
             </button>
          </div>
        </header>

        <div className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
          
          {/* Tactical Center */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* The Arena Deployment Module */}
            <div className="hud-panel aspect-[16/9] lg:aspect-auto lg:min-h-[500px] flex flex-col items-center justify-center relative p-8 group">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-50" />
              <div className="absolute top-6 left-6 flex items-center gap-2 opacity-30">
                 <Cpu className="w-4 h-4" />
                 <span className="text-[8px] font-black tracking-[0.4em] uppercase">SYSTEM_DEPLOYMENT_ACTIVE</span>
              </div>
              
              <Link href="/play" className="relative z-10 group/play">
                <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-full flex items-center justify-center relative">
                   <div className="absolute inset-0 bg-primary/20 blur-[60px] group-hover/play:blur-[100px] transition-all duration-700 rounded-full animate-pulse-soft" />
                   <div className="w-full h-full glass rounded-full border-primary/30 flex items-center justify-center group-hover/play:scale-105 transition-all duration-700 shadow-2xl relative z-10">
                      <Play className="w-12 h-12 lg:w-16 lg:h-16 text-primary fill-primary ml-2 drop-shadow-[0_0_15px_rgba(190,100,50,0.8)]" />
                   </div>
                   <div className="absolute -inset-4 border border-primary/10 rounded-full animate-spin [animation-duration:10s]" />
                </div>
                <div className="mt-8 text-center space-y-2">
                   <span className="block text-[10px] font-black text-white/30 tracking-[0.5em] uppercase italic">Begin Operations</span>
                   <h3 className="text-3xl lg:text-6xl font-black font-headline italic uppercase tracking-tighter text-white drop-shadow-2xl">IQ ARENA</h3>
                </div>
              </Link>

              <div className="absolute bottom-10 left-10 right-10 max-w-xl mx-auto w-full px-6">
                 <div className="flex justify-between items-end mb-2">
                    <span className="text-[8px] font-black text-primary tracking-[0.3em] uppercase">NEURAL_SYNC: {data.xp % 1000 / 10}%</span>
                    <span className="text-[8px] font-black text-white/20 tracking-[0.3em] uppercase">LVL {data.level} NEXT</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
                    <div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(190,100,50,0.5)] transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                 </div>
              </div>
            </div>

            {/* Sub-Modules Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="hud-panel p-6 flex items-center gap-6 group hover:border-primary/20 transition-all">
                  <div className="w-14 h-14 glass rounded-xl flex items-center justify-center shrink-0 border-primary/20 shadow-inner">
                     <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                     <span className="text-[8px] font-black text-white/20 tracking-[0.3em] uppercase">Daily Objective</span>
                     <h4 className="text-base font-black italic uppercase">Grid Dominator</h4>
                     <div className="mt-3 flex items-center gap-2">
                        <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                           <div className="h-full bg-primary w-2/3" />
                        </div>
                        <span className="text-[8px] font-black text-primary italic">2/3</span>
                     </div>
                  </div>
               </div>
               
               <div className="hud-panel p-6 flex items-center gap-6 group hover:border-secondary/20 transition-all">
                  <div className="w-14 h-14 glass rounded-xl flex items-center justify-center shrink-0 border-secondary/20 shadow-inner">
                     <Trophy className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                     <span className="text-[8px] font-black text-white/20 tracking-[0.3em] uppercase">Sector Standing</span>
                     <h4 className="text-base font-black italic uppercase">Veteran League</h4>
                     <p className="text-[9px] text-white/40 font-bold mt-1 uppercase tracking-widest italic">Top 12% in current cycle</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Intel Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
             <section className="space-y-4">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-primary" />
                      <h3 className="text-[9px] font-black text-white/30 tracking-[0.4em] uppercase">Network Events</h3>
                   </div>
                   <button className="text-[8px] font-black text-primary hover:opacity-100 transition-opacity tracking-[0.2em]">LIVE_FEED</button>
                </div>
                <div className="hud-panel aspect-[4/3] relative overflow-hidden group cursor-pointer border-white/10">
                   <Image src="https://picsum.photos/seed/event1/600/400" alt="Event" fill className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex flex-col justify-end">
                      <div className="px-3 py-1 bg-primary/80 rounded self-start mb-2">
                         <span className="text-[8px] font-black text-black tracking-[0.2em] uppercase">Limited_Event</span>
                      </div>
                      <h4 className="text-xl font-black italic uppercase tracking-tighter leading-none">Cyber Ramadan Cup</h4>
                      <p className="text-[9px] text-white/50 font-bold uppercase tracking-[0.3em] mt-2">Active now • 50k pool</p>
                   </div>
                </div>
             </section>

             <section className="space-y-4">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <Activity className="w-3 h-3 text-secondary" />
                      <h3 className="text-[9px] font-black text-white/30 tracking-[0.4em] uppercase">Top Rivals</h3>
                   </div>
                </div>
                <div className="hud-panel p-4 space-y-4 border-white/5">
                   {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/[0.03] transition-all group cursor-pointer border border-transparent hover:border-white/5">
                         <div className="flex items-center gap-3">
                            <span className={cn(
                               "text-[10px] font-black w-4 text-center italic",
                               i === 0 ? "text-primary" : "text-white/20"
                            )}>{i+1}</span>
                            <div className="w-8 h-8 rounded-lg bg-black/40 border border-white/10 overflow-hidden relative">
                               <Image src={`https://picsum.photos/seed/${i+50}/48/48`} alt="Ranker" width={48} height={48} className="object-cover" />
                            </div>
                            <div className="flex flex-col">
                               <span className="text-[11px] font-black italic uppercase tracking-tight group-hover:text-primary transition-colors">Operative_{i+1}</span>
                               <span className="text-[7px] font-black text-white/20 tracking-[0.2em]">PLATINUM</span>
                            </div>
                         </div>
                         <div className="text-right">
                            <span className="text-[10px] font-black italic text-white/60">{(15000 - i * 1200).toLocaleString()}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </section>
          </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
