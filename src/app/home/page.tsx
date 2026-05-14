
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
            <Link href="/profile" className="relative group">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-black/40 border border-white/5 overflow-hidden p-0.5 shadow-xl group-hover:border-primary/40 transition-all">
                <Image src={data.avatar} alt="User" width={48} height={48} className="object-cover rounded-md opacity-90" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary text-black text-[9px] font-black rounded border border-background flex items-center justify-center italic">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <span className="text-[8px] font-technical text-primary tracking-widest">{data.rank} SECTOR_ELITE</span>
              <h2 className="text-sm lg:text-base font-bold italic uppercase leading-none">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
             <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded glass-panel border-white/5">
                <Flame className="w-3 h-3 text-orange-500" />
                <span className="text-[9px] font-bold italic">{data.streak}D</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded glass-panel border-white/5">
                <Coins className="w-3 h-3 text-yellow-400" />
                <span className="text-[9px] font-bold italic">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-primary/10 border border-primary/20">
                <Zap className="w-3 h-3 text-primary fill-primary/20" />
                <span className="text-[9px] font-bold italic">{data.energy}/10</span>
             </div>
             <button className="w-8 h-8 flex items-center justify-center rounded glass-panel border-white/5 hover:bg-white/5">
                <Bell className="w-3.5 h-3.5 text-white/40" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 py-4">
          
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Deployment Hub */}
            <div className="glass-panel flex-1 min-h-[350px] lg:min-h-[450px] flex flex-col items-center justify-center relative p-8 rounded-2xl overflow-hidden border-white/5">
              <div className="absolute top-6 left-6 flex items-center gap-2">
                 <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                 <span className="text-[8px] font-technical text-primary tracking-widest">DEPLOYMENT_READY</span>
              </div>
              
              <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-center relative z-10">
                <Link href="/play" className="group flex flex-col items-center">
                  <div className="w-24 h-24 lg:w-36 lg:h-36 rounded-2xl bg-black/60 border border-primary/20 flex items-center justify-center relative shadow-[0_0_30px_rgba(167,139,250,0.1)] group-hover:scale-105 transition-all duration-500">
                    <Play className="w-10 h-10 lg:w-16 lg:h-16 text-primary fill-primary ml-1" />
                    <div className="absolute inset-0 bg-primary/5 animate-pulse rounded-2xl" />
                  </div>
                  <div className="mt-6 text-center">
                    <span className="text-[8px] font-technical text-primary opacity-60">NEURAL_COMBAT</span>
                    <h3 className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter">ARENA_DEPLOY</h3>
                  </div>
                </Link>

                <div className="w-px h-24 bg-white/5 hidden md:block" />

                <Link href="/duels" className="group flex flex-col items-center">
                  <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center relative group-hover:scale-105 transition-all duration-500">
                    <Trophy className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="mt-6 text-center">
                    <span className="text-[8px] font-technical text-secondary opacity-60">1V1_TACTICAL</span>
                    <h3 className="text-lg lg:text-2xl font-black italic uppercase tracking-tighter text-white/80">DUEL_LINK</h3>
                  </div>
                </Link>
              </div>

              {/* Progress HUD */}
              <div className="absolute bottom-8 left-8 right-8 max-w-md mx-auto w-full">
                 <div className="flex justify-between items-end mb-2">
                    <span className="text-[8px] font-technical text-primary tracking-widest uppercase">Sync_Level_Progress</span>
                    <span className="text-[9px] font-black italic text-white/40">LVL {data.level + 1} REQ: {1000 - (data.xp % 1000)} XP</span>
                 </div>
                 <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary shadow-[0_0_15px_rgba(167,139,250,0.5)] transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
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
                 <div key={i} className="glass-panel p-5 flex flex-col gap-2 rounded-xl border-white/5 hover:bg-white/5 transition-all group cursor-pointer">
                    <div className="flex items-center justify-between">
                       <stat.icon className={cn("w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity", stat.color)} />
                       <span className="text-[7px] font-technical text-white/20">{stat.label}</span>
                    </div>
                    <span className="text-lg lg:text-xl font-black italic tracking-tighter">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Intelligence Column */}
          <div className="lg:col-span-4 flex flex-col gap-8">
             {/* Neural Feed */}
             <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <MessageSquare className="w-3 h-3 text-primary opacity-40" />
                      <h3 className="text-[8px] font-technical text-white/40 tracking-widest italic uppercase">Neural_Feed</h3>
                   </div>
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div className="glass-panel p-4 rounded-2xl border-white/5 min-h-[160px]">
                   <NeuralFeed />
                </div>
             </section>

             {/* Tasks / Missions */}
             <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <ListChecks className="w-3 h-3 text-secondary opacity-40" />
                      <h3 className="text-[8px] font-technical text-white/40 tracking-widest italic uppercase">Mission_Control</h3>
                   </div>
                </div>
                <div className="glass-panel p-5 space-y-6 rounded-2xl border-white/5">
                   {DAILY_MISSIONS.map((mission) => (
                      <div key={mission.id} className="space-y-2.5">
                         <div className="flex justify-between items-start">
                            <div className="space-y-0.5">
                               <p className="text-[10px] font-bold italic uppercase leading-none">{mission.title}</p>
                               <p className="text-[8px] text-white/30 uppercase italic">{mission.desc}</p>
                            </div>
                            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-yellow-400/5 border border-yellow-400/10">
                               <Coins className="w-2.5 h-2.5 text-yellow-400" />
                               <span className="text-[9px] font-bold text-yellow-400">+{mission.reward}</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <SegmentedProgress value={(mission.progress / mission.total) * 100} segments={8} className="h-1" />
                            <span className="text-[8px] font-bold text-white/20 italic">{mission.progress}/{mission.total}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </section>

             {/* Carrier Link */}
             <section className="glass-panel p-6 rounded-2xl border-white/5">
                <div className="flex items-center gap-3 mb-5">
                   <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Wallet className="w-4 h-4 text-primary" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[7px] font-technical text-primary uppercase">Carrier_Link</span>
                      <span className="text-[10px] font-bold italic uppercase">Operator_X_Elite</span>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                   <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-1">
                      <span className="text-[7px] font-technical text-white/20 uppercase">Data_Node</span>
                      <p className="text-[10px] font-black italic">14.5 GB</p>
                   </div>
                   <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-1">
                      <span className="text-[7px] font-technical text-white/20 uppercase">Credits</span>
                      <p className="text-[10px] font-black italic">2.4K DZD</p>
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
