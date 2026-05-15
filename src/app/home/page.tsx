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
    { id: 2, title: "Quick Learner", progress: 1, total: 2, reward: 150 },
  ];

  return (
    <SceneContainer className="lg:pl-32 pb-24 lg:pb-0 dark">
      <NavBar />
      
      <main className="w-full max-w-6xl mx-auto px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Profile Snapshot */}
        <div className="lg:col-span-12 flex items-center justify-between bg-card/40 backdrop-blur-xl border border-white/5 p-6 rounded-3xl">
          <div className="flex items-center gap-4">
            <img src={data.avatar} alt="Avatar" className="w-14 h-14 rounded-full border-2 border-primary object-cover" />
            <div>
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Level {data.level}</p>
              <h2 className="text-xl font-black tracking-tight">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-primary font-black">
                <Coins className="w-4 h-4" />
                <span>{data.coins.toLocaleString()}</span>
              </div>
              <span className="text-[10px] text-white/20 font-bold uppercase">Coins</span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-white font-black">
                <Ticket className="w-4 h-4" />
                <span>{data.tickets}</span>
              </div>
              <span className="text-[10px] text-white/20 font-bold uppercase">Tickets</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="lg:col-span-8 space-y-8">
          <div className="relative h-64 lg:h-72 rounded-[2.5rem] overflow-hidden bg-primary p-8 flex flex-col justify-end group shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Zap className="w-48 h-48 text-black" />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-black/20 rounded-full w-fit">
                <Star className="w-3.5 h-3.5 text-black fill-black" />
                <span className="text-[10px] font-bold text-black uppercase tracking-wider">Daily Goal</span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-black text-black uppercase tracking-tighter leading-tight italic">Improve your score<br />every day</h1>
              <Link href="/play" className="inline-flex items-center justify-center h-12 px-8 bg-black text-primary font-black rounded-xl transition-all hover:scale-105 active:scale-95 text-xs uppercase italic tracking-widest">
                Play Now <Play className="w-4 h-4 ml-2 fill-primary" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2 italic">Live Feed</h3>
              <div className="bg-card/40 backdrop-blur-xl p-4 rounded-3xl border border-white/5 h-64 overflow-hidden">
                <NeuralFeed />
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2 italic">Current Tasks</h3>
              <div className="flex flex-col gap-3">
                {GOALS.map((goal) => (
                  <div key={goal.id} className="bg-card/40 backdrop-blur-xl p-5 rounded-3xl border border-white/5 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-sm">{goal.title}</p>
                        <p className="text-[9px] text-primary font-bold uppercase">+{goal.reward} XP</p>
                      </div>
                      <span className="text-[10px] text-white/40 font-bold">{goal.progress}/{goal.total}</span>
                    </div>
                    <Progress value={(goal.progress / goal.total) * 100} className="h-1.5" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-card/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/5 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Mastery Level</p>
                <h4 className="text-2xl font-black italic uppercase">Rank {data.passLevel}</h4>
              </div>
              <Trophy className="w-10 h-10 text-primary drop-shadow-xl" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase">
                <span>Progress</span>
                <span className="text-primary">{data.passXp}/1000 XP</span>
              </div>
              <Progress value={data.passXp / 10} className="h-2" />
            </div>

            <Link href="/pass" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl group transition-all hover:bg-white/10">
              <span className="text-xs font-bold text-white/60">View Rewards</span>
              <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="bg-slate-900/40 border border-white/5 p-6 rounded-[2.5rem] space-y-6 relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 blur-[50px] rounded-full group-hover:scale-150 transition-transform duration-700" />
            <h3 className="text-[10px] font-black uppercase tracking-widest text-white/20">Active Event</h3>
            <div className="space-y-1">
              <h4 className="text-xl font-bold italic uppercase leading-none">Global Grand Slam</h4>
              <p className="text-[10px] text-primary font-bold uppercase">Ends in 2 days</p>
            </div>
            <Link href="/events" className="w-full h-12 bg-white text-black rounded-xl font-black uppercase italic tracking-widest text-[10px] flex items-center justify-center transition-all hover:scale-[1.02]">
              Join Tournament
            </Link>
          </div>
        </div>
      </main>
    </SceneContainer>
  );
}