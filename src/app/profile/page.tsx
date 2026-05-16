"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Zap, ChevronLeft, Trophy, Flame, Sword, History, Activity, LogOut, Medal, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="lg:pl-32 bg-black">
      <NavBar />
      
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
         <Link href="/home" className="w-14 h-14 bento-card bg-zinc-900 flex items-center justify-center hover:bg-white hover:text-black transition-all">
           <ChevronLeft className="w-6 h-6" />
         </Link>
         <div className="text-center">
            <h1 className="text-[10px] font-black text-secondary tracking-[0.4em] uppercase mb-1">USER_STATS</h1>
            <span className="text-3xl text-impact text-white glow-text-secondary">MY PROFILE</span>
         </div>
         <div className="flex items-center gap-4">
            <button onClick={logout} className="w-14 h-14 bento-card bg-destructive/10 border border-destructive/20 flex items-center justify-center text-destructive hover:bg-destructive hover:text-white transition-all">
              <LogOut className="w-6 h-6" />
            </button>
         </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 overflow-y-auto no-scrollbar pb-40">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-10 lg:gap-16">
           
           {/* IDENTITY BENTO */}
           <div className="lg:col-span-4 flex flex-col gap-10 animate-in slide-in-from-left duration-700">
              <div className="bento-card bg-primary p-12 flex flex-col items-center gap-8 relative glow-primary">
                 <div className="w-48 h-48 rounded-[2.5rem] overflow-hidden border-8 border-white/20 relative">
                    <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    <div className="absolute -bottom-2 -right-2 bg-secondary px-6 py-2 text-2xl font-black text-black italic rounded-xl">
                      LVL {data.level}
                    </div>
                 </div>
                 <div className="text-center">
                    <h2 className="text-5xl text-impact text-white leading-none">{data.username}</h2>
                    <div className="inline-flex items-center gap-3 mt-4 py-2 px-6 bg-black/20 rounded-full border border-white/10">
                       <Trophy className="w-4 h-4 text-secondary" />
                       <span className="text-xs font-black text-white uppercase italic">{data.rank} RANK</span>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div className="bento-card bg-zinc-900 p-8 flex flex-col items-center gap-2 border border-white/5">
                    <span className="text-4xl text-impact text-white">#42</span>
                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">WORLD POS</span>
                 </div>
                 <div className="bento-card bg-white p-8 flex flex-col items-center gap-2">
                    <span className="text-4xl text-impact text-black">12</span>
                    <span className="text-[10px] font-black text-black/40 uppercase tracking-widest">BADGES</span>
                 </div>
              </div>
           </div>

           {/* ANALYTICS BENTO */}
           <div className="lg:col-span-8 flex flex-col gap-12 animate-in slide-in-from-right duration-700">
              <section className="space-y-6">
                 <div className="flex items-center gap-4 px-2">
                   <Activity className="w-6 h-6 text-secondary" />
                   <h3 className="text-[12px] font-black uppercase tracking-[0.4em] text-white/40 italic">CORE_METRICS</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                       { label: 'CHALLENGES', val: '142', icon: Sword, color: 'text-emerald-400' },
                       { label: 'KNOWLEDGE XP', val: (data.xp / 1000).toFixed(1) + 'K', icon: Zap, color: 'text-secondary' },
                       { label: 'BEST STREAK', val: data.streak, icon: Flame, color: 'text-orange-500' },
                    ].map((stat, i) => (
                      <div key={i} className="bento-card bg-zinc-900 border border-white/5 p-10 flex flex-col items-center gap-6 text-center group hover:border-secondary/40 transition-colors">
                         <stat.icon className={cn("w-12 h-12 transition-transform group-hover:scale-110", stat.color)} />
                         <div>
                            <span className="text-5xl text-impact text-white leading-none">{stat.val}</span>
                            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mt-4 italic">{stat.label}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </section>

              {/* LOGS */}
              <section className="space-y-6">
                 <div className="flex items-center gap-4 px-2">
                   <History className="w-6 h-6 text-secondary" />
                   <h3 className="text-[12px] font-black uppercase tracking-[0.4em] text-white/40 italic">SESSION_LOGS</h3>
                 </div>
                 <div className="flex flex-col gap-4">
                    {[...Array(3)].map((_, i) => (
                       <div key={i} className="bento-card bg-zinc-900/40 p-10 flex items-center justify-between border border-white/5 group hover:bg-zinc-800 transition-colors">
                          <div className="flex items-center gap-10">
                             <div className={cn(
                                "w-1.5 h-16 rounded-full",
                                i % 2 === 0 ? "bg-secondary glow-secondary" : "bg-primary glow-primary"
                             )} />
                             <div>
                                <h5 className="text-2xl text-impact text-white leading-none">{i % 2 === 0 ? 'VICTORY' : 'TRAINING'}</h5>
                                <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mt-3">MODULE: {i % 2 === 0 ? 'RANKED' : 'CASUAL'} • +{850 + i * 50} XP</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className={cn(
                                "text-3xl text-impact leading-none",
                                i % 2 === 0 ? "text-secondary" : "text-white/40"
                             )}>
                                +{i % 2 === 0 ? '65' : '15'} XP
                             </p>
                             <span className="text-[9px] font-black text-white/10 uppercase italic tracking-widest mt-3 block">{(i + 1) * 3}H AGO</span>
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