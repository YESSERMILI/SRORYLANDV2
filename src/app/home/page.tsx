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
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto px-6 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Header - Compact & Professional */}
        <div className="lg:col-span-12 flex items-center justify-between bg-slate-900 border border-white/5 p-6 rounded-[2rem] shadow-xl">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={data.avatar} alt="Avatar" className="w-14 h-14 rounded-full border-2 border-primary/50 object-cover" />
              <div className="absolute -bottom-1 -right-1 bg-primary text-[9px] font-black text-black px-2 py-0.5 rounded-full border-2 border-slate-900">
                LVL {data.level}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-black italic uppercase tracking-tight text-white">{data.username}</h2>
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest opacity-80">Master Operative</p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-primary font-black text-lg italic">
                <Coins className="w-4 h-4 fill-primary/20" />
                <span>{data.coins.toLocaleString()}</span>
              </div>
              <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest">Coins</span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-white font-black text-lg italic">
                <Ticket className="w-4 h-4 text-primary/40" />
                <span>{data.tickets}</span>
              </div>
              <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest">Tickets</span>
            </div>
          </div>
        </div>

        {/* Hero Banner - High Impact but Balanced */}
        <div className="lg:col-span-8 space-y-8">
          <div className="relative h-64 lg:h-72 rounded-[2.5rem] overflow-hidden bg-primary p-10 flex flex-col justify-center group shadow-2xl shadow-primary/10">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Zap className="w-48 h-48 text-black" />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-black/10 rounded-full w-fit">
                <Star className="w-3.5 h-3.5 text-black fill-black" />
                <span className="text-[9px] font-black text-black uppercase tracking-widest">Special Event</span>
              </div>
              <h1 className="text-3xl lg:text-5xl font-black text-black uppercase tracking-tighter leading-none italic">
                READY TO<br />TEST YOUR IQ?
              </h1>
              <Link href="/play" className="inline-flex items-center justify-center h-12 px-10 bg-black text-primary font-black rounded-xl transition-all hover:scale-105 active:scale-95 text-[10px] uppercase italic tracking-widest shadow-xl">
                Play Now <Play className="w-3.5 h-3.5 ml-2 fill-primary" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2 italic">Live Activity</h3>
              <div className="bg-slate-900 border border-white/5 p-6 rounded-[2rem] h-60 overflow-hidden">
                <NeuralFeed />
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-2 italic">Current Tasks</h3>
              <div className="flex flex-col gap-4">
                {GOALS.map((goal) => (
                  <div key={goal.id} className="bg-slate-900 border border-white/5 p-6 rounded-[2rem] space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-black text-white italic text-base uppercase tracking-tight">{goal.title}</p>
                        <p className="text-[9px] text-primary font-black uppercase tracking-widest">+{goal.reward} XP</p>
                      </div>
                      <span className="text-[10px] text-white/40 font-bold">{goal.progress}/{goal.total}</span>
                    </div>
                    <Progress value={(goal.progress / goal.total) * 100} className="h-1.5 bg-white/5" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-slate-900 border border-white/5 p-8 rounded-[2.5rem] space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] text-white/30 font-black uppercase tracking-widest">Current Tier</p>
                <h4 className="text-2xl font-black italic uppercase text-white tracking-tighter">Rank {data.passLevel}</h4>
              </div>
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-[9px] font-black text-white/40 uppercase tracking-widest">
                <span>XP Goal</span>
                <span className="text-primary">{data.passXp}/1000 XP</span>
              </div>
              <Progress value={data.passXp / 10} className="h-2 bg-white/5" />
            </div>

            <Link href="/pass" className="flex items-center justify-between p-4 bg-white/5 rounded-xl group transition-all hover:bg-white/10 border border-white/10">
              <span className="text-[10px] font-bold text-white/60">View All Rewards</span>
              <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="bg-slate-800 p-8 rounded-[2.5rem] space-y-6 relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
            <h3 className="text-[9px] font-black uppercase tracking-widest text-white/40 italic">Global Event</h3>
            <div className="space-y-1 relative z-10">
              <h4 className="text-xl font-black italic uppercase leading-none text-white tracking-tighter">Grand Slam Tournament</h4>
              <p className="text-[9px] text-primary font-black uppercase tracking-widest">2 Days Left</p>
            </div>
            <Link href="/events" className="w-full h-12 bg-primary text-black rounded-xl font-black uppercase italic tracking-widest text-[10px] flex items-center justify-center transition-all hover:scale-[1.02] shadow-xl">
              Join Tournament
            </Link>
          </div>
        </div>
      </main>
    </SceneContainer>
  );
}