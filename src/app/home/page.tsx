
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Play, Zap, Trophy, Bell, 
  Sparkles, ListChecks, MessageSquare, Box, Target, Shield, Users, Ticket, ChevronRight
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
    { id: 2, title: "Community Star", desc: "Join 2 community matches", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-24 w-full min-h-screen pb-28 lg:pb-0">
        <LiveTicker />
        
        {/* PREMIUM HUD HEADER */}
        <header className="p-6 lg:p-10 flex items-center justify-between w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-5">
            <Link href="/profile" className="relative group">
              <div className="w-16 h-16 rounded-[1.25rem] border-2 border-white/5 overflow-hidden p-1 group-hover:border-primary/50 transition-all bg-black/40 shadow-2xl">
                <Image src={data.avatar} alt="Profile" width={64} height={64} className="object-cover rounded-[0.75rem]" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary text-black text-[10px] font-black rounded-lg flex items-center justify-center border-2 border-background shadow-lg italic">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <h2 className="text-xl font-black italic uppercase tracking-tight">{data.username}</h2>
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] italic">{data.rank} Rank</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             {/* Economy B: Coins (Utility) */}
             <div className="hidden sm:flex items-center gap-2.5 px-5 py-2.5 rounded-2xl glass-panel border-yellow-400/20 bg-yellow-400/5 shadow-lg shadow-yellow-400/5 group">
                <Coins className="w-4 h-4 text-yellow-400 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-black italic">{data.coins.toLocaleString()}</span>
             </div>
             
             {/* Economy C: Tickets (Premium) */}
             <div className="flex items-center gap-2.5 px-5 py-2.5 rounded-2xl glass-panel border-primary/20 bg-primary/5 shadow-lg shadow-primary/5 group">
                <Ticket className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-black italic">{data.tickets}</span>
             </div>

             <button className="w-12 h-12 flex items-center justify-center rounded-2xl glass-panel border-white/5 hover:bg-white/[0.05] transition-all relative">
                <Bell className="w-5 h-5 text-white/40" />
                <div className="absolute top-3 right-3 w-2 h-2 bg-destructive rounded-full" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 py-6">
          
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* MAIN ACTION HUB */}
            <div className="glass-panel flex-1 min-h-[450px] flex flex-col rounded-[3rem] overflow-hidden relative group border-white/5 bg-black/40">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-30" />
              
              <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-16 p-12 relative z-10">
                <Link href="/play" className="group/play flex flex-col items-center gap-8 text-center">
                  <div className="w-40 h-40 rounded-[3rem] bg-primary flex items-center justify-center shadow-[0_0_50px_rgba(0,242,255,0.2)] group-hover/play:scale-105 transition-all duration-500 relative">
                    <Play className="w-16 h-16 text-black fill-black ml-2" />
                    <div className="absolute -bottom-2 -right-2 bg-white text-black text-[10px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest italic shadow-xl">Start Match</div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black italic uppercase tracking-tighter">Enter Quiz</h3>
                    <p className="text-xs text-white/40 font-medium uppercase tracking-[0.1em]">Test your knowledge mastery</p>
                  </div>
                </Link>

                <div className="w-px h-40 bg-white/5 hidden md:block" />

                <Link href="/events" className="group/events flex flex-col items-center gap-8 text-center">
                  <div className="w-36 h-36 rounded-[2.5rem] bg-black/60 border border-white/10 flex items-center justify-center group-hover/events:scale-105 transition-all duration-500 shadow-2xl">
                    <Target className="w-14 h-14 text-secondary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black italic uppercase tracking-tighter">Competitions</h3>
                    <p className="text-xs text-white/40 font-medium uppercase tracking-[0.1em]">Win premium ticket prizes</p>
                  </div>
                </Link>
              </div>

              {/* Economy A: Progression Marker */}
              <div className="p-10 border-t border-white/5 bg-white/[0.02]">
                 <div className="flex justify-between items-end mb-4 px-2">
                    <div className="flex flex-col gap-1">
                       <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] italic">Current Mastery</span>
                       <span className="text-sm font-black italic">Level {data.level} Operator</span>
                    </div>
                    <span className="text-xs font-black text-primary italic">{Math.floor(((data.xp % 1000) / 1000) * 100)}% to Rank {data.level + 1}</span>
                 </div>
                 <SegmentedProgress value={(data.xp % 1000) / 10} segments={25} className="h-2.5 rounded-full" />
              </div>
            </div>

            {/* STATS OVERVIEW */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 pb-10">
               {[
                 { icon: Trophy, label: 'Global Rank', val: '#42', color: 'text-primary' },
                 { icon: Sparkles, label: 'Accuracy', val: '88%', color: 'text-green-400' },
                 { icon: Shield, label: 'League', val: 'Gold II', color: 'text-secondary' },
                 { icon: Box, label: 'Vaults', val: data.inventory?.boxes || 0, color: 'text-yellow-400' }
               ].map((stat, i) => (
                 <div key={i} className="glass-panel p-6 flex flex-col gap-4 rounded-[2rem] hover:bg-white/[0.05] transition-all cursor-pointer group border-white/5 shadow-xl">
                    <div className="flex items-center gap-3">
                       <div className={cn("p-2 rounded-xl bg-white/[0.03] group-hover:scale-110 transition-transform", stat.color)}>
                          <stat.icon className="w-4 h-4" />
                       </div>
                       <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">{stat.label}</span>
                    </div>
                    <span className="text-2xl font-black italic tracking-tighter uppercase">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* SIDE TACTICAL PANEL */}
          <div className="lg:col-span-4 flex flex-col gap-10">
             {/* Neural Pass Progression */}
             <Link href="/pass" className="glass-panel p-8 rounded-[2.5rem] bg-gradient-to-br from-primary/[0.05] to-secondary/[0.05] group hover:border-primary/30 transition-all border-white/5 shadow-2xl">
                <div className="flex justify-between items-center mb-8">
                   <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-primary" />
                      <span className="text-sm font-black italic uppercase">Season Pass</span>
                   </div>
                   <div className="px-3 py-1 rounded-lg bg-black/40 border border-white/10">
                      <span className="text-[10px] font-black text-white/60">Tier {data.passLevel}</span>
                   </div>
                </div>
                <SegmentedProgress value={data.passXp / 10} segments={15} className="h-2 mb-6" />
                <div className="flex items-center justify-between">
                   <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">Next Unlock</span>
                   <div className="flex items-center gap-1.5 text-[10px] font-black text-yellow-400 italic">
                      <Coins className="w-3 h-3" /> 500 Credits
                   </div>
                </div>
             </Link>

             {/* LIVE COMMUNITY FEED */}
             <div className="space-y-5">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 italic flex items-center gap-3 px-2">
                   <MessageSquare className="w-4 h-4" /> Community Pulse
                </h3>
                <div className="glass-panel p-5 rounded-[2rem] min-h-[220px] bg-black/20 border-white/5 shadow-inner">
                   <NeuralFeed />
                </div>
             </div>

             {/* TODAY'S OBJECTIVES */}
             <div className="space-y-5">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 italic flex items-center gap-3 px-2">
                   <ListChecks className="w-4 h-4" /> Daily Objectives
                </h3>
                <div className="glass-panel p-8 space-y-8 rounded-[2.5rem] bg-black/20 border-white/5 shadow-2xl">
                   {DAILY_MISSIONS.map((mission) => (
                      <div key={mission.id} className="space-y-4">
                         <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-black italic uppercase tracking-tight">{mission.title}</p>
                              <p className="text-[10px] font-bold text-white/30 uppercase mt-1">{mission.desc}</p>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/20 shadow-lg shadow-yellow-400/5">
                               <Coins className="w-3.5 h-3.5 text-yellow-400" />
                               <span className="text-[11px] font-black text-yellow-400 italic">+{mission.reward}</span>
                            </div>
                         </div>
                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary transition-all duration-700 shadow-[0_0_10px_rgba(0,242,255,0.4)]" 
                              style={{ width: `${(mission.progress / mission.total) * 100}%` }}
                            />
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             {/* Team Interaction */}
             <Link href="/social" className="glass-panel p-7 rounded-[2rem] flex items-center justify-between hover:bg-white/[0.05] transition-all border-white/5 shadow-xl group mb-20 lg:mb-0">
                <div className="flex items-center gap-5">
                   <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-lg group-hover:scale-105 transition-transform">
                      <Users className="w-7 h-7 text-secondary" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[9px] font-black text-white/30 uppercase tracking-widest">Team Hub</span>
                      <span className="text-sm font-black italic uppercase">{data.clan || "Independent"}</span>
                   </div>
                </div>
                <ChevronRight className="w-6 h-6 text-white/20 group-hover:text-primary transition-colors" />
             </Link>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
