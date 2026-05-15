"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Play, Zap, Trophy, Bell, 
  Sparkles, ChevronRight, ListChecks, MessageSquare, Box, Target, Shield, Users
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
    { id: 1, title: "Daily Quiz", desc: "Complete 5 questions today", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Social Challenger", desc: "Join 2 ranked games", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-24 w-full min-h-screen pb-28 lg:pb-0">
        <LiveTicker />
        
        <header className="p-4 lg:p-8 flex items-center justify-between w-full max-w-7xl mx-auto border-b border-white/5">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="w-12 h-12 rounded-xl border border-white/10 overflow-hidden p-0.5 group-hover:border-primary/40 transition-all bg-black">
                <Image src={data.avatar} alt="User Profile" width={48} height={48} className="object-cover opacity-90" />
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-primary text-black text-[9px] font-black rounded-lg flex items-center justify-center border-2 border-background">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-primary/60 tracking-widest uppercase">Member Since 2024</span>
              <h2 className="text-sm font-black uppercase leading-tight tracking-tight">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 shadow-sm">
                <Coins className="w-3.5 h-3.5 text-yellow-400" />
                <span className="text-xs font-bold">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 shadow-sm">
                <Zap className="w-3.5 h-3.5 text-primary fill-primary/20" />
                <span className="text-xs font-bold">{data.energy}/10</span>
             </div>
             <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/5 transition-colors">
                <Bell className="w-4 h-4 text-white/40" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 py-6">
          
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Quick Play Card */}
            <div className="glass-panel flex-1 min-h-[350px] flex flex-col items-center justify-center relative p-8 rounded-3xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-30 group-hover:opacity-50 transition-opacity duration-1000" />
              
              <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center relative z-10">
                <Link href="/play" className="group/play flex flex-col items-center gap-6">
                  <div className="w-28 h-28 rounded-3xl border border-primary/20 flex items-center justify-center relative shadow-[0_0_50px_rgba(0,242,255,0.1)] group-hover/play:scale-110 transition-all duration-500 bg-black/40">
                    <Play className="w-10 h-10 text-primary fill-primary ml-1.5" />
                    <div className="absolute inset-0 bg-primary/5 animate-pulse rounded-3xl" />
                  </div>
                  <div className="text-center space-y-1">
                    <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Start a Match</span>
                    <h3 className="text-2xl font-black uppercase tracking-tighter">Enter Arena</h3>
                  </div>
                </Link>

                <div className="w-px h-24 bg-white/10 hidden md:block" />

                <Link href="/events" className="group/events flex flex-col items-center gap-6">
                  <div className="w-24 h-24 rounded-3xl border border-white/10 flex items-center justify-center relative group-hover/events:scale-110 transition-all duration-500 bg-black/20">
                    <Target className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="text-center space-y-1">
                    <span className="text-[10px] font-bold text-secondary tracking-widest uppercase">Win Big</span>
                    <h3 className="text-xl font-black uppercase tracking-tighter text-white/60">Tournaments</h3>
                  </div>
                </Link>
              </div>

              {/* Progress Section */}
              <div className="absolute bottom-8 left-8 right-8 max-w-md mx-auto w-full">
                 <div className="flex justify-between items-end mb-2.5 px-1">
                    <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Level Progress</span>
                    <span className="text-xs font-black text-white/40">Level {data.level}</span>
                 </div>
                 <SegmentedProgress value={(data.xp % 1000) / 10} segments={15} className="h-2 rounded-full" />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { icon: Trophy, label: 'Global Rank', val: '#42', color: 'text-primary' },
                 { icon: Sparkles, label: 'Accuracy', val: '88%', color: 'text-white' },
                 { icon: Shield, label: 'Division', val: 'Gold', color: 'text-secondary' },
                 { icon: Box, label: 'My Items', val: data.inventory?.boxes || 0, color: 'text-yellow-400' }
               ].map((stat, i) => (
                 <div key={i} className="hud-panel p-5 flex flex-col gap-3 rounded-2xl hover:bg-white/5 transition-all border-white/5 cursor-pointer">
                    <div className="flex items-center justify-between">
                       <stat.icon className={cn("w-4 h-4 opacity-50", stat.color)} />
                       <span className="text-[9px] font-bold text-white/40 uppercase tracking-wider">{stat.label}</span>
                    </div>
                    <span className="text-xl font-black italic tracking-tighter">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8">
             {/* Pass Preview */}
             <Link href="/pass" className="glass-panel p-6 rounded-2xl border-primary/20 bg-primary/[0.02] group transition-all hover:border-primary/40 block shadow-lg">
                <div className="flex justify-between items-center mb-5">
                   <div className="flex items-center gap-2.5">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Season Pass</span>
                   </div>
                   <span className="text-[11px] font-black italic">Tier {data.passLevel}</span>
                </div>
                <SegmentedProgress value={data.passXp / 10} segments={12} className="h-2 mb-4 rounded-full" />
                <div className="flex items-center gap-2 text-[10px] font-bold text-white/40 uppercase">
                   Next Level Reward: <span className="text-primary font-black">+500 Coins</span>
                </div>
             </Link>

             {/* Live Activity Feed */}
             <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-primary opacity-40" />
                      <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Live Activity</h3>
                   </div>
                </div>
                <div className="glass-panel p-4 rounded-2xl border-white/5 min-h-[160px] bg-white/[0.01]">
                   <NeuralFeed />
                </div>
             </section>

             {/* Daily Tasks */}
             <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <ListChecks className="w-4 h-4 text-secondary opacity-40" />
                      <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Daily Tasks</h3>
                   </div>
                </div>
                <div className="glass-panel p-5 space-y-5 rounded-2xl border-white/5 bg-white/[0.01]">
                   {DAILY_MISSIONS.map((mission) => (
                      <div key={mission.id} className="space-y-3">
                         <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <p className="text-xs font-black uppercase leading-none">{mission.title}</p>
                              <p className="text-[10px] text-white/30 font-medium">{mission.desc}</p>
                            </div>
                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-yellow-400/10 border border-yellow-400/20">
                               <Coins className="w-3 h-3 text-yellow-400" />
                               <span className="text-[10px] font-black text-yellow-400">+{mission.reward}</span>
                            </div>
                         </div>
                         <SegmentedProgress value={(mission.progress / mission.total) * 100} segments={8} className="h-1.5 rounded-full" />
                      </div>
                   ))}
                </div>
             </section>

             {/* Clan Status */}
             <section className="glass-panel p-5 rounded-2xl border-white/5 flex items-center justify-between bg-white/[0.01] hover:bg-white/[0.03] transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                      <Users className="w-5 h-5 text-secondary" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[9px] font-bold text-secondary uppercase tracking-wider">My Clan</span>
                      <span className="text-xs font-black uppercase tracking-tight">{data.clan || "No Clan"}</span>
                   </div>
                </div>
                <Link href="/social" className="text-[10px] font-bold text-white/30 hover:text-white transition-colors uppercase tracking-widest">View Clan</Link>
             </section>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
