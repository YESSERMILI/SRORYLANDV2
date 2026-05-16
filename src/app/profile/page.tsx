"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Zap, ChevronLeft, Trophy, Flame, Sword, ChevronRight, User, Cpu, Activity, History } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data } = useGameData();

  return (
    <SceneContainer className="lg:pl-28">
      <NavBar />
      
      {/* Fixed Header */}
      <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-[#020617]/90 backdrop-blur-xl z-20 border-b border-white/10 w-full max-w-7xl mx-auto">
         <Link href="/home" className="w-12 h-12 modular-border flex items-center justify-center hover:bg-white/10 transition-all">
           <ChevronLeft className="w-6 h-6 text-white/40" />
         </Link>
         <div className="flex flex-col items-center">
            <h1 className="text-[10px] font-black text-secondary tracking-[0.5em] uppercase mb-1 leading-none italic">NODE_TELEMETRY</h1>
            <span className="text-2xl lg:text-4xl font-black italic uppercase tracking-tighter leading-none text-white glow-text-secondary">PROFILE</span>
         </div>
         <button className="w-12 h-12 modular-border flex items-center justify-center hover:bg-white/10 transition-all">
           <Settings className="w-6 h-6 text-white/40" />
         </button>
      </header>

      {/* Main Content with bottom padding for mobile bar */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-10 py-10 lg:py-16 overflow-y-auto no-scrollbar pb-40 lg:pb-20">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-20">
           
           {/* LEFT COLUMN: IDENTITY */}
           <div className="lg:col-span-4 flex flex-col items-center gap-12 animate-in slide-in-from-left duration-700">
              <div className="relative group">
                 <div className="absolute -inset-10 bg-secondary/10 blur-[80px] rounded-full animate-pulse" />
                 <div className="w-64 h-64 lg:w-80 lg:h-80 modular-border border-white/10 overflow-hidden relative z-10 p-2 bg-slate-900 shadow-2xl transition-transform group-hover:scale-[1.02] duration-700">
                    <div className="w-full h-full relative overflow-hidden">
                      <Image src={data.avatar} alt="Avatar" fill className="object-cover grayscale group-hover:grayscale-0 transition-all" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute -bottom-2 -right-2 bg-secondary px-6 py-3 text-2xl font-black text-slate-950 modular-border italic z-20 shadow-[0_0_30px_rgba(6,182,212,0.4)] border-none">
                      LVL {data.level}
                    </div>
                 </div>
              </div>

              <div className="text-center space-y-6 w-full">
                 <h2 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter text-white glow-text-secondary leading-none">{data.username}</h2>
                 <div className="inline-flex items-center gap-3 py-2.5 px-6 modular-border border-secondary/20 bg-secondary/5">
                    <Trophy className="w-5 h-5 text-secondary" />
                    <span className="text-xs font-black text-secondary uppercase tracking-widest italic">{data.rank} RANK NODAL</span>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-6 mt-8">
                   <div className="modular-border bg-slate-900/40 p-8 flex flex-col items-center gap-2 border-white/5 shadow-xl group hover:border-secondary/20 transition-all">
                      <span className="text-3xl font-black italic tracking-tighter text-white">#42</span>
                      <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic">GLOBAL_POS</span>
                   </div>
                   <div className="modular-border bg-slate-900/40 p-8 flex flex-col items-center gap-2 border-white/5 shadow-xl group hover:border-secondary/20 transition-all">
                      <span className="text-3xl font-black italic tracking-tighter text-white">12</span>
                      <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic">BADGES</span>
                   </div>
                 </div>
              </div>
           </div>

           {/* RIGHT COLUMN: PERFORMANCE & HISTORY */}
           <div className="lg:col-span-8 flex flex-col gap-16 animate-in slide-in-from-right duration-700">
              {/* STATS GRID */}
              <section className="space-y-8">
                 <div className="flex items-center gap-4 px-2">
                   <Activity className="w-5 h-5 text-secondary" />
                   <h3 className="text-[11px] font-black uppercase tracking-[0.5em] text-white/40 italic">ANALYTIC_METRICS</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                       { label: 'Total Challenges', val: '142', icon: Sword, color: 'text-emerald-400' },
                       { label: 'Knowledge XP', val: '8.4K', icon: Zap, color: 'text-secondary' },
                       { label: 'Current Streak', val: '12', icon: Flame, color: 'text-orange-500' },
                    ].map((stat, i) => (
                      <div key={i} className="modular-border bg-slate-900/40 p-10 flex flex-col items-center gap-6 text-center border-white/5 shadow-xl group hover:bg-slate-900 hover:border-secondary/20 transition-all">
                         <stat.icon className={cn("w-10 h-10", stat.color, "transition-transform group-hover:scale-110")} />
                         <div className="space-y-2">
                            <span className="text-4xl font-black italic tracking-tighter text-white leading-none uppercase">{stat.val}</span>
                            <p className="text-[9px] font-black text-white/30 uppercase tracking-widest leading-none italic mt-3">{stat.label}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </section>

              {/* RECENT ACTIVITY */}
              <section className="space-y-8">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-4">
                      <History className="w-5 h-5 text-secondary" />
                      <h3 className="text-[11px] font-black uppercase tracking-[0.5em] text-white/40 italic">RECENT_DATA_LOGS</h3>
                    </div>
                    <button className="text-[10px] font-black text-secondary flex items-center gap-3 hover:gap-5 transition-all italic tracking-[0.3em] uppercase group">
                      ACCESS_FULL_LOG
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                 </div>
                 <div className="flex flex-col gap-5">
                    {[...Array(3)].map((_, i) => (
                       <div key={i} className="modular-border bg-slate-900/40 p-8 flex items-center justify-between border-white/5 shadow-lg group hover:bg-slate-900 hover:border-secondary/20 transition-all">
                          <div className="flex items-center gap-8">
                             <div className={cn(
                                "w-1.5 h-16 modular-border border-0",
                                i % 2 === 0 ? "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" : "bg-destructive shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                             )} />
                             <div className="space-y-2">
                                <h5 className="text-xl font-black italic uppercase tracking-tight text-white leading-none">{i % 2 === 0 ? 'CHALLENGE_VICTORY' : 'TRAINING_SESSION'}</h5>
                                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest leading-none italic mt-2">MODULE: {i % 2 === 0 ? 'RANKED' : 'CASUAL'} • +{850 + i * 50} NODES</p>
                             </div>
                          </div>
                          <div className="text-right space-y-2">
                             <p className={cn(
                                "text-2xl font-black italic tracking-tighter leading-none",
                                i % 2 === 0 ? "text-emerald-400" : "text-white/40"
                             )}>
                                {i % 2 === 0 ? '+65' : '+15'} XP
                             </p>
                             <span className="text-[9px] font-black text-white/20 uppercase italic tracking-[0.4em] mt-2 block">{(i + 1) * 3}H_AGO</span>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>
           </div>
        </div>
      </main>
    </SceneContainer>
  );
}