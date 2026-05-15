"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Trophy, Ticket, ChevronRight, Zap, Play, Star } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { NeuralFeed } from "@/components/game/NeuralFeed";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "Daily Challenge", progress: 3, total: 5, reward: 250 },
    { id: 2, title: "Speed Training", progress: 1, total: 2, reward: 150 },
  ];

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12">
      <NavBar />
      
      <main className="w-full max-w-6xl mx-auto px-6 py-8 lg:py-12 flex flex-col gap-8">
        
        {/* User Status Bar */}
        <div className="flex items-center justify-between glass-panel p-5 rounded-3xl shadow-xl">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={data.avatar} alt="Avatar" className="w-12 h-12 rounded-2xl border-2 border-primary/20 object-cover" />
              <div className="absolute -bottom-1 -right-1 bg-primary text-[8px] font-bold text-white px-2 py-0.5 rounded-lg border-2 border-background">
                LVL {data.level}
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">{data.username}</h2>
              <p className="text-[9px] text-primary font-bold uppercase tracking-widest">Elite Member</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-primary font-bold text-base">
                <Coins className="w-3.5 h-3.5" />
                <span>{data.coins.toLocaleString()}</span>
              </div>
              <span className="text-[8px] text-white/30 font-bold uppercase tracking-widest">Credits</span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <Ticket className="w-3.5 h-3.5 opacity-40" />
                <span>{data.tickets}</span>
              </div>
              <span className="text-[8px] text-white/30 font-bold uppercase tracking-widest">Passes</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="relative h-60 lg:h-64 rounded-[2rem] overflow-hidden bg-gradient-to-br from-primary to-blue-600 p-8 flex flex-col justify-center group shadow-2xl shadow-primary/10">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Zap className="w-40 h-40 text-white" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2 px-2 py-0.5 bg-black/10 rounded-lg w-fit">
                  <Star className="w-3 h-3 text-white fill-white" />
                  <span className="text-[8px] font-bold text-white uppercase tracking-widest">New Event</span>
                </div>
                <h1 className="text-2xl lg:text-4xl font-black text-white uppercase tracking-tighter leading-tight italic">
                  CHALLENGE YOUR<br />NEURAL LIMITS
                </h1>
                <Link href="/play" className="inline-flex items-center justify-center h-11 px-8 bg-white text-primary font-bold rounded-xl transition-all hover:scale-105 active:scale-95 text-[10px] uppercase tracking-widest shadow-xl">
                  Start Playing <Play className="w-3.5 h-3.5 ml-2 fill-primary" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="space-y-3">
                <h3 className="text-[9px] font-bold uppercase tracking-widest text-white/30 px-1">Recent Activity</h3>
                <div className="glass-panel p-5 rounded-[1.5rem] h-52 overflow-hidden">
                  <NeuralFeed />
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-[9px] font-bold uppercase tracking-widest text-white/30 px-1">Daily Missions</h3>
                <div className="flex flex-col gap-3">
                  {GOALS.map((goal) => (
                    <div key={goal.id} className="glass-panel p-5 rounded-[1.5rem] space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-white text-sm uppercase tracking-tight">{goal.title}</p>
                          <p className="text-[8px] text-primary font-bold uppercase">+{goal.reward} XP Reward</p>
                        </div>
                        <span className="text-[9px] text-white/40 font-bold">{goal.progress}/{goal.total}</span>
                      </div>
                      <Progress value={(goal.progress / goal.total) * 100} className="h-1 bg-white/5" />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-panel p-6 rounded-[2rem] space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[8px] text-white/30 font-bold uppercase tracking-widest">Season Pass</p>
                  <h4 className="text-xl font-black italic uppercase text-white tracking-tighter">Rank {data.passLevel}</h4>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-[8px] font-bold text-white/40 uppercase tracking-widest">
                  <span>Level Progress</span>
                  <span className="text-primary">{data.passXp}/1000 XP</span>
                </div>
                <Progress value={data.passXp / 10} className="h-1.5 bg-white/5" />
              </div>

              <Link href="/pass" className="flex items-center justify-between p-3 bg-white/5 rounded-xl group transition-all hover:bg-white/10 border border-white/5">
                <span className="text-[9px] font-bold text-white/60">Unlock Rewards</span>
                <ChevronRight className="w-3.5 h-3.5 text-white/30 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="bg-slate-900/50 border border-white/5 p-6 rounded-[2rem] space-y-4 relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 blur-3xl rounded-full" />
              <h3 className="text-[8px] font-bold uppercase tracking-widest text-white/30">Community Hub</h3>
              <div className="space-y-1 relative z-10">
                <h4 className="text-lg font-bold uppercase leading-none text-white tracking-tight">Active Tournaments</h4>
                <p className="text-[8px] text-primary font-bold uppercase">Join now for big prizes</p>
              </div>
              <Link href="/events" className="w-full h-11 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-[9px] flex items-center justify-center transition-all hover:scale-[1.02] shadow-lg">
                View Tournaments
              </Link>
            </div>
          </div>
        </div>
      </main>
    </SceneContainer>
  );
}