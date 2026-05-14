"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Flame, Coins, Play, Zap, Target, Trophy, Bell, Activity, 
  Sparkles, Cpu, ChevronRight, Terminal, Globe, BarChart2,
  Sword, ListChecks, Timer, Users, MessageSquare, Box, Wallet
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { LiveTicker } from "@/components/game/LiveTicker";

export default function HomePage() {
  const { data } = useGameData();

  const DAILY_MISSIONS = [
    { id: 1, title: "Neural Surge", desc: "Correct 5 questions in raid mode", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Combat Test", desc: "Join 2 ranked arenas", progress: 1, total: 2, reward: 100 },
    { id: 3, title: "Data Collector", desc: "Open 1 Quantum Crate", progress: 0, total: 1, reward: 50 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-20 w-full min-h-screen pb-24 lg:pb-0">
        <LiveTicker />
        
        <header className="p-4 lg:p-8 flex items-center justify-between w-full max-w-[1800px] mx-auto animate-in fade-in duration-1000">
          <div className="flex items-center gap-5">
            <Link href="/profile" className="relative group">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl border border-primary/20 bg-black/60 overflow-hidden p-0.5 group-hover:border-primary/50 transition-all shadow-2xl">
                <Image src={data.avatar} alt="User" width={56} height={56} className="object-cover rounded-lg opacity-90 group-hover:opacity-100" />
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-primary text-black text-[10px] font-black rounded-lg border-2 border-background flex items-center justify-center shadow-xl">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-0.5">
                 <span className="text-[8px] font-black text-primary tracking-[0.3em] uppercase italic">{data.rank} TIER</span>
                 <div className="w-1 h-1 rounded-full bg-primary/30" />
                 <span className="text-[8px] font-black text-white/30 tracking-[0.3em]">NODE_0{data.level}</span>
              </div>
              <h2 className="text-sm lg:text-xl font-black italic uppercase tracking-tighter font-headline text-white/90">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-4">
             <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border border-white/5 hud-glass hover:bg-white/[0.05] transition-all cursor-help">
                <Flame className="w-3.5 h-3.5 text-orange-500" />
                <span className="text-[10px] font-black italic">{data.streak}D STREAK</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/5 hud-glass">
                <Coins className="w-3.5 h-3.5 text-yellow-400" />
                <span className="text-[10px] font-black italic">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-primary/20 bg-primary/5">
                <Zap className="w-3.5 h-3.5 text-primary fill-primary/20" />
                <span className="text-[10px] font-black italic">{data.energy}/10</span>
             </div>
             <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/5 hud-glass hover:bg-white/[0.08] transition-all">
                <Bell className="w-4 h-4 text-white/40" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1800px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 py-4">
          
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Tactical Deployment Hub */}
            <div className="hud-panel flex-1 min-h-[450px] lg:min-h-[550px] flex flex-col items-center justify-center relative p-12 group cyber-grid-bg rounded-[2.5rem]">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-50" />
              <div className="absolute top-8 left-10 flex items-center gap-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                 <span className="text-[9px] font-black text-primary tracking-[0.5em] uppercase italic">SYSTEM_ACTIVE_LINK_0x112</span>
              </div>
              
              <div className="flex flex-col md:flex-row gap-16 lg:gap-24 items-center relative z-10">
                <Link href="/play" className="group/deploy flex flex-col items-center">
                  <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-[3.5rem] flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-primary/20 blur-[80px] group-hover/deploy:bg-primary/40 transition-all duration-1000 rounded-full animate-pulse" />
                    <div className="w-full h-full rounded-[3.5rem] border-2 border-primary/30 bg-black/60 flex items-center justify-center group-hover/deploy:scale-105 transition-all duration-700 shadow-[0_0_60px_rgba(195,100,50,0.2)] overflow-hidden">
                        <div className="absolute inset-0 cyber-grid-bg opacity-20" />
                        <Play className="w-12 h-12 lg:w-20 lg:h-20 text-primary fill-primary ml-2 drop-shadow-[0_0_20px_rgba(195,100,50,1)]" />
                    </div>
                  </div>
                  <div className="mt-8 text-center">
                    <span className="text-[10px] font-black text-primary tracking-[0.6em] uppercase italic opacity-60">Neural Combat</span>
                    <h3 className="text-3xl lg:text-5xl font-black font-headline italic uppercase tracking-tighter text-white mt-2 drop-shadow-2xl">ARENA_DEPLOY</h3>
                  </div>
                </Link>

                <div className="w-px h-48 bg-gradient-to-b from-transparent via-white/5 to-transparent hidden md:block" />

                <Link href="/duels" className="group/duel flex flex-col items-center">
                  <div className="w-24 h-24 lg:w-36 lg:h-36 rounded-[3rem] flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-secondary/10 blur-[60px] group-hover/duel:bg-secondary/30 transition-all duration-1000 rounded-full animate-pulse" />
                    <div className="w-full h-full rounded-[3rem] border border-secondary/20 bg-black/40 flex items-center justify-center group-hover/duel:scale-105 transition-all duration-700">
                        <Sword className="w-8 h-8 lg:w-14 lg:h-14 text-secondary fill-secondary/10 group-hover:rotate-12 transition-transform" />
                    </div>
                  </div>
                  <div className="mt-8 text-center">
                    <span className="text-[10px] font-black text-secondary tracking-[0.6em] uppercase italic opacity-60">1V1 Conflict</span>
                    <h3 className="text-2xl lg:text-4xl font-black font-headline italic uppercase tracking-tighter text-white/80 mt-2">DUEL_GRID</h3>
                  </div>
                </Link>
              </div>

              {/* Progress HUD Overlay */}
              <div className="absolute bottom-12 left-12 right-12 max-w-xl mx-auto w-full">
                 <div className="flex justify-between items-end mb-3">
                    <div className="flex flex-col">
                       <span className="text-[9px] font-black text-primary tracking-[0.3em] uppercase italic">SYNC_LEVEL</span>
                       <span className="text-lg font-black italic text-white leading-none">{((data.xp % 1000) / 10).toFixed(0)}%</span>
                    </div>
                    <div className="flex flex-col items-end">
                       <span className="text-[9px] font-black text-white/20 tracking-[0.3em] uppercase">NEXT_CORE_NODE</span>
                       <span className="text-[10px] font-black text-white/50 italic uppercase">LVL {data.level + 1} // {1000 - (data.xp % 1000)} XP REQ</span>
                    </div>
                 </div>
                 <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[1px] border border-white/5">
                    <div className="h-full bg-primary rounded-full shadow-[0_0_20px_rgba(195,100,50,0.8)] transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                 </div>
              </div>
            </div>

            {/* Precision Stats Matrix */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {[
                 { icon: Globe, label: 'RANK', val: '#42', color: 'text-primary' },
                 { icon: Target, label: 'PRECISION', val: '88%', color: 'text-white' },
                 { icon: Trophy, label: 'DIVISION', val: 'GOLD', color: 'text-secondary' },
                 { icon: Box, label: 'CRATES', val: data.inventory?.boxes || 0, color: 'text-yellow-400' }
               ].map((stat, i) => (
                 <div key={i} className="hud-panel p-6 flex flex-col gap-3 border-white/5 hover:bg-white/[0.04] transition-all group cursor-pointer rounded-2xl">
                    <div className="flex items-center justify-between">
                       <stat.icon className={cn("w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity", stat.color)} />
                       <span className="text-[8px] font-black tracking-[0.3em] text-white/30 italic uppercase">{stat.label}</span>
                    </div>
                    <span className="text-2xl font-black font-headline italic tracking-tighter text-white/90">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Side Intelligence Column */}
          <div className="lg:col-span-4 flex flex-col gap-8">
             {/* Social Intelligence */}
             <section className="space-y-4">
                <div className="flex items-center justify-between px-2">
                   <div className="flex items-center gap-3">
                      <MessageSquare className="w-3.5 h-3.5 text-primary opacity-60" />
                      <h3 className="text-[9px] font-black text-white/40 tracking-[0.4em] uppercase italic">Neural Feed</h3>
                   </div>
                   <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-green-500/10 border border-green-500/20">
                      <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-[8px] font-black text-green-500 uppercase italic">Live</span>
                   </div>
                </div>
                <div className="hud-panel p-5 border-white/5 rounded-[2rem] min-h-[220px]">
                   <NeuralFeed />
                </div>
             </section>

             {/* Tactical Tasks */}
             <section className="space-y-4">
                <div className="flex items-center justify-between px-2">
                   <div className="flex items-center gap-3">
                      <ListChecks className="w-3.5 h-3.5 text-secondary opacity-60" />
                      <h3 className="text-[9px] font-black text-white/40 tracking-[0.4em] uppercase italic">Tactical Tasks</h3>
                   </div>
                </div>
                <div className="hud-panel p-6 space-y-6 border-white/5 rounded-[2rem]">
                   {DAILY_MISSIONS.map((mission) => (
                      <div key={mission.id} className="space-y-3 group cursor-pointer">
                         <div className="flex justify-between items-start">
                            <div className="space-y-1">
                               <p className="text-xs font-black italic uppercase group-hover:text-primary transition-colors text-white/90">{mission.title}</p>
                               <p className="text-[9px] text-white/30 font-bold uppercase tracking-tight italic">{mission.desc}</p>
                            </div>
                            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-yellow-400/20 bg-yellow-400/5">
                               <Coins className="w-3 h-3 text-yellow-400" />
                               <span className="text-[10px] font-black text-yellow-400 italic">+{mission.reward}</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-4">
                            <SegmentedProgress value={(mission.progress / mission.total) * 100} segments={12} className="h-1.5" />
                            <span className="text-[9px] font-black text-white/30 italic">{mission.progress}/{mission.total}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </section>

             {/* Wallet & Carrier HUD */}
             <section className="hud-panel p-6 border-white/5 rounded-[2rem] bg-gradient-to-br from-primary/5 via-transparent to-transparent">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Wallet className="w-5 h-5 text-primary" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[8px] font-black text-primary tracking-[0.3em] uppercase italic">CARRIER_LINK</span>
                      <span className="text-xs font-black italic text-white/90">OPERATOR_X_PREMIUM</span>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <span className="text-[8px] font-black text-white/20 uppercase">REMAINING_DATA</span>
                      <span className="text-sm font-black text-white italic">14.5 GB</span>
                   </div>
                   <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                      <span className="text-[8px] font-black text-white/20 uppercase">CARRIER_CREDITS</span>
                      <span className="text-sm font-black text-white italic">2.4K DZD</span>
                   </div>
                </div>
             </section>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
