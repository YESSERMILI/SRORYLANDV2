"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Trophy, Ticket, ChevronRight, Zap, Play, Star, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "Daily Challenge", progress: 3, total: 5, reward: 250 },
    { id: 2, title: "Speed Practice", progress: 1, total: 2, reward: 150 },
  ];

  return (
    <SceneContainer className="pt-24 lg:pt-32 pb-32 lg:pb-16">
      <NavBar />
      
      <main className="w-full max-w-6xl mx-auto px-6 flex flex-col gap-10">
        
        {/* Balanced Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-900/30 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <img src={data.avatar} alt="Profile" className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl border-2 border-primary/20 object-cover shadow-2xl group-hover:scale-105 transition-transform" />
              <div className="absolute -bottom-2 -right-2 bg-primary text-[10px] font-black text-white px-3 py-1 rounded-lg shadow-xl glow-indigo">
                LVL {data.level}
              </div>
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight leading-none uppercase italic">{data.username}</h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Global Rank #42</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-2 text-primary font-black text-2xl lg:text-3xl italic">
                <Coins className="w-5 h-5" />
                <span>{data.coins.toLocaleString()}</span>
              </div>
              <span className="text-[10px] text-white/40 font-black uppercase tracking-widest">Market Credits</span>
            </div>
            <div className="w-px h-10 bg-white/5" />
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-2 text-secondary font-black text-2xl lg:text-3xl italic">
                <Ticket className="w-5 h-5" />
                <span>{data.tickets}</span>
              </div>
              <span className="text-[10px] text-white/40 font-black uppercase tracking-widest">Tournament Passes</span>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 space-y-8">
            {/* Hero Card */}
            <section className="relative h-64 lg:h-72 rounded-[3rem] overflow-hidden group shadow-2xl border border-white/10 prism-card p-12 flex flex-col justify-center">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-1000 pointer-events-none">
                <TrendingUp className="w-64 h-64 text-primary" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full w-fit border border-primary/20">
                  <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest">Season One</span>
                </div>
                <h2 className="text-3xl lg:text-5xl font-black text-white uppercase tracking-tighter leading-[0.9] italic">
                  IMPROVE YOUR<br />KNOWLEDGE
                </h2>
                <Link href="/play" className="inline-flex items-center justify-center h-14 px-10 bg-primary text-white font-black rounded-2xl transition-all hover:scale-105 active:scale-95 text-xs uppercase tracking-widest shadow-xl glow-indigo">
                  Play Now <Play className="w-4 h-4 ml-3 fill-white" />
                </Link>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-4">Live Activity</h3>
                <div className="prism-card p-8 rounded-[2.5rem] h-60 overflow-hidden">
                  <NeuralFeed />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-4">Your Goals</h3>
                <div className="flex flex-col gap-4">
                  {GOALS.map((goal) => (
                    <div key={goal.id} className="prism-card p-6 rounded-3xl space-y-4 group">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-black text-white text-sm uppercase italic tracking-tight">{goal.title}</p>
                          <p className="text-[10px] text-primary font-bold uppercase mt-1">+{goal.reward} XP Reward</p>
                        </div>
                        <span className="text-xs font-black text-white/40">{goal.progress}/{goal.total}</span>
                      </div>
                      <Progress value={(goal.progress / goal.total) * 100} className="h-2 bg-white/5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            {/* Progression Panel */}
            <div className="prism-card p-8 rounded-[3rem] space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mb-1">Pass Progress</p>
                  <h4 className="text-3xl font-black italic uppercase text-white tracking-tighter">Level {data.passLevel}</h4>
                </div>
                <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center border border-secondary/20 glow-cyan">
                  <Zap className="w-7 h-7 text-secondary" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-black text-white/40 uppercase tracking-widest">
                  <span>Knowledge Points</span>
                  <span className="text-secondary">{data.passXp} / 1000 XP</span>
                </div>
                <Progress value={data.passXp / 10} className="h-2 bg-white/5" />
              </div>

              <Link href="/pass" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl group hover:bg-white/10 transition-all border border-white/5">
                <span className="text-xs font-bold text-white/60">View Rewards</span>
                <ChevronRight className="w-4 h-4 text-white/30 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Event Shortcut */}
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 p-10 rounded-[3rem] space-y-6 relative overflow-hidden group shadow-2xl">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
              <div className="space-y-2 relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">Limited Time</p>
                <h4 className="text-3xl font-black uppercase italic leading-[0.9] text-white tracking-tighter">GRAND<br />PRIX EVENT</h4>
              </div>
              <Link href="/events" className="w-full h-14 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center transition-all hover:scale-105 shadow-xl">
                Join Now
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </SceneContainer>
  );
}