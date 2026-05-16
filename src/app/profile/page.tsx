
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Zap, ChevronLeft, Trophy, Flame, Sword, ChevronRight, User, Cpu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data } = useGameData();

  return (
    <SceneContainer className="lg:pl-24">
      <NavBar />
      
      {/* Scrollable Container */}
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar pb-32">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-slate-950/80 backdrop-blur-xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-10 h-10 modular-border flex items-center justify-center hover:bg-white/10 transition-all border-white/5">
             <ChevronLeft className="w-5 h-5 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[8px] font-black text-primary tracking-[0.5em] uppercase mb-1 leading-none italic">Player_Node_Status</h1>
              <span className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter leading-none text-white glow-text-primary">PROFILE</span>
           </div>
           <button className="w-10 h-10 modular-border flex items-center justify-center hover:bg-white/10 border-white/5">
             <Settings className="w-5 h-5 text-white/40" />
           </button>
        </header>

        <main className="w-full max-w-7xl mx-auto px-4 lg:px-10 py-8 lg:py-12 flex flex-col lg:grid lg:grid-cols-12 gap-10 lg:gap-16">
           
           {/* Identity Section */}
           <div className="lg:col-span-4 flex flex-col items-center gap-10">
              <div className="relative group">
                 <div className="absolute -inset-4 bg-primary/5 blur-[60px] rounded-full animate-pulse" />
                 <div className="w-56 h-56 lg:w-72 lg:h-72 modular-border border-white/10 overflow-hidden relative z-10 p-2 bg-slate-950 shadow-2xl transition-transform group-hover:scale-[1.02] duration-700">
                    <div className="w-full h-full relative overflow-hidden">
                      <Image src={data.avatar} alt="Avatar" fill className="object-cover" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    <div className="absolute -bottom-2 -right-2 bg-primary px-4 py-2 text-xl font-black text-slate-950 modular-border italic z-20 shadow-2xl">
                      LVL {data.level}
                    </div>
                 </div>
              </div>

              <div className="text-center space-y-4 w-full">
                 <h2 className="text-3xl lg:text-4xl font-black italic uppercase tracking-tighter text-white glow-text-primary">{data.username}</h2>
                 <div className="inline-flex items-center gap-2.5 py-2 px-5 modular-border border-primary/20 bg-primary/5">
                    <Trophy className="w-4 h-4 text-primary fill-primary/20" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest italic">{data.rank} RANK</span>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4 mt-6">
                   <div className="modular-border bg-slate-950 p-6 flex flex-col items-center gap-1.5 border-white/5 shadow-xl group hover:border-primary/20 transition-all">
                      <span className="text-2xl font-black italic tracking-tighter text-white">#42</span>
                      <span className="text-[7px] font-black text-white/20 uppercase tracking-widest italic">Global_Rank</span>
                   </div>
                   <div className="modular-border bg-slate-950 p-6 flex flex-col items-center gap-1.5 border-white/5 shadow-xl group hover:border-primary/20 transition-all">
                      <span className="text-2xl font-black italic tracking-tighter text-white">12</span>
                      <span className="text-[7px] font-black text-white/20 uppercase tracking-widest italic">Awards_Gained</span>
                   </div>
                 </div>
              </div>
           </div>

           {/* Stats Section */}
           <div className="lg:col-span-8 flex flex-col gap-12">
              <section className="space-y-6">
                 <div className="flex items-center gap-3 px-1">
                   <Cpu className="w-4 h-4 text-primary" />
                   <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 italic">Performance_Metrics</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
                    {[
                       { label: 'Total Challenges', val: '142', icon: Sword, color: 'text-emerald-400' },
                       { label: 'Knowledge XP', val: '8.4K', icon: Zap, color: 'text-primary' },
                       { label: 'Current Streak', val: '12', icon: Flame, color: 'text-orange-500' },
                    ].map((stat, i) => (
                      <div key={i} className="modular-border bg-slate-950/60 p-8 flex flex-col items-center gap-4 text-center border-white/5 shadow-xl group hover:bg-slate-950 hover:border-primary/20 transition-all">
                         <stat.icon className={cn("w-8 h-8", stat.color, "transition-transform group-hover:scale-110")} />
                         <div className="space-y-1">
                            <span className="text-3xl font-black italic tracking-tighter text-white leading-none uppercase">{stat.val}</span>
                            <p className="text-[8px] font-black text-white/20 uppercase tracking-widest leading-none italic mt-2">{stat.label}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-6">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                      <User className="w-4 h-4 text-primary" />
                      <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 italic">Session_History</h3>
                    </div>
                    <button className="text-[8px] font-black text-primary flex items-center gap-2 hover:gap-4 transition-all italic tracking-[0.2em] uppercase group">
                      Full_History 
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                 </div>
                 <div className="flex flex-col gap-4">
                    {[...Array(3)].map((_, i) => (
                       <div key={i} className="modular-border bg-slate-950/60 p-6 flex items-center justify-between border-white/5 shadow-lg group hover:bg-slate-950 hover:border-primary/20 transition-all">
                          <div className="flex items-center gap-6">
                             <div className={cn(
                                "w-1 h-12 modular-border border-0",
                                i % 2 === 0 ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]" : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]"
                             )} />
                             <div className="space-y-1">
                                <h5 className="text-lg font-black italic uppercase tracking-tight text-white leading-none">{i % 2 === 0 ? 'Challenge Victory' : 'Training Protocol'}</h5>
                                <p className="text-[9px] font-black text-white/20 uppercase tracking-widest leading-none italic mt-1.5">Module: {i % 2 === 0 ? 'Ranked' : 'Tutorial'} • +{850 + i * 50} Nodes</p>
                             </div>
                          </div>
                          <div className="text-right space-y-1">
                             <p className={cn(
                                "text-xl font-black italic tracking-tighter leading-none",
                                i % 2 === 0 ? "text-emerald-400" : "text-white/40"
                             )}>
                                {i % 2 === 0 ? '+65' : '+15'} XP
                             </p>
                             <span className="text-[8px] font-black text-white/10 uppercase italic tracking-[0.3em] mt-1 block">{(i + 1) * 3}H_AGO</span>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>
           </div>
        </main>
      </div>
    </SceneContainer>
  );
}
