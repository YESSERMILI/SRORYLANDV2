"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Flame, Coins, Play, Zap, Trophy, Bell, 
  Sparkles, Cpu, ChevronRight, ListChecks, MessageSquare, Box, Wallet, Globe, Target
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
    { id: 1, title: "Neural Surge", desc: "Correct 5 questions in raid", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Combat Test", desc: "Join 2 ranked arenas", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-20 w-full min-h-screen pb-24 lg:pb-0">
        <LiveTicker />
        
        <header className="p-4 lg:p-8 flex items-center justify-between w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded bg-black/40 border border-white/5 overflow-hidden p-0.5 shadow-xl">
                <Image src={data.avatar} alt="User" width={48} height={48} className="object-cover rounded opacity-90" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary text-black text-[9px] font-black rounded border border-background flex items-center justify-center">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <span className="text-[8px] font-technical text-primary tracking-widest">{data.rank} SECTOR</span>
              <h2 className="text-sm lg:text-base font-bold italic uppercase leading-none">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded glass-panel">
                <Flame className="w-3 h-3 text-orange-500" />
                <span className="text-[9px] font-bold italic">{data.streak}D</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded glass-panel">
                <Coins className="w-3 h-3 text-yellow-400" />
                <span className="text-[9px] font-bold italic">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-primary/10 border border-primary/20">
                <Zap className="w-3 h-3 text-primary fill-primary/20" />
                <span className="text-[9px] font-bold italic">{data.energy}/10</span>
             </div>
             <button className="w-8 h-8 flex items-center justify-center rounded glass-panel hover:bg-white/5">
                <Bell className="w-3.5 h-3.5 text-white/40" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 py-4">
          
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Deployment Hub */}
            <div className="glass-panel flex-1 min-h-[350px] flex flex-col items-center justify-center relative p-8 rounded-xl overflow-hidden">
              <div className="absolute top-6 left-6 flex items-center gap-2">
                 <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                 <span className="text-[8px] font-technical text-primary tracking-widest">DEPLOYMENT_READY</span>
              </div>
              
              <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center relative z-10">
                <Link href="/play" className="group flex flex-col items-center">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 rounded bg-black/60 border border-primary/20 flex items-center justify-center relative shadow-[0_0_30px_rgba(167,139,250,0.1)] group-hover:scale-105 transition-all">
                    <Play className="w-10 h-10 lg:w-14 lg:h-14 text-primary fill-primary ml-1" />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-[8px] font-technical text-primary opacity-60">Neural Combat</span>
                    <h3 className="text-xl lg:text-2xl font-black italic uppercase tracking-tighter">ARENA_DEPLOY</h3>
                  </div>
                </Link>

                <div className="w-px h-24 bg-white/5 hidden md:block" />

                <Link href="/duels" className="group flex flex-col items-center">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded bg-black/40 border border-white/5 flex items-center justify-center relative group-hover:scale-105 transition-all">
                    <Trophy className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-[8px] font-technical text-secondary opacity-60">1v1 Grid</span>
                    <h3 className="text-lg lg:text-xl font-black italic uppercase tracking-tighter text-white/80">DUEL_LINK</h3>
                  </div>
                </Link>
              </div>

              {/* Progress HUD */}
              <div className="absolute bottom-8 left-8 right-8 max-w-md mx-auto w-full">
                 <div className="flex justify-between items-end mb-2">
                    <span className="text-[8px] font-technical text-primary tracking-widest">SYNC_LEVEL</span>
                    <span className="text-[9px] font-black italic text-white/40">LVL {data.level + 1} REQ: {1000 - (data.xp % 1000)} XP</span>
                 </div>
                 <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary shadow-[0_0_10px_rgba(167,139,250,0.5)] transition-all" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                 </div>
              </div>
            </div>

            {/* Stats Matrix */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { icon: Globe, label: 'RANK', val: '#42', color: 'text-primary' },
                 { icon: Target, label: 'ACCURACY', val: '88%', color: 'text-white' },
                 { icon: Trophy, label: 'DIVISION', val: 'GOLD', color: 'text-secondary' },
                 { icon: Box, label: 'CRATES', val: data.inventory?.boxes || 0, color: 'text-yellow-400' }
               ].map((stat, i) => (
                 <div key={i} className="glass-panel p-4 flex flex-col gap-2 rounded-lg hover:bg-white/5 transition-all">
                    <div className="flex items-center justify-between">
                       <stat.icon className={cn("w-3.5 h-3.5 opacity-40", stat.color)} />
                       <span className="text-[7px] font-technical text-white/20">{stat.label}</span>
                    </div>
                    <span className="text-lg font-black italic tracking-tighter">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Intelligence Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
             {/* Feed */}
             <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <MessageSquare className="w-3 h-3 text-primary opacity-40" />
                      <h3 className="text-[8px] font-technical text-white/40 tracking-widest italic">NEURAL_FEED</h3>
                   </div>
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div className="glass-panel p-4 rounded-xl min-h-[160px]">
                   <NeuralFeed />
                </div>
             </section>

             {/* Tasks */}
             <section className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                   <ListChecks className="w-3 h-3 text-secondary opacity-40" />
                   <h3 className="text-[8px] font-technical text-white/40 tracking-widest italic">MISSION_CONTROL</h3>
                </div>
                <div className="glass-panel p-5 space-y-5 rounded-xl">
                   {DAILY_MISSIONS.map((mission) => (
                      <div key={mission.id} className="space-y-2">
                         <div className="flex justify-between items-start">
                            <div className="space-y-0.5">
                               <p className="text-[10px] font-bold italic uppercase">{mission.title}</p>
                               <p className="text-[8px] text-white/30 uppercase italic">{mission.desc}</p>
                            </div>
                            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-yellow-400/5 border border-yellow-400/10">
                               <Coins className="w-2.5 h-2.5 text-yellow-400" />
                               <span className="text-[9px] font-bold text-yellow-400">+{mission.reward}</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <SegmentedProgress value={(mission.progress / mission.total) * 100} segments={10} className="h-1" />
                            <span className="text-[8px] font-bold text-white/20">{mission.progress}/{mission.total}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </section>

             {/* Carrier Wallet */}
             <section className="glass-panel p-5 rounded-xl border-primary/10">
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                      <Wallet className="w-4 h-4 text-primary" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[7px] font-technical text-primary">CARRIER_LINK</span>
                      <span className="text-[10px] font-bold italic">OPERATOR_X_PREMIUM</span>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                   <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                      <span className="text-[7px] font-technical text-white/20">REMAINING_DATA</span>
                      <p className="text-[10px] font-bold italic">14.5 GB</p>
                   </div>
                   <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                      <span className="text-[7px] font-technical text-white/20">CREDITS</span>
                      <p className="text-[10px] font-bold italic">2.4K DZD</p>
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
