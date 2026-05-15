"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Play, Trophy, Ticket, ChevronRight, Star, Target, Zap, Shield, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { NeuralFeed } from "@/components/game/NeuralFeed";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "Knowledge Marathon", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Precision Streak", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-24 w-full min-h-screen pb-32">
        
        <header className="p-6 flex items-center justify-between w-full max-w-7xl mx-auto border-b border-white/5">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="w-14 h-14 rounded-2xl border border-primary/20 overflow-hidden bg-black/40 p-1 group-hover:border-primary transition-all">
                <Image src={data.avatar} alt="Profile" width={56} height={56} className="object-cover rounded-xl" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[9px] font-black px-1.5 rounded-sm border-2 border-background shadow-lg">
                {data.level}
              </div>
            </Link>
            <div>
              <h2 className="text-technical text-[10px]">OPERATIVE // {data.username}</h2>
              <span className="text-xl font-black italic uppercase tracking-tighter text-foreground/90">{data.rank} SECTOR</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl hud-glass border-amber-500/20 bg-amber-500/5">
                <Coins className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-black italic text-amber-100">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl hud-glass border-primary/20 bg-primary/5">
                <Ticket className="w-4 h-4 text-primary" />
                <span className="text-sm font-black italic text-primary-foreground">{data.tickets}</span>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Play Hero */}
            <div className="p-10 lg:p-16 rounded-[3rem] bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-white/10 relative overflow-hidden group shadow-2xl">
              <div className="absolute inset-0 bg-primary/5 opacity-50" />
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 blur-[120px] -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10 space-y-8 max-w-lg">
                <div className="space-y-2">
                  <p className="text-technical text-primary text-[10px] flex items-center gap-2">
                    <Sparkles className="w-3 h-3" /> ACTIVE_READY_PROTOCOL
                  </p>
                  <h1 className="text-5xl lg:text-7xl font-black uppercase italic tracking-tighter leading-none text-white">Enter the <br/>Arena</h1>
                  <p className="text-white/40 font-medium tracking-wide">Prove your intelligence across multiple high-stakes formats.</p>
                </div>
                
                <Link href="/play" className="inline-flex items-center justify-center h-20 px-12 bg-primary text-white rounded-2xl font-black uppercase italic tracking-widest hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] transition-all">
                  <Play className="w-5 h-5 mr-3 fill-white" /> Initiate Session
                </Link>
              </div>

              <div className="absolute bottom-10 right-10 z-10 hidden md:block group-hover:scale-110 transition-transform duration-1000">
                 <div className="w-48 h-48 bg-white/[0.03] border border-white/10 rounded-[3rem] flex items-center justify-center backdrop-blur-3xl rotate-6 shadow-2xl">
                    <Shield className="w-24 h-24 text-primary/30" />
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Activity Feed */}
               <div className="space-y-4">
                  <h3 className="text-technical text-[9px]">Global_Sync_Live</h3>
                  <div className="hud-panel p-6 rounded-[2.5rem] h-[260px] overflow-hidden border-white/5 bg-black/20">
                     <NeuralFeed />
                  </div>
               </div>

               {/* Goals */}
               <div className="space-y-4">
                  <h3 className="text-technical text-[9px]">Daily_Objectives</h3>
                  <div className="space-y-4">
                     {GOALS.map((goal) => (
                       <div key={goal.id} className="p-6 glass-panel rounded-[2.5rem] space-y-4 hover:border-primary/30 transition-all cursor-default">
                          <div className="flex justify-between items-start">
                             <div>
                               <p className="font-black uppercase italic tracking-tight text-white/90">{goal.title}</p>
                               <p className="text-[10px] text-primary font-bold uppercase italic">Bonus: +{goal.reward} COINS</p>
                             </div>
                             <div className="text-[10px] font-black text-white/40 italic">{goal.progress}/{goal.total}</div>
                          </div>
                          <SegmentedProgress value={(goal.progress / goal.total) * 100} segments={12} className="h-2" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-8">
             {/* Pass Preview */}
             <div className="p-8 rounded-[3rem] bg-secondary/5 border border-secondary/20 space-y-8 relative overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <span className="text-technical text-[8px] text-secondary">Season_01</span>
                      <h4 className="text-2xl font-black italic uppercase tracking-tighter text-white">Elite Pass</h4>
                   </div>
                   <div className="w-14 h-14 rounded-2xl hud-glass border-secondary/40 flex items-center justify-center">
                      <Star className="w-6 h-6 text-secondary fill-secondary/20" />
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between text-[10px] font-black italic uppercase text-white/40">
                      <span>Tier {data.passLevel}</span>
                      <span className="text-secondary">{data.passXp}/1000 XP</span>
                   </div>
                   <SegmentedProgress value={data.passXp / 10} segments={15} className="h-2.5" colorClassName="bg-secondary" />
                </div>

                <Link href="/pass" className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-all">
                   <div className="flex items-center gap-3">
                      <Trophy className="w-4 h-4 text-amber-500" />
                      <span className="text-[10px] font-black italic uppercase text-white/60">View Rewards Grid</span>
                   </div>
                   <ChevronRight className="w-4 h-4 text-white/20" />
                </Link>
             </div>

             {/* Competition Preview */}
             <div className="p-8 hud-panel rounded-[3rem] space-y-6 border-white/10 bg-black/40 shadow-2xl">
                <h3 className="text-technical text-[9px] flex items-center gap-2">
                   <Target className="w-4 h-4 text-primary" /> Live_Competitions
                </h3>
                <div className="space-y-4">
                   <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 group cursor-pointer hover:border-primary/40 transition-all">
                      <p className="text-sm font-black italic uppercase text-white/90">Global Grand Slam</p>
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-bold text-white/20 uppercase italic">Ends in 2D 14H</span>
                         <span className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-1.5">Entry: 3 <Ticket className="w-2.5 h-2.5" /></span>
                      </div>
                   </div>
                   <Link href="/events" className="text-technical text-[9px] text-primary flex items-center justify-center gap-2 py-5 border border-primary/20 rounded-2xl hover:bg-primary/5 transition-all">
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