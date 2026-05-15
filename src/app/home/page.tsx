"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Play, Trophy, Ticket, ChevronRight, Star, Target, Zap, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { NeuralFeed } from "@/components/game/NeuralFeed";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "Speed Challenge", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Precision Match", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-24 w-full min-h-screen pb-32">
        
        <header className="p-6 flex items-center justify-between w-full max-w-7xl mx-auto border-b border-white/5">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="w-14 h-14 rounded-xl border border-primary/20 overflow-hidden bg-black/40 p-1 group-hover:border-primary transition-all">
                <Image src={data.avatar} alt="Profile" width={56} height={56} className="object-cover rounded-lg" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-primary text-black text-[9px] font-black px-1.5 rounded-sm border-2 border-background">
                {data.level}
              </div>
            </Link>
            <div>
              <h2 className="text-technical text-[10px] text-primary/60">ID // {data.username}</h2>
              <span className="text-xl font-black italic uppercase tracking-tighter">{data.rank} SECTOR</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-4 py-2 rounded-lg hud-glass border-yellow-500/20 bg-yellow-500/5">
                <Coins className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-black italic">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 rounded-lg hud-glass border-primary/20 bg-primary/5">
                <Ticket className="w-4 h-4 text-primary" />
                <span className="text-sm font-black italic">{data.tickets}</span>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Play Hero */}
            <div className="p-10 lg:p-16 rounded-[2.5rem] bg-zinc-900 border border-white/5 relative overflow-hidden group shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10 space-y-8 max-w-lg">
                <div className="space-y-2">
                  <p className="text-technical text-primary text-[10px]">Active_Mission_Protocol</p>
                  <h1 className="text-5xl lg:text-7xl font-black uppercase italic tracking-tighter leading-none">Enter the Arena</h1>
                  <p className="text-white/40 font-medium tracking-wide">Validate your intelligence quotient across multiple battle-ready formats.</p>
                </div>
                
                <Link href="/play" className="inline-flex items-center justify-center h-16 px-12 bg-primary text-black rounded-xl font-black uppercase italic tracking-widest hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,242,255,0.3)]">
                  <Zap className="w-5 h-5 mr-3 fill-black" /> Initiate Session
                </Link>
              </div>

              <div className="absolute bottom-10 right-10 z-10 hidden md:block group-hover:scale-110 transition-transform duration-700">
                 <div className="w-40 h-40 bg-white/[0.03] border border-white/10 rounded-3xl flex items-center justify-center backdrop-blur-xl rotate-6">
                    <Shield className="w-20 h-20 text-primary/40" />
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Activity Feed */}
               <div className="space-y-4">
                  <h3 className="text-technical text-[9px] text-white/20">Global_Sync_Activity</h3>
                  <div className="hud-panel p-6 rounded-3xl h-[240px] overflow-hidden">
                     <NeuralFeed />
                  </div>
               </div>

               {/* Goals */}
               <div className="space-y-4">
                  <h3 className="text-technical text-[9px] text-white/20">Daily_Objective_Log</h3>
                  <div className="space-y-4">
                     {GOALS.map((goal) => (
                       <div key={goal.id} className="p-6 hud-panel rounded-3xl space-y-4 border-white/10">
                          <div className="flex justify-between items-start">
                             <div>
                               <p className="font-black uppercase italic tracking-tight">{goal.title}</p>
                               <p className="text-[10px] text-white/40 font-bold uppercase italic">Reward: +{goal.reward} COINS</p>
                             </div>
                             <div className="text-[10px] font-black text-primary italic">{goal.progress}/{goal.total}</div>
                          </div>
                          <SegmentedProgress value={(goal.progress / goal.total) * 100} segments={12} className="h-1.5" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-8">
             {/* Pass Preview */}
             <div className="p-8 rounded-[2.5rem] bg-primary/[0.03] border border-primary/20 space-y-8 relative overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <span className="text-technical text-[8px] text-primary">Season_01</span>
                      <h4 className="text-2xl font-black italic uppercase tracking-tighter">Stealth Pass</h4>
                   </div>
                   <div className="w-12 h-12 rounded-xl hud-glass border-primary/40 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary" />
                   </div>
                </div>

                <div className="space-y-3">
                   <div className="flex justify-between text-[10px] font-black italic uppercase text-white/40">
                      <span>Tier {data.passLevel}</span>
                      <span>{data.passXp}/1000 XP</span>
                   </div>
                   <SegmentedProgress value={data.passXp / 10} segments={15} className="h-2" />
                </div>

                <Link href="/pass" className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-all">
                   <div className="flex items-center gap-3">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-[10px] font-black italic uppercase">View Reward Grid</span>
                   </div>
                   <ChevronRight className="w-4 h-4 text-white/20" />
                </Link>
             </div>

             {/* Competition Preview */}
             <div className="p-8 hud-panel rounded-[2.5rem] space-y-6 border-white/10">
                <h3 className="text-technical text-[9px] text-white/20 flex items-center gap-2">
                   <Target className="w-4 h-4" /> Live_Tournaments
                </h3>
                <div className="space-y-4">
                   <div className="p-5 rounded-2xl bg-black/40 border border-white/5 space-y-2 group cursor-pointer hover:border-primary/40 transition-all">
                      <p className="text-sm font-black italic uppercase">Weekly Grand Slam</p>
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-bold text-white/30 uppercase italic">Ends in 2D 14H</span>
                         <span className="text-[10px] font-black text-primary uppercase tracking-widest">Entry: 3 <Ticket className="inline-block w-2.5 h-2.5 ml-1" /></span>
                      </div>
                   </div>
                   <Link href="/events" className="text-technical text-[9px] text-primary flex items-center justify-center gap-2 py-4 border border-primary/20 rounded-xl hover:bg-primary/5 transition-all">
                      Access Elite Circuit <ChevronRight className="w-3 h-3" />
                   </Link>
                </div>
             </div>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
