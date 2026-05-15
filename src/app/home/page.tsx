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
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-slate-50">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Profile Snapshot - Clean Header */}
        <div className="lg:col-span-12 flex items-center justify-between bg-slate-200/50 backdrop-blur-xl p-8 rounded-[2.5rem] modern-shadow border border-white/20">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img src={data.avatar} alt="Avatar" className="w-16 h-16 rounded-full border-4 border-white object-cover shadow-sm" />
              <div className="absolute -bottom-1 -right-1 bg-primary text-[10px] font-black px-2 py-0.5 rounded-full shadow-md border-2 border-white">
                LVL {data.level}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">{data.username}</h2>
              <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest">Master Division</p>
            </div>
          </div>

          <div className="flex items-center gap-10">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-primary font-black text-xl">
                <Coins className="w-5 h-5 fill-primary/20" />
                <span>{data.coins.toLocaleString()}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Coins</span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-slate-700 font-black text-xl">
                <Ticket className="w-5 h-5 fill-slate-700/10" />
                <span>{data.tickets}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Tickets</span>
            </div>
          </div>
        </div>

        {/* Hero Section - The Yellow Card */}
        <div className="lg:col-span-8 space-y-10">
          <div className="relative h-72 lg:h-80 rounded-[3rem] overflow-hidden bg-primary p-12 flex flex-col justify-center group shadow-2xl shadow-primary/20">
            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Zap className="w-64 h-64 text-black" />
            </div>
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-2 px-4 py-1.5 bg-black/10 rounded-full w-fit">
                <Star className="w-4 h-4 text-black fill-black" />
                <span className="text-[11px] font-black text-black uppercase tracking-widest">Daily Goal</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-black text-black uppercase tracking-tighter leading-none italic">
                Improve your score<br />every day
              </h1>
              <Link href="/play" className="inline-flex items-center justify-center h-14 px-10 bg-black text-primary font-black rounded-2xl transition-all hover:scale-105 active:scale-95 text-xs uppercase italic tracking-widest shadow-xl">
                Play Now <Play className="w-4 h-4 ml-3 fill-primary" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="space-y-4">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 px-4 italic">Recent Activity</h3>
              <div className="bg-slate-200/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/20 h-72 overflow-hidden shadow-sm">
                <NeuralFeed />
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 px-4 italic">Current Tasks</h3>
              <div className="flex flex-col gap-4">
                {GOALS.map((goal) => (
                  <div key={goal.id} className="bg-slate-200/50 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/20 space-y-4 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-black text-slate-800 text-lg">{goal.title}</p>
                        <p className="text-[11px] text-primary font-black uppercase tracking-widest">+{goal.reward} XP</p>
                      </div>
                      <span className="text-xs text-slate-400 font-bold">{goal.progress}/{goal.total}</span>
                    </div>
                    <Progress value={(goal.progress / goal.total) * 100} className="h-2 bg-slate-300/50" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Sidebar Info - Progression */}
        <div className="lg:col-span-4 space-y-10">
          <div className="bg-slate-200/50 backdrop-blur-xl p-10 rounded-[3rem] border border-white/20 space-y-8 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-400 font-black uppercase tracking-widest">Mastery Level</p>
                <h4 className="text-3xl font-black italic uppercase text-slate-800">Rank {data.passLevel}</h4>
              </div>
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">
                <span>XP Progress</span>
                <span className="text-primary">{data.passXp}/1000 XP</span>
              </div>
              <Progress value={data.passXp / 10} className="h-3 bg-slate-300/50" />
            </div>

            <Link href="/pass" className="flex items-center justify-between p-5 bg-white rounded-2xl group transition-all hover:bg-slate-50 shadow-sm border border-slate-100">
              <span className="text-xs font-bold text-slate-600">View Rewards</span>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="bg-slate-800 p-10 rounded-[3rem] space-y-8 relative overflow-hidden group shadow-2xl">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
            <h3 className="text-[11px] font-black uppercase tracking-widest text-white/30 italic">Active Event</h3>
            <div className="space-y-2 relative z-10">
              <h4 className="text-2xl font-black italic uppercase leading-none text-white tracking-tight">Global Grand Slam</h4>
              <p className="text-[11px] text-primary font-black uppercase tracking-widest">Ends in 2 days</p>
            </div>
            <Link href="/events" className="w-full h-14 bg-white text-black rounded-2xl font-black uppercase italic tracking-widest text-[11px] flex items-center justify-center transition-all hover:scale-[1.02] shadow-xl relative z-10">
              Join Tournament
            </Link>
          </div>
        </div>
      </main>
    </SceneContainer>
  );
}