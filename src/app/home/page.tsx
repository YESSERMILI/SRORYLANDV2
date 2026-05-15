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
    <SceneContainer className="lg:pl-28 pb-32 lg:pb-8">
      <NavBar />
      
      <main className="w-full max-w-5xl mx-auto px-4 py-8 lg:py-12 flex flex-col gap-6">
        
        {/* User Status */}
        <div className="flex items-center justify-between bg-card/40 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={data.avatar} alt="Avatar" className="w-10 h-10 rounded-xl border border-primary/20 object-cover" />
              <div className="absolute -bottom-1 -right-1 bg-primary text-[8px] font-black text-background px-1.5 py-0.5 rounded-md border border-background">
                LVL {data.level}
              </div>
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-tight">{data.username}</h2>
              <p className="text-[8px] text-primary font-bold uppercase tracking-widest">Global Ranking #{data.stats.battles + 42}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1.5 text-primary font-bold text-sm">
                <Coins className="w-3 h-3" />
                <span>{data.coins.toLocaleString()}</span>
              </div>
              <span className="text-[8px] text-white/30 font-bold uppercase tracking-widest">Credits</span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1.5 text-white font-bold text-sm">
                <Ticket className="w-3 h-3 text-white/40" />
                <span>{data.tickets}</span>
              </div>
              <span className="text-[8px] text-white/30 font-bold uppercase tracking-widest">Passes</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="relative h-56 rounded-[2rem] overflow-hidden bg-gradient-to-br from-teal-500 to-blue-600 p-8 flex flex-col justify-center group shadow-2xl">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Zap className="w-32 h-32 text-white" />
              </div>
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2 px-2 py-0.5 bg-black/20 rounded-lg w-fit">
                  <Star className="w-3 h-3 text-white fill-white" />
                  <span className="text-[8px] font-bold text-white uppercase tracking-widest">New Event Live</span>
                </div>
                <h1 className="text-2xl lg:text-3xl font-black text-white uppercase tracking-tighter leading-tight italic">
                  CHALLENGE YOUR<br />LIMITS TODAY
                </h1>
                <Link href="/play" className="inline-flex items-center justify-center h-10 px-6 bg-white text-teal-600 font-bold rounded-xl transition-all hover:scale-105 active:scale-95 text-[10px] uppercase tracking-widest shadow-xl">
                  Play Now <Play className="w-3 h-3 ml-2 fill-teal-600" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="space-y-3">
                <h3 className="text-[9px] font-bold uppercase tracking-widest text-white/30 px-1">Community Feed</h3>
                <div className="bg-card/40 backdrop-blur-xl p-4 rounded-2xl border border-white/5 h-48 overflow-hidden">
                  <NeuralFeed />
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-[9px] font-bold uppercase tracking-widest text-white/30 px-1">Daily Quests</h3>
                <div className="flex flex-col gap-3">
                  {GOALS.map((goal) => (
                    <div key={goal.id} className="bg-card/40 backdrop-blur-xl p-4 rounded-2xl border border-white/5 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-white text-xs uppercase">{goal.title}</p>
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

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-card/40 backdrop-blur-xl p-6 rounded-[2rem] border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[8px] text-white/30 font-bold uppercase tracking-widest">Season Rank</p>
                  <h4 className="text-lg font-black italic uppercase text-white tracking-tighter">Level {data.passLevel}</h4>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-[8px] font-bold text-white/40 uppercase tracking-widest">
                  <span>Experience Points</span>
                  <span className="text-primary">{data.passXp}/1000 XP</span>
                </div>
                <Progress value={data.passXp / 10} className="h-1.5 bg-white/5" />
              </div>

              <Link href="/pass" className="flex items-center justify-between p-3 bg-white/5 rounded-xl group transition-all hover:bg-white/10 border border-white/5">
                <span className="text-[9px] font-bold text-white/60">View Rewards</span>
                <ChevronRight className="w-3.5 h-3.5 text-white/30 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="bg-slate-900/40 border border-white/5 p-6 rounded-[2rem] space-y-4 relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/5 blur-3xl rounded-full" />
              <h3 className="text-[8px] font-bold uppercase tracking-widest text-white/30">Tournaments</h3>
              <div className="space-y-1 relative z-10">
                <h4 className="text-lg font-bold uppercase leading-none text-white tracking-tight">Active Circuits</h4>
                <p className="text-[8px] text-primary font-bold uppercase">Climb the leaderboard</p>
              </div>
              <Link href="/events" className="w-full h-10 bg-primary text-background rounded-xl font-bold uppercase tracking-widest text-[9px] flex items-center justify-center transition-all hover:scale-[1.02] shadow-lg">
                View All
              </Link>
            </div>
          </div>
        </div>
      </main>
    </SceneContainer>
  );
}