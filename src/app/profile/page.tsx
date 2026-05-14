
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Shield, Zap, TrendingUp, History, Medal, ChevronLeft, User, BarChart3, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-24 w-full min-h-screen">
        {/* Profile Header HUD */}
        <header className="p-6 lg:p-8 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center active:scale-90 transition-all">
             <ChevronLeft className="w-6 h-6" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="font-headline font-black uppercase tracking-[0.3em] text-[10px] lg:text-xs text-primary">Player Portfolio</h1>
              <span className="text-sm lg:text-xl font-black italic uppercase tracking-tight">Dossier Access #42</span>
           </div>
           <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center active:scale-90 transition-all group">
             <Settings className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
           </button>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-10 flex flex-col lg:grid lg:grid-cols-12 gap-12 flex-1 overflow-y-auto no-scrollbar">
           {/* Left Sidebar: Identity */}
           <div className="lg:col-span-4 flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-700">
              <div className="relative group">
                 <div className="absolute inset-0 bg-primary/30 blur-[120px] animate-pulse rounded-full" />
                 <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-[3.5rem] border-4 border-primary/50 overflow-hidden relative z-10 shadow-[0_0_80px_rgba(139,92,246,0.3)] p-1.5 bg-black/40">
                    <Image src={data.avatar} alt="Avatar" width={256} height={256} className="object-cover rounded-[3rem]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                 </div>
                 <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-secondary rounded-[1.5rem] px-8 py-3 text-xl lg:text-3xl font-black text-black border-4 border-background shadow-[0_0_40px_rgba(6,182,212,0.4)] z-20">
                    LVL {data.level}
                 </div>
              </div>
              <div className="text-center space-y-3 mt-4">
                 <h2 className="text-4xl lg:text-6xl font-black font-headline uppercase tracking-tighter italic leading-none">{data.username}</h2>
                 <div className="flex items-center justify-center gap-3">
                    <Star className="w-5 h-5 text-primary fill-primary" />
                    <p className="text-sm lg:text-xl font-black text-primary uppercase tracking-[0.4em] italic">{data.rank} League Elite</p>
                 </div>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="glass p-6 rounded-[2.5rem] border-white/5 flex flex-col items-center gap-3 shadow-xl">
                    <Shield className="w-8 h-8 text-primary" />
                    <div className="flex flex-col items-center">
                        <span className="text-xl font-black italic">68%</span>
                        <span className="text-[10px] font-black uppercase text-white/30 tracking-[0.2em]">Win Ratio</span>
                    </div>
                </div>
                <div className="glass p-6 rounded-[2.5rem] border-white/5 flex flex-col items-center gap-3 shadow-xl">
                    <Medal className="w-8 h-8 text-yellow-400" />
                    <div className="flex flex-col items-center">
                        <span className="text-xl font-black italic">18</span>
                        <span className="text-[10px] font-black uppercase text-white/30 tracking-[0.2em]">Medals Gained</span>
                    </div>
                </div>
              </div>
           </div>

           {/* Right Column: Experience & History */}
           <div className="lg:col-span-8 space-y-12">
              {/* Performance Analytics HUD */}
              <section className="space-y-6">
                 <div className="flex items-center gap-4 px-4">
                   <BarChart3 className="w-5 h-5 text-white/40" />
                   <h3 className="text-[10px] lg:text-xs font-black font-headline uppercase tracking-[0.4em] text-white/40">Performance Metrics</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-card p-8 rounded-[3rem] border-primary/20 flex flex-col items-center gap-4 text-center group hover:scale-105 transition-all">
                       <Zap className="w-10 h-10 text-primary drop-shadow-[0_0_15px_rgba(167,139,250,0.6)]" />
                       <div className="space-y-1">
                          <span className="text-2xl lg:text-4xl font-black italic leading-none">142</span>
                          <p className="text-[10px] font-black uppercase text-white/30 tracking-[0.2em]">Battles Deployments</p>
                       </div>
                    </div>
                    <div className="glass-card p-8 rounded-[3rem] border-secondary/20 flex flex-col items-center gap-4 text-center group hover:scale-105 transition-all">
                       <TrendingUp className="w-10 h-10 text-secondary drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]" />
                       <div className="space-y-1">
                          <span className="text-2xl lg:text-4xl font-black italic leading-none">8.4K</span>
                          <p className="text-[10px] font-black uppercase text-white/30 tracking-[0.2em]">Average IQ Score</p>
                       </div>
                    </div>
                    <div className="glass-card p-8 rounded-[3rem] border-yellow-400/20 flex flex-col items-center gap-4 text-center group hover:scale-105 transition-all">
                       <Trophy className="w-10 h-10 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]" />
                       <div className="space-y-1">
                          <span className="text-2xl lg:text-4xl font-black italic leading-none">#12</span>
                          <p className="text-[10px] font-black uppercase text-white/30 tracking-[0.2em]">Highest Ranking</p>
                       </div>
                    </div>
                 </div>
              </section>

              {/* Combat Log HUD */}
              <section className="space-y-6 pb-20">
                 <div className="flex items-center justify-between px-4">
                    <div className="flex items-center gap-4">
                      <History className="w-5 h-5 text-white/40" />
                      <h3 className="text-[10px] lg:text-xs font-black font-headline uppercase tracking-[0.4em] text-white/40">Combat History Log</h3>
                    </div>
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.25em] cursor-pointer hover:neon-text-primary transition-all">Export Mission Data</span>
                 </div>
                 <div className="grid grid-cols-1 gap-4">
                    {[...Array(5)].map((_, i) => (
                       <div key={i} className="glass rounded-[2.5rem] p-6 lg:p-8 flex items-center justify-between border-white/5 shadow-2xl group hover:bg-white/[0.05] transition-all duration-300">
                          <div className="flex items-center gap-8">
                             <div className={cn(
                                "w-2 h-12 lg:h-16 rounded-full shadow-[0_0_15px_rgba(0,0,0,0.5)]",
                                i % 2 === 0 ? "bg-green-500 shadow-green-500/40" : "bg-destructive shadow-destructive/40"
                             )} />
                             <div className="space-y-2">
                                <h5 className="text-lg lg:text-2xl font-black italic uppercase tracking-tight">{i % 2 === 0 ? 'Victory Secured' : 'Tactical Defeat'}</h5>
                                <p className="text-[10px] lg:text-xs text-white/30 uppercase tracking-[0.3em] font-black">Ranked Arena Duel • Sector {7 + i}G • IQ Rating {850 + i * 20}</p>
                             </div>
                          </div>
                          <div className="text-right flex flex-col items-end gap-1">
                             <p className={cn(
                                "text-xl lg:text-3xl font-black italic tracking-tighter",
                                i % 2 === 0 ? "text-green-400" : "text-destructive"
                             )}>
                                {i % 2 === 0 ? '+65' : '-22'} IQ
                             </p>
                             <span className="text-[10px] font-black uppercase tracking-widest text-white/20">{(i + 1) * 2}H AGO</span>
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
