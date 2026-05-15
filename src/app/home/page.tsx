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
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-10">
      <NavBar />
      
      <main className="w-full max-w-6xl mx-auto px-6 py-8 lg:py-16 flex flex-col gap-8">
        
        {/* Top Status Bar */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={data.avatar} alt="Profile" className="w-16 h-16 rounded-2xl border-2 border-primary/20 object-cover shadow-xl" />
              <div className="absolute -bottom-2 -right-2 bg-primary text-[10px] font-black text-black px-2 py-1 rounded-lg border-4 border-background shadow-lg">
                LVL {data.level}
              </div>
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-black text-white leading-none mb-1">{data.username}</h1>
              <p className="text-xs font-bold text-primary uppercase tracking-widest">Master Tier • Rank #42</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-5 py-3 bg-slate-900/50 border border-white/5 rounded-2xl flex flex-col items-end min-w-[120px]">
              <div className="flex items-center gap-2 text-primary font-black text-lg">
                <Coins className="w-4 h-4" />
                <span>{data.coins.toLocaleString()}</span>
              </div>
              <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Total Credits</span>
            </div>
            <div className="px-5 py-3 bg-slate-900/50 border border-white/5 rounded-2xl flex flex-col items-end min-w-[100px]">
              <div className="flex items-center gap-2 text-white font-black text-lg">
                <Ticket className="w-4 h-4 text-white/40" />
                <span>{data.tickets}</span>
              </div>
              <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">Entry Passes</span>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            <section className="relative h-64 lg:h-80 rounded-[3rem] overflow-hidden bg-gradient-to-br from-emerald-600 to-slate-900 p-10 lg:p-14 flex flex-col justify-center group shadow-2xl border border-white/10">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-1000">
                <Trophy className="w-48 h-48 text-white" />
              </div>
              <div className="relative z-10 space-y-5">
                <div className="flex items-center gap-2 px-3 py-1 bg-black/30 backdrop-blur-md rounded-full w-fit border border-white/10">
                  <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                  <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Tournament Live</span>
                </div>
                <h2 className="text-3xl lg:text-5xl font-black text-white uppercase tracking-tighter leading-[0.9] italic">
                  DOMINATE THE<br />LEADERBOARD
                </h2>
                <Link href="/play" className="inline-flex items-center justify-center h-14 px-10 bg-white text-black font-black rounded-2xl transition-all hover:scale-105 active:scale-95 text-xs uppercase tracking-widest shadow-2xl glow-md">
                  Start Training <Play className="w-4 h-4 ml-3 fill-black" />
                </Link>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/30 px-2 italic">Live Feed</h3>
                <div className="bg-slate-900/40 border border-white/5 p-6 rounded-[2.5rem] h-56 overflow-hidden">
                  <NeuralFeed />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/30 px-2 italic">Active Quests</h3>
                <div className="flex flex-col gap-4">
                  {GOALS.map((goal) => (
                    <div key={goal.id} className="bg-slate-900/40 border border-white/5 p-6 rounded-3xl space-y-4 group hover:bg-slate-900/60 transition-all">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-black text-white text-sm uppercase italic tracking-tight">{goal.title}</p>
                          <p className="text-[10px] text-primary font-bold uppercase mt-1">+{goal.reward} XP Available</p>
                        </div>
                        <span className="text-xs font-black text-white/30">{goal.progress}/{goal.total}</span>
                      </div>
                      <Progress value={(goal.progress / goal.total) * 100} className="h-2 bg-white/5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Side Performance Panel */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-slate-900/40 border border-white/5 p-8 rounded-[3rem] space-y-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest mb-1">Season Progression</p>
                  <h4 className="text-2xl font-black italic uppercase text-white tracking-tighter">Level {data.passLevel}</h4>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 glow-sm">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-black text-white/40 uppercase tracking-widest">
                  <span>Knowledge Points</span>
                  <span className="text-primary">{data.passXp} / 1000 XP</span>
                </div>
                <Progress value={data.passXp / 10} className="h-2 bg-white/5" />
              </div>

              <Link href="/pass" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl group transition-all hover:bg-white/10 border border-white/5">
                <span className="text-xs font-bold text-white/60">View Season Rewards</span>
                <ChevronRight className="w-4 h-4 text-white/30 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="bg-slate-900/60 border border-primary/20 p-8 rounded-[3rem] space-y-5 relative overflow-hidden group shadow-2xl">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
              <div className="space-y-1 relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Elite Circuit</p>
                <h4 className="text-2xl font-black uppercase italic leading-none text-white tracking-tighter">ACTIVE<br />TOURNAMENTS</h4>
              </div>
              <Link href="/events" className="w-full h-12 bg-primary text-black rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center transition-all hover:scale-[1.02] shadow-xl glow-sm">
                Join Arena
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </SceneContainer>
  );
}