"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Shield, Zap, TrendingUp, History, Medal, ChevronLeft, User, BarChart3, Star, Trophy, Target, Globe, Flame, Sword, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-24 w-full min-h-screen">
        {/* Dossier Header HUD */}
        <header className="p-6 lg:p-10 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-[1800px] mx-auto">
           <Link href="/home" className="w-11 h-11 hud-glass rounded-xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all group">
             <ChevronLeft className="w-5 h-5 group-hover:text-primary transition-colors" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="font-headline font-black uppercase tracking-[0.5em] text-[10px] text-primary italic neon-text-primary">Combat Dossier</h1>
              <span className="text-sm lg:text-xl font-black italic uppercase tracking-tighter text-white/90">Identity Profile</span>
           </div>
           <button className="w-11 h-11 hud-glass rounded-xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all group">
             <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-700" />
           </button>
        </header>

        <div className="w-full max-w-[1800px] mx-auto px-4 lg:px-10 py-10 flex flex-col lg:grid lg:grid-cols-12 gap-12 overflow-y-auto no-scrollbar flex-1 pb-32">
           
           {/* Identity Panel */}
           <div className="lg:col-span-5 flex flex-col items-center gap-12 animate-in fade-in zoom-in-95 duration-1000">
              <div className="relative group">
                 <div className="absolute inset-0 bg-primary/20 blur-[120px] animate-pulse rounded-full" />
                 <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-[4rem] border-[4px] border-primary/30 overflow-hidden relative z-10 shadow-2xl p-2 bg-black/60 transition-transform group-hover:scale-105 duration-1000">
                    <Image src={data.avatar} alt="Avatar" width={320} height={320} className="object-cover rounded-[3.25rem]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    {/* Rank Floating Badge */}
                    <div className="absolute -bottom-2 -left-2 bg-secondary rounded-2xl px-8 py-3 text-2xl font-black text-black border-4 border-background shadow-xl italic z-20">
                      LVL {data.level}
                    </div>
                 </div>
              </div>

              <div className="text-center space-y-4">
                 <h2 className="text-5xl lg:text-7xl font-black font-headline uppercase tracking-tighter italic leading-none text-white">{data.username}</h2>
                 <div className="flex items-center justify-center gap-3 py-2 px-8 hud-glass rounded-full border-primary/20 self-center mx-auto">
                    <Trophy className="w-4 h-4 text-primary fill-primary/20" />
                    <p className="text-[10px] lg:text-xs font-black text-primary uppercase tracking-[0.4em] italic drop-shadow-sm">{data.rank} LEAGUE ELITE</p>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
                <div className="hud-panel p-8 rounded-[2.5rem] border-white/5 flex flex-col items-center gap-3 text-center transition-all hover:border-secondary/30 group">
                    <Globe className="w-8 h-8 text-secondary transition-transform group-hover:scale-110" />
                    <div className="flex flex-col">
                        <span className="text-2xl lg:text-3xl font-black italic tracking-tighter text-white">#42</span>
                        <span className="text-[8px] font-black uppercase text-white/20 tracking-[0.3em] italic">Global Rank</span>
                    </div>
                </div>
                <div className="hud-panel p-8 rounded-[2.5rem] border-white/5 flex flex-col items-center gap-3 text-center transition-all hover:border-primary/30 group">
                    <Medal className="w-8 h-8 text-primary transition-transform group-hover:scale-110" />
                    <div className="flex flex-col">
                        <span className="text-2xl lg:text-3xl font-black italic tracking-tighter text-white">12</span>
                        <span className="text-[8px] font-black uppercase text-white/20 tracking-[0.3em] italic">Achievements</span>
                    </div>
                </div>
              </div>
           </div>

           {/* Performance Column */}
           <div className="lg:col-span-7 flex flex-col gap-12">
              <section className="space-y-6">
                 <div className="flex items-center gap-3 px-2">
                   <BarChart3 className="w-4 h-4 text-white/20" />
                   <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.5em] text-white/30 italic">Tactical Performance</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                       { label: 'Battles', val: '142', icon: Sword, color: 'primary' },
                       { label: 'Avg IQ', val: '8.4K', icon: Zap, color: 'secondary' },
                       { label: 'Best Streak', val: '12', icon: Flame, color: 'orange-500' },
                    ].map((stat, i) => {
                       const Icon = stat.icon;
                       return (
                         <div key={i} className="hud-panel p-10 rounded-[3rem] border-white/5 flex flex-col items-center gap-4 text-center group hover:scale-105 transition-all">
                            <Icon className={cn("w-10 h-10 transition-all group-hover:scale-110", 
                              stat.color === 'primary' ? 'text-primary' : 
                              stat.color === 'secondary' ? 'text-secondary' : 'text-orange-500'
                            )} />
                            <div className="space-y-1">
                               <span className="text-3xl lg:text-5xl font-black italic leading-none tracking-tighter text-white/90">{stat.val}</span>
                               <p className="text-[9px] font-black uppercase text-white/30 tracking-[0.2em] italic">{stat.label}</p>
                            </div>
                         </div>
                       );
                    })}
                 </div>
              </section>

              <section className="space-y-6 pb-20">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                      <History className="w-4 h-4 text-white/20" />
                      <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.5em] text-white/30 italic">Combat Log Extraction</h3>
                    </div>
                    <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em] cursor-pointer hover:neon-text-primary transition-all italic flex items-center gap-1">FULL LOG <ChevronRight className="w-3 h-3" /></span>
                 </div>
                 <div className="grid grid-cols-1 gap-4">
                    {[...Array(4)].map((_, i) => (
                       <div key={i} className="hud-panel rounded-[2rem] p-8 lg:p-10 flex items-center justify-between border-white/5 group hover:bg-white/[0.03] transition-all duration-700 hover:border-primary/20">
                          <div className="flex items-center gap-10">
                             <div className={cn(
                                "w-1.5 h-16 rounded-full shadow-2xl",
                                i % 2 === 0 ? "bg-green-500 shadow-green-500/30" : "bg-destructive shadow-destructive/30"
                             )} />
                             <div className="space-y-2">
                                <h5 className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter leading-none text-white/90">{i % 2 === 0 ? 'Victory Secured' : 'Tactical Defeat'}</h5>
                                <p className="text-[9px] text-white/30 uppercase tracking-[0.4em] font-black italic">Sector {10 + i}G • Ranked Duel • IQ Rating {850 + i * 50}</p>
                             </div>
                          </div>
                          <div className="text-right flex flex-col items-end gap-1">
                             <p className={cn(
                                "text-2xl lg:text-4xl font-black italic tracking-tighter",
                                i % 2 === 0 ? "text-green-400" : "text-destructive"
                             )}>
                                {i % 2 === 0 ? '+65' : '-22'} IQ
                             </p>
                             <span className="text-[8px] font-black uppercase tracking-widest text-white/10 italic">{(i + 1) * 3}H AGO</span>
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
