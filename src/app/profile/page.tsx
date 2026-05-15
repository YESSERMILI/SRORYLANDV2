"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Shield, Zap, History, Medal, ChevronLeft, BarChart3, Star, Trophy, Target, Globe, Flame, Sword, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-32 w-full min-h-screen pb-32 lg:pb-10">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-10 h-10 lg:w-12 lg:h-12 glass-panel rounded-xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all shrink-0">
             <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[8px] lg:text-[10px] font-black text-primary italic tracking-[0.4em] uppercase mb-1 leading-none">Status Protocol</h1>
              <span className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter leading-none">Operative ID</span>
           </div>
           <button className="w-10 h-10 lg:w-12 lg:h-12 glass-panel rounded-xl flex items-center justify-center hover:bg-white/10 shrink-0">
             <Settings className="w-5 h-5 lg:w-6 lg:h-6 text-white/40" />
           </button>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-10 py-6 lg:py-10 flex flex-col lg:grid lg:grid-cols-12 gap-10 lg:gap-16 flex-1">
           
           {/* Economy A: Status & Rank Identity */}
           <div className="lg:col-span-4 flex flex-col items-center gap-8 lg:gap-12">
              <div className="relative group">
                 <div className="absolute inset-0 bg-primary/10 blur-[80px] lg:blur-[120px] rounded-full animate-pulse" />
                 <div className="w-48 h-48 lg:w-72 lg:h-72 rounded-[2.5rem] lg:rounded-[4rem] border-[4px] border-white/5 overflow-hidden relative z-10 p-2 lg:p-3 bg-black/60 shadow-2xl transition-transform group-hover:scale-[1.02] duration-700">
                    <Image src={data.avatar} alt="Avatar" width={300} height={300} className="object-cover rounded-[2rem] lg:rounded-[3rem]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    <div className="absolute -bottom-2 -right-2 bg-secondary rounded-2xl px-4 lg:px-6 py-2 text-base lg:text-2xl font-black text-white border-4 border-background italic z-20 shadow-2xl">
                      LVL {data.level}
                    </div>
                 </div>
              </div>

              <div className="text-center space-y-3 lg:space-y-5">
                 <h2 className="text-3xl lg:text-5xl font-black italic uppercase leading-none tracking-tighter">{data.username}</h2>
                 <div className="inline-flex items-center gap-3 py-2 px-6 rounded-full glass-panel border-primary/20 bg-primary/5">
                    <Trophy className="w-4 h-4 text-primary fill-primary/20" />
                    <span className="text-[8px] lg:text-[10px] font-black text-primary uppercase tracking-[0.2em] italic">{data.rank} SECTOR ELITE</span>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:gap-6 w-full">
                <div className="glass-panel p-6 lg:p-10 rounded-[2rem] lg:rounded-[3rem] flex flex-col items-center gap-2 transition-all hover:border-secondary/30 group bg-black/40 border-white/5">
                    <Globe className="w-5 h-5 lg:w-8 lg:h-8 text-secondary opacity-40 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-2xl lg:text-4xl font-black italic tracking-tighter">#42</span>
                    <span className="text-[8px] lg:text-[10px] font-black text-white/20 uppercase tracking-widest">Global Rank</span>
                </div>
                <div className="glass-panel p-6 lg:p-10 rounded-[2rem] lg:rounded-[3rem] flex flex-col items-center gap-2 transition-all hover:border-primary/30 group bg-black/40 border-white/5">
                    <Medal className="w-5 h-5 lg:w-8 lg:h-8 text-primary opacity-40 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-2xl lg:text-4xl font-black italic tracking-tighter">12</span>
                    <span className="text-[8px] lg:text-[10px] font-black text-white/20 uppercase tracking-widest">Unlocked</span>
                </div>
              </div>
           </div>

           {/* Performance Matrix */}
           <div className="lg:col-span-8 flex flex-col gap-10 lg:gap-14">
              <section className="space-y-6">
                 <div className="flex items-center gap-3 px-2">
                   <BarChart3 className="w-4 h-4 text-white/20" />
                   <h3 className="text-[8px] lg:text-[10px] font-black text-white/30 uppercase tracking-[0.4em] italic">Intelligence Metrics</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
                    {[
                       { label: 'Battles', val: '142', icon: Sword, color: 'text-primary' },
                       { label: 'Intelligence', val: '8.4K', icon: Zap, color: 'text-secondary' },
                       { label: 'Hot Streak', val: '12', icon: Flame, color: 'text-orange-500' },
                    ].map((stat, i) => (
                      <div key={i} className="glass-panel p-8 lg:p-12 rounded-[2rem] lg:rounded-[3rem] flex flex-col items-center gap-4 text-center group hover:bg-white/[0.05] transition-all border-white/5 bg-black/20 shadow-xl">
                         <stat.icon className={cn("w-6 h-6 lg:w-10 lg:h-10", stat.color, "group-hover:scale-125 transition-transform duration-500")} />
                         <div className="space-y-1">
                            <span className="text-2xl lg:text-4xl font-black italic leading-none tracking-tighter uppercase">{stat.val}</span>
                            <p className="text-[8px] lg:text-[10px] font-black text-white/20 uppercase tracking-widest leading-none">{stat.label}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-6 pb-20">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                      <History className="w-4 h-4 text-white/20" />
                      <h3 className="text-[8px] lg:text-[10px] font-black text-white/30 uppercase tracking-[0.4em] italic leading-none">Session Activity</h3>
                    </div>
                    <button className="text-[8px] lg:text-[10px] font-black text-primary flex items-center gap-1.5 hover:gap-3 transition-all italic tracking-[0.2em] leading-none uppercase">Full Log <ChevronRight className="w-3.5 h-3.5" /></button>
                 </div>
                 <div className="flex flex-col gap-4 lg:gap-5">
                    {[...Array(4)].map((_, i) => (
                       <div key={i} className="glass-panel rounded-[2rem] lg:rounded-[3rem] p-5 lg:p-8 flex items-center justify-between group hover:bg-white/[0.03] transition-all border-white/5 bg-black/40">
                          <div className="flex items-center gap-5 lg:gap-8">
                             <div className={cn(
                                "w-1 lg:w-1.5 h-10 lg:h-14 rounded-full",
                                i % 2 === 0 ? "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]" : "bg-destructive shadow-[0_0_15px_rgba(239,68,68,0.4)]"
                             )} />
                             <div className="space-y-0.5">
                                <h5 className="text-base lg:text-xl font-black italic uppercase tracking-tight">{i % 2 === 0 ? 'Protocol Success' : 'Session Aborted'}</h5>
                                <p className="text-[8px] lg:text-[10px] font-black text-white/20 uppercase tracking-[0.1em] leading-none">Competitive Arena • Sector {10 + i} • Gain: {850 + i * 50}</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className={cn(
                                "text-lg lg:text-3xl font-black italic tracking-tighter leading-none",
                                i % 2 === 0 ? "text-green-400" : "text-destructive"
                             )}>
                                {i % 2 === 0 ? '+65' : '-22'} IQ
                             </p>
                             <span className="text-[8px] lg:text-[10px] font-black text-white/10 uppercase italic tracking-widest">{(i + 1) * 3}H AGO</span>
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
