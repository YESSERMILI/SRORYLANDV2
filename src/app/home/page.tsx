"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Play, Zap, Trophy, Bell, 
  Sparkles, ListChecks, Box, Target, Shield, Ticket, ChevronRight
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { LiveTicker } from "@/components/game/LiveTicker";

export default function HomePage() {
  const { data } = useGameData();

  const DAILY_TASKS = [
    { id: 1, title: "Quick Quiz", desc: "Complete 5 rounds", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Friendly Match", desc: "Play 2 matches", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-28 w-full min-h-screen pb-32 lg:pb-0">
        <LiveTicker />
        
        <header className="p-6 lg:p-10 flex items-center justify-between w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-5">
            <Link href="/profile" className="relative group">
              <div className="w-16 h-16 rounded-2xl border-2 border-white/10 overflow-hidden p-1 group-hover:border-primary transition-all bg-black/40">
                <Image src={data.avatar} alt="Profile" width={64} height={64} className="object-cover rounded-xl" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary text-white text-[10px] font-bold rounded-lg flex items-center justify-center border-2 border-background shadow-lg">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <h2 className="text-xl font-bold tracking-tight">{data.username}</h2>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{data.rank} League</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border-yellow-500/20 bg-yellow-500/5">
                <Coins className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-bold">{data.coins.toLocaleString()}</span>
             </div>
             
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border-primary/20 bg-primary/5">
                <Ticket className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold">{data.tickets}</span>
             </div>

             <button className="w-12 h-12 flex items-center justify-center rounded-2xl glass-panel border-white/5 hover:bg-white/[0.05]">
                <Bell className="w-5 h-5 text-white/40" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 py-4">
          
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Main Action Hub */}
            <div className="glass-panel flex-1 min-h-[400px] flex flex-col rounded-[3rem] overflow-hidden relative border-white/5 bg-black/20">
              <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-16 p-12 relative z-10">
                <Link href="/play" className="group flex flex-col items-center gap-6 text-center">
                  <div className="w-36 h-36 rounded-full bg-primary flex items-center justify-center shadow-[0_0_40px_rgba(0,149,255,0.3)] group-hover:scale-105 transition-all duration-300">
                    <Play className="w-14 h-14 text-white fill-white ml-2" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold">Start Playing</h3>
                    <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Test your knowledge</p>
                  </div>
                </Link>

                <div className="w-px h-32 bg-white/5 hidden md:block" />

                <Link href="/events" className="group flex flex-col items-center gap-6 text-center">
                  <div className="w-32 h-32 rounded-[2.5rem] bg-black/40 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-all duration-300">
                    <Target className="w-12 h-12 text-secondary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">Tournaments</h3>
                    <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Win special prizes</p>
                  </div>
                </Link>
              </div>

              <div className="p-8 border-t border-white/5 bg-white/[0.02]">
                 <div className="flex justify-between items-end mb-4 px-2">
                    <div className="flex flex-col gap-1">
                       <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Your Progress</span>
                       <span className="text-sm font-bold">Level {data.level}</span>
                    </div>
                    <span className="text-xs font-bold text-primary">{Math.floor(((data.xp % 1000) / 1000) * 100)}% to Level {data.level + 1}</span>
                 </div>
                 <SegmentedProgress value={(data.xp % 1000) / 10} segments={20} className="h-2 rounded-full" />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { icon: Trophy, label: 'Rank', val: '#42', color: 'text-primary' },
                 { icon: Sparkles, label: 'Accuracy', val: '88%', color: 'text-green-400' },
                 { icon: Shield, label: 'League', val: 'Gold II', color: 'text-secondary' },
                 { icon: Box, label: 'Chests', val: data.inventory?.boxes || 0, color: 'text-yellow-400' }
               ].map((stat, i) => (
                 <div key={i} className="glass-panel p-6 flex flex-col gap-3 rounded-3xl hover:bg-white/[0.05] transition-all cursor-pointer border-white/5">
                    <div className="flex items-center gap-2">
                       <stat.icon className={cn("w-4 h-4", stat.color)} />
                       <span className="text-[10px] font-bold text-white/30 uppercase tracking-wider">{stat.label}</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8">
             <Link href="/pass" className="glass-panel p-8 rounded-[2rem] bg-gradient-to-br from-primary/5 to-secondary/5 group hover:border-primary/30 transition-all border-white/5">
                <div className="flex justify-between items-center mb-6">
                   <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-primary" />
                      <span className="text-sm font-bold uppercase tracking-wide">Season Pass</span>
                   </div>
                   <span className="text-[10px] font-bold text-white/40">Tier {data.passLevel}</span>
                </div>
                <SegmentedProgress value={data.passXp / 10} segments={12} className="h-1.5 mb-4" />
                <div className="flex items-center justify-between">
                   <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest">Next Reward</span>
                   <div className="flex items-center gap-1.5 text-[10px] font-bold text-yellow-400">
                      <Coins className="w-3 h-3" /> 500 Coins
                   </div>
                </div>
             </Link>

             <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/30 flex items-center gap-3 px-2">
                   Live Activity
                </h3>
                <div className="glass-panel p-5 rounded-3xl min-h-[200px] bg-black/10 border-white/5">
                   <NeuralFeed />
                </div>
             </div>

             <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/30 flex items-center gap-3 px-2">
                   Daily Goals
                </h3>
                <div className="glass-panel p-8 space-y-8 rounded-[2rem] bg-black/10 border-white/5">
                   {DAILY_TASKS.map((task) => (
                      <div key={task.id} className="space-y-3">
                         <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-bold">{task.title}</p>
                              <p className="text-[10px] font-bold text-white/30 uppercase">{task.desc}</p>
                            </div>
                            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20">
                               <Coins className="w-3 h-3 text-yellow-400" />
                               <span className="text-[11px] font-bold text-yellow-400">+{task.reward}</span>
                            </div>
                         </div>
                         <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary transition-all duration-500" 
                              style={{ width: `${(task.progress / task.total) * 100}%` }}
                            />
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}