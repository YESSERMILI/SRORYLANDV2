"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Zap, ChevronLeft, Trophy, Flame, Sword, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data } = useGameData();

  return (
    <SceneContainer className="lg:pl-28 pb-32 lg:pb-8">
      <header className="p-4 lg:p-8 flex items-center justify-between sticky top-0 bg-slate-950/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-6xl mx-auto">
         <Link href="/home" className="w-10 h-10 modular-border rounded flex items-center justify-center hover:bg-white/10 transition-all border border-white/5">
           <ChevronLeft className="w-5 h-5 text-white/40" />
         </Link>
         <div className="flex flex-col items-center">
            <h1 className="text-[10px] font-black text-primary tracking-[0.4em] uppercase mb-1 leading-none italic">Player_Progress</h1>
            <span className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter leading-none text-white">Profile</span>
         </div>
         <button className="w-10 h-10 modular-border rounded flex items-center justify-center hover:bg-white/10 border border-white/5">
           <Settings className="w-5 h-5 text-white/40" />
         </button>
      </header>

      <main className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12">
         
         {/* Identity Section */}
         <div className="lg:col-span-4 flex flex-col items-center gap-8">
            <div className="relative group">
               <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full animate-pulse" />
               <div className="w-48 h-48 lg:w-64 lg:h-64 modular-border border-white/5 overflow-hidden relative z-10 p-2 bg-slate-900 shadow-2xl transition-transform group-hover:scale-[1.02] duration-700">
                  <Image src={data.avatar} alt="Avatar" width={300} height={300} className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <div className="absolute -bottom-2 -right-2 bg-primary px-4 py-1.5 text-lg font-black text-slate-950 modular-border italic z-20 shadow-2xl">
                    LVL {data.level}
                  </div>
               </div>
            </div>

            <div className="text-center space-y-2">
               <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">{data.username}</h2>
               <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded modular-border border-primary/20 bg-primary/5">
                  <Trophy className="w-3.5 h-3.5 text-primary fill-primary/20" />
                  <span className="text-[9px] font-black text-primary uppercase tracking-widest italic">{data.rank} Rank</span>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="modular-border bg-slate-900/40 p-6 flex flex-col items-center gap-1 border-white/5 shadow-xl">
                  <span className="text-2xl font-black italic tracking-tighter text-white">#42</span>
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic">Ranking</span>
              </div>
              <div className="modular-border bg-slate-900/40 p-6 flex flex-col items-center gap-1 border-white/5 shadow-xl">
                  <span className="text-2xl font-black italic tracking-tighter text-white">12</span>
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic">Achievements</span>
              </div>
            </div>
         </div>

         {/* Stats Section */}
         <div className="lg:col-span-8 flex flex-col gap-10">
            <section className="space-y-4">
               <h3 className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/30 px-2 italic">Performance_Metrics</h3>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                     { label: 'Total Challenges', val: '142', icon: Sword, color: 'text-teal-400' },
                     { label: 'Knowledge XP', val: '8.4K', icon: Zap, color: 'text-blue-400' },
                     { label: 'Current Streak', val: '12', icon: Flame, color: 'text-orange-500' },
                  ].map((stat, i) => (
                    <div key={i} className="modular-border bg-slate-900/40 p-8 flex flex-col items-center gap-3 text-center border-white/5 shadow-xl group hover:bg-slate-900/60 transition-all">
                       <stat.icon className={cn("w-8 h-8", stat.color, "transition-transform group-hover:scale-110")} />
                       <div className="space-y-1">
                          <span className="text-3xl font-black italic tracking-tighter text-white leading-none uppercase">{stat.val}</span>
                          <p className="text-[8px] font-black text-white/20 uppercase tracking-widest leading-none italic">{stat.label}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </section>

            <section className="space-y-4">
               <div className="flex items-center justify-between px-2">
                  <h3 className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/30 italic">Session_History</h3>
                  <button className="text-[9px] font-black text-primary flex items-center gap-1.5 hover:gap-3 transition-all italic tracking-[0.2em] uppercase">Full History <ChevronRight className="w-3.5 h-3.5" /></button>
               </div>
               <div className="flex flex-col gap-3">
                  {[...Array(3)].map((_, i) => (
                     <div key={i} className="modular-border bg-slate-900/40 p-5 flex items-center justify-between border-white/5 shadow-lg group hover:bg-slate-900/60 transition-all">
                        <div className="flex items-center gap-4">
                           <div className={cn(
                              "w-0.5 h-10 rounded-full",
                              i % 2 === 0 ? "bg-teal-500" : "bg-red-500"
                           )} />
                           <div className="space-y-0.5">
                              <h5 className="text-base font-black italic uppercase tracking-tight text-white">{i % 2 === 0 ? 'Challenge Won' : 'Practice Finished'}</h5>
                              <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.1em] leading-none italic">Mode: {i % 2 === 0 ? 'Ranked' : 'Training'} • +{850 + i * 50} Points</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className={cn(
                              "text-xl font-black italic tracking-tighter leading-none",
                              i % 2 === 0 ? "text-teal-400" : "text-white/40"
                           )}>
                              {i % 2 === 0 ? '+65' : '+15'} XP
                           </p>
                           <span className="text-[8px] font-black text-white/10 uppercase italic tracking-widest">{(i + 1) * 3}H AGO</span>
                        </div>
                     </div>
                  ))}
               </div>
            </section>
         </div>
      </main>
      <NavBar />
    </SceneContainer>
  );
}
