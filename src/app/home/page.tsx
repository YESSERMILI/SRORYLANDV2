
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Flame, Coins, Play, Zap, Target, Trophy, Bell, Activity, 
  Sparkles, Cpu, ChevronRight, Terminal, Globe, BarChart2,
  Sword, Shield, ListChecks, Timer, Rocket
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";

export default function HomePage() {
  const { data } = useGameData();

  const DAILY_MISSIONS = [
    { id: 1, title: "Perfect Synergy", desc: "Get 5 correct answers in a row", progress: 3, total: 5, reward: 50 },
    { id: 2, title: "Energy Burn", desc: "Compete in 3 Ranked matches", progress: 1, total: 3, reward: 100 },
    { id: 3, title: "Neural Link", desc: "Invite a rival to a 1v1 Duel", progress: 0, total: 1, reward: 20 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-20 w-full min-h-screen pb-24 lg:pb-0">
        
        {/* Command HUD Header */}
        <header className="p-4 lg:p-6 flex items-center justify-between w-full max-w-[1600px] mx-auto animate-in fade-in duration-700">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg border border-primary/20 bg-black/40 overflow-hidden p-0.5 group-hover:border-primary/50 transition-all">
                <Image src={data.avatar} alt="User" width={48} height={48} className="object-cover rounded-md opacity-80 group-hover:opacity-100" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary text-black text-[9px] font-black rounded border-2 border-background flex items-center justify-center">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                 <span className="text-[7px] font-black text-primary tracking-[0.2em] uppercase italic">{data.rank} TIER</span>
                 <div className="w-1 h-1 rounded-full bg-primary/20" />
                 <span className="text-[7px] font-black text-white/30 tracking-[0.2em]">NODE_0{data.level}</span>
              </div>
              <h2 className="text-sm lg:text-lg font-black italic uppercase tracking-tight font-headline">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-3">
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/5 bg-white/[0.02] hover:bg-white/5 transition-colors cursor-help group">
                <Flame className="w-3.5 h-3.5 text-orange-500 group-hover:animate-bounce" />
                <span className="text-[10px] font-bold italic">{data.streak}D</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/5 bg-white/[0.02]">
                <Coins className="w-3.5 h-3.5 text-yellow-400" />
                <span className="text-[10px] font-bold italic">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-primary/20 bg-primary/5">
                <Zap className="w-3.5 h-3.5 text-primary" />
                <span className="text-[10px] font-bold italic">{data.energy}/10</span>
             </div>
             <button className="w-9 h-9 flex items-center justify-center rounded-md border border-white/5 hover:bg-white/5 transition-all">
                <Bell className="w-4 h-4 text-white/40" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 py-6">
          
          {/* Tactical Center - Command Grid */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Mission Deployment HUD */}
            <div className="hud-panel flex-1 min-h-[400px] flex flex-col items-center justify-center relative p-8 group cyber-grid-bg">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-40" />
              
              <div className="absolute top-4 left-4 flex flex-col gap-1 opacity-40">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3 h-3" />
                  <span className="text-[7px] font-black tracking-[0.3em] uppercase">SYSTEM.STATUS: ACTIVE</span>
                </div>
                <span className="text-[6px] font-mono">0x429_CORE_SYNCHRONIZED</span>
              </div>

              <div className="flex gap-12 items-center relative z-10">
                <Link href="/play" className="group/deploy flex flex-col items-center">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-primary/20 blur-[60px] group-hover/deploy:bg-primary/30 transition-all duration-700 rounded-full animate-pulse" />
                    <div className="w-full h-full rounded-full border border-primary/30 bg-black/60 flex items-center justify-center group-hover/deploy:scale-105 transition-all duration-500 shadow-[0_0_40px_rgba(195,100,50,0.2)]">
                        <Play className="w-10 h-10 lg:w-12 lg:h-12 text-primary fill-primary ml-1.5 drop-shadow-[0_0_15px_rgba(195,100,50,1)]" />
                    </div>
                  </div>
                  <div className="mt-6 text-center">
                    <span className="text-[9px] font-black text-primary tracking-[0.5em] uppercase italic opacity-60">Ranked Solo</span>
                    <h3 className="text-2xl lg:text-4xl font-black font-headline italic uppercase tracking-tighter text-white mt-1">IQ ARENA</h3>
                  </div>
                </Link>

                <div className="w-px h-32 bg-white/5 hidden md:block" />

                <Link href="/duels" className="group/duel flex flex-col items-center">
                  <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-full flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-secondary/10 blur-[40px] group-hover/duel:bg-secondary/20 transition-all duration-700 rounded-full animate-pulse" />
                    <div className="w-full h-full rounded-full border border-secondary/20 bg-black/40 flex items-center justify-center group-hover/duel:scale-105 transition-all duration-500">
                        <Sword className="w-8 h-8 lg:w-10 lg:h-10 text-secondary fill-secondary/10 group-hover:rotate-12 transition-transform" />
                    </div>
                  </div>
                  <div className="mt-6 text-center">
                    <span className="text-[9px] font-black text-secondary tracking-[0.5em] uppercase italic opacity-60">1V1 Battle</span>
                    <h3 className="text-2xl lg:text-4xl font-black font-headline italic uppercase tracking-tighter text-white mt-1">DUEL GRID</h3>
                  </div>
                </Link>
              </div>

              <div className="absolute bottom-8 left-8 right-8 max-w-lg mx-auto w-full">
                 <div className="flex justify-between items-end mb-2">
                    <span className="text-[7px] font-black text-primary tracking-[0.2em] uppercase">NEURAL_SYNC: {data.xp % 1000 / 10}%</span>
                    <span className="text-[7px] font-black text-white/20 tracking-[0.2em] uppercase">LVL {data.level} :: {1000 - (data.xp % 1000)} XP TO NEXT</span>
                 </div>
                 <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden p-[1px]">
                    <div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(195,100,50,0.8)] transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                 </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { icon: Globe, label: 'GLOBAL RANK', val: '#42', color: 'text-primary' },
                 { icon: Target, label: 'ACCURACY', val: '88%', color: 'text-white' },
                 { icon: Trophy, label: 'LEAGUE', val: 'GOLD', color: 'text-secondary' },
                 { icon: Activity, label: 'WIN RATE', val: '72%', color: 'text-primary' }
               ].map((stat, i) => (
                 <div key={i} className="hud-panel p-4 flex flex-col gap-2 border-white/5 hover:bg-white/[0.03] transition-all group">
                    <div className="flex items-center justify-between">
                       <stat.icon className={cn("w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity", stat.color)} />
                       <span className="text-[7px] font-black tracking-[0.2em] text-white/20">{stat.label}</span>
                    </div>
                    <span className="text-xl font-black font-headline italic tracking-tighter">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Intelligence Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
             
             {/* Daily Missions */}
             <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <ListChecks className="w-3 h-3 text-primary opacity-50" />
                      <h3 className="text-[8px] font-black text-white/30 tracking-[0.3em] uppercase">Daily Objectives</h3>
                   </div>
                   <Timer className="w-3 h-3 text-white/20" />
                </div>
                <div className="hud-panel p-4 space-y-4 border-white/5">
                   {DAILY_MISSIONS.map((mission) => (
                      <div key={mission.id} className="space-y-2 group cursor-pointer">
                         <div className="flex justify-between items-start">
                            <div className="space-y-0.5">
                               <p className="text-[10px] font-black italic uppercase group-hover:text-primary transition-colors">{mission.title}</p>
                               <p className="text-[8px] text-white/30 font-bold uppercase tracking-tight italic">{mission.desc}</p>
                            </div>
                            <span className="text-[9px] font-black text-yellow-400">+{mission.reward}C</span>
                         </div>
                         <div className="flex items-center gap-3">
                            <SegmentedProgress value={(mission.progress / mission.total) * 100} segments={10} className="h-1.5" />
                            <span className="text-[8px] font-black text-white/20">{mission.progress}/{mission.total}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </section>

             <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-primary opacity-50" />
                      <h3 className="text-[8px] font-black text-white/30 tracking-[0.3em] uppercase">Sector News</h3>
                   </div>
                </div>
                <div className="hud-panel aspect-[16/9] relative border-white/5 group cursor-pointer overflow-hidden">
                   <Image src="https://picsum.photos/seed/cyber5/600/400" alt="News" fill className="object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-5 flex flex-col justify-end">
                      <span className="text-[7px] font-black text-primary uppercase tracking-[0.2em] mb-1">LIVE EVENT</span>
                      <h4 className="text-lg font-black italic uppercase leading-tight tracking-tight">Quantum Cup Stage II</h4>
                      <p className="text-[8px] text-white/40 mt-1 uppercase font-bold tracking-widest">Entry: 2 Tickets • 50k Pool</p>
                   </div>
                </div>
             </section>

             <section className="space-y-3 flex-1">
                <div className="flex items-center gap-2 px-1">
                   <BarChart2 className="w-3 h-3 text-secondary opacity-50" />
                   <h3 className="text-[8px] font-black text-white/30 tracking-[0.3em] uppercase">Sector Ranking</h3>
                </div>
                <div className="hud-panel p-3 space-y-2 border-white/5 flex-1">
                   {[...Array(4)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded border border-transparent hover:border-white/5 hover:bg-white/[0.02] transition-all group">
                         <div className="flex items-center gap-3">
                            <span className="text-[8px] font-black text-white/20 w-3 italic">0{i+1}</span>
                            <div className="w-7 h-7 rounded border border-white/10 overflow-hidden opacity-60">
                               <Image src={`https://picsum.photos/seed/${i+100}/48/48`} alt="Ranker" width={28} height={28} className="object-cover" />
                            </div>
                            <span className="text-[10px] font-black italic uppercase group-hover:text-primary transition-colors">User_0{i+1}</span>
                         </div>
                         <span className="text-[9px] font-black text-white/40 italic">{(12000 - i * 800).toLocaleString()} XP</span>
                      </div>
                   ))}
                </div>
             </section>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
