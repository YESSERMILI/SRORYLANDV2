"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Play, Zap, Trophy, Bell, 
  Sparkles, ListChecks, MessageSquare, Box, Target, Shield, Users, ChevronRight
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
    { id: 1, title: "Daily Quiz", desc: "Answer 5 questions today", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Social Challenger", desc: "Join 2 community matches", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-24 w-full min-h-screen pb-28 lg:pb-0">
        <LiveTicker />
        
        <header className="p-6 lg:p-8 flex items-center justify-between w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="w-14 h-14 rounded-2xl border border-white/10 overflow-hidden p-1 group-hover:border-primary/50 transition-all bg-card/50">
                <Image src={data.avatar} alt="User Profile" width={56} height={56} className="object-cover rounded-xl" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary text-white text-[10px] font-bold rounded-lg flex items-center justify-center border-2 border-background">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <h2 className="text-lg font-extrabold tracking-tight">{data.username}</h2>
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Level {data.level} Enthusiast</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/[0.03] border border-white/10">
                <Coins className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-bold">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold">{data.energy}/10</span>
             </div>
             <button className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/5">
                <Bell className="w-4 h-4 text-muted-foreground" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 py-4">
          
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Main Action Hub */}
            <div className="glass-panel flex-1 min-h-[400px] flex flex-col rounded-[2.5rem] overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
              
              <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-12 p-12 relative z-10">
                <Link href="/play" className="group/play flex flex-col items-center gap-6 text-center">
                  <div className="w-32 h-32 rounded-[2.5rem] bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover/play:scale-105 transition-all duration-300">
                    <Play className="w-12 h-12 text-white fill-white ml-1.5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-extrabold">Play Now</h3>
                    <p className="text-xs text-muted-foreground">Start your daily knowledge quest</p>
                  </div>
                </Link>

                <div className="w-px h-32 bg-white/10 hidden md:block" />

                <Link href="/events" className="group/events flex flex-col items-center gap-6 text-center">
                  <div className="w-28 h-28 rounded-[2.25rem] bg-card border border-white/10 flex items-center justify-center group-hover/events:scale-105 transition-all duration-300">
                    <Target className="w-10 h-10 text-secondary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">Competitions</h3>
                    <p className="text-xs text-muted-foreground">Join global tournaments</p>
                  </div>
                </Link>
              </div>

              <div className="p-8 border-t border-white/5 bg-white/[0.01]">
                 <div className="flex justify-between items-end mb-3">
                    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Mastery Progress</span>
                    <span className="text-xs font-bold text-primary">{Math.floor(((data.xp % 1000) / 1000) * 100)}% to Level {data.level + 1}</span>
                 </div>
                 <SegmentedProgress value={(data.xp % 1000) / 10} segments={20} className="h-2 rounded-full" />
              </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { icon: Trophy, label: 'Global Rank', val: '#42', color: 'text-primary' },
                 { icon: Sparkles, label: 'Accuracy', val: '88%', color: 'text-green-500' },
                 { icon: Shield, label: 'League', val: 'Gold', color: 'text-secondary' },
                 { icon: Box, label: 'Storage', val: data.inventory?.boxes || 0, color: 'text-yellow-500' }
               ].map((stat, i) => (
                 <div key={i} className="glass-panel p-6 flex flex-col gap-4 rounded-3xl hover:bg-white/[0.05] cursor-pointer">
                    <div className="flex items-center gap-3">
                       <div className={cn("p-2 rounded-xl bg-white/[0.03]", stat.color)}>
                          <stat.icon className="w-4 h-4" />
                       </div>
                       <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                    </div>
                    <span className="text-2xl font-extrabold tracking-tight">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Side Content */}
          <div className="lg:col-span-4 flex flex-col gap-8">
             {/* Progress Pass */}
             <Link href="/pass" className="glass-panel p-6 rounded-[2rem] bg-gradient-to-br from-primary/[0.05] to-secondary/[0.05] group hover:border-primary/30">
                <div className="flex justify-between items-center mb-6">
                   <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-primary" />
                      <span className="text-sm font-bold">Season Rewards</span>
                   </div>
                   <span className="text-xs font-bold text-muted-foreground">Tier {data.passLevel}</span>
                </div>
                <SegmentedProgress value={data.passXp / 10} segments={15} className="h-1.5 mb-4" />
                <div className="flex items-center justify-between">
                   <span className="text-[10px] font-bold text-muted-foreground uppercase">Next Milestone</span>
                   <span className="text-[10px] font-bold text-primary">500 Coins</span>
                </div>
             </Link>

             {/* Community Updates */}
             <div className="space-y-4">
                <h3 className="section-title flex items-center gap-2">
                   <MessageSquare className="w-3.5 h-3.5" /> Community Activity
                </h3>
                <div className="glass-panel p-4 rounded-3xl min-h-[180px]">
                   <NeuralFeed />
                </div>
             </div>

             {/* Today's Goals */}
             <div className="space-y-4">
                <h3 className="section-title flex items-center gap-2">
                   <ListChecks className="w-3.5 h-3.5" /> Today's Goals
                </h3>
                <div className="glass-panel p-6 space-y-6 rounded-[2rem]">
                   {DAILY_MISSIONS.map((mission) => (
                      <div key={mission.id} className="space-y-3">
                         <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-bold">{mission.title}</p>
                              <p className="text-[11px] text-muted-foreground">{mission.desc}</p>
                            </div>
                            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20">
                               <Coins className="w-3 h-3 text-yellow-500" />
                               <span className="text-[10px] font-bold text-yellow-500">+{mission.reward}</span>
                            </div>
                         </div>
                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary transition-all duration-500" 
                              style={{ width: `${(mission.progress / mission.total) * 100}%` }}
                            />
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             {/* Team Hub */}
             <Link href="/social" className="glass-panel p-6 rounded-3xl flex items-center justify-between hover:bg-white/[0.05]">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                      <Users className="w-6 h-6 text-secondary" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">My Team</span>
                      <span className="text-sm font-bold">{data.clan || "No Team Joined"}</span>
                   </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
             </Link>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
