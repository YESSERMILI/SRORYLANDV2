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
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-20 w-full min-h-screen">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-9 h-9 glass-panel rounded flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all">
             <ChevronLeft className="w-4 h-4 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[8px] font-technical text-primary italic tracking-widest">COMBAT_DOSSIER</h1>
              <span className="text-xs lg:text-base font-bold italic uppercase">Profile Index</span>
           </div>
           <button className="w-9 h-9 glass-panel rounded flex items-center justify-center hover:bg-white/10">
             <Settings className="w-4 h-4 text-white/40" />
           </button>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-10 py-8 flex flex-col lg:grid lg:grid-cols-12 gap-8 overflow-y-auto no-scrollbar flex-1 pb-32">
           
           {/* Identity Panel */}
           <div className="lg:col-span-4 flex flex-col items-center gap-8">
              <div className="relative group">
                 <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
                 <div className="w-48 h-48 lg:w-56 lg:h-56 rounded-xl border-2 border-primary/20 overflow-hidden relative z-10 p-1.5 bg-black/60 shadow-2xl">
                    <Image src={data.avatar} alt="Avatar" width={224} height={224} className="object-cover rounded-lg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    <div className="absolute -bottom-1 -right-1 bg-secondary rounded px-3 py-1 text-sm font-black text-black border-2 border-background italic z-20">
                      LVL {data.level}
                    </div>
                 </div>
              </div>

              <div className="text-center space-y-2">
                 <h2 className="text-3xl font-black italic uppercase leading-none">{data.username}</h2>
                 <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full glass-panel border-primary/10">
                    <Trophy className="w-3 h-3 text-primary fill-primary/20" />
                    <span className="text-[8px] font-technical text-primary uppercase">{data.rank} SECTOR ELITE</span>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="glass-panel p-6 rounded-lg flex flex-col items-center gap-1 transition-all hover:border-secondary/20 group">
                    <Globe className="w-5 h-5 text-secondary opacity-40 mb-2" />
                    <span className="text-xl font-black italic tracking-tighter">#42</span>
                    <span className="text-[7px] font-technical text-white/20 uppercase">Global Rank</span>
                </div>
                <div className="glass-panel p-6 rounded-lg flex flex-col items-center gap-1 transition-all hover:border-primary/20 group">
                    <Medal className="w-5 h-5 text-primary opacity-40 mb-2" />
                    <span className="text-xl font-black italic tracking-tighter">12</span>
                    <span className="text-[7px] font-technical text-white/20 uppercase">Achievements</span>
                </div>
              </div>
           </div>

           {/* Stats Matrix */}
           <div className="lg:col-span-8 flex flex-col gap-10">
              <section className="space-y-4">
                 <div className="flex items-center gap-2 px-1">
                   <BarChart3 className="w-3.5 h-3.5 text-white/20" />
                   <h3 className="text-[8px] font-technical text-white/40 uppercase tracking-widest italic">Performance Metrics</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                       { label: 'Battles', val: '142', icon: Sword, color: 'text-primary' },
                       { label: 'Avg IQ', val: '8.4K', icon: Zap, color: 'text-secondary' },
                       { label: 'Streak', val: '12', icon: Flame, color: 'text-orange-500' },
                    ].map((stat, i) => (
                      <div key={i} className="glass-panel p-8 rounded-xl flex flex-col items-center gap-3 text-center group hover:bg-white/5 transition-all">
                         <stat.icon className={cn("w-6 h-6", stat.color)} />
                         <div className="space-y-0.5">
                            <span className="text-2xl font-black italic leading-none">{stat.val}</span>
                            <p className="text-[7px] font-technical text-white/20 uppercase">{stat.label}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-4 pb-20">
                 <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <History className="w-3.5 h-3.5 text-white/20" />
                      <h3 className="text-[8px] font-technical text-white/40 uppercase tracking-widest italic">Neural Combat Log</h3>
                    </div>
                    <span className="text-[8px] font-technical text-primary flex items-center gap-1 cursor-pointer">FULL LOG <ChevronRight className="w-3 h-3" /></span>
                 </div>
                 <div className="flex flex-col gap-3">
                    {[...Array(3)].map((_, i) => (
                       <div key={i} className="glass-panel rounded-lg p-5 flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                          <div className="flex items-center gap-6">
                             <div className={cn(
                                "w-1 h-10 rounded-full",
                                i % 2 === 0 ? "bg-green-500" : "bg-destructive"
                             )} />
                             <div className="space-y-0.5">
                                <h5 className="text-sm font-bold italic uppercase">{i % 2 === 0 ? 'Extraction Secure' : 'Link Failed'}</h5>
                                <p className="text-[7px] font-technical text-white/20 uppercase">Sector {10 + i}G • Ranked Arena • IQ {850 + i * 50}</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className={cn(
                                "text-lg font-black italic tracking-tighter",
                                i % 2 === 0 ? "text-green-400" : "text-destructive"
                             )}>
                                {i % 2 === 0 ? '+65' : '-22'} IQ
                             </p>
                             <span className="text-[7px] font-technical text-white/10 uppercase italic">{(i + 1) * 3}H AGO</span>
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
