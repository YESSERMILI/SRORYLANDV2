"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Trophy, Ticket, ChevronRight, Zap, Play, Star, Activity, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data } = useGameData();

  const STATS = [
    { label: "Accuracy", value: "94%", icon: Activity, color: "text-secondary" },
    { label: "Win Rate", value: "68%", icon: Trophy, color: "text-primary" },
    { label: "Streak", value: "12d", icon: Zap, color: "text-orange-400" },
  ];

  return (
    <SceneContainer className="lg:pl-20 pb-24 lg:pb-0">
      <NavBar />
      
      <main className="w-full max-w-[1600px] mx-auto p-6 lg:p-12 flex flex-col gap-6">
        
        {/* Modular Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 modular-border bg-slate-950/40 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl border border-white/10 p-1 bg-black overflow-hidden shadow-2xl">
                <img src={data.avatar} alt="Profile" className="w-full h-full object-cover rounded-xl" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black uppercase tracking-tight text-white">{data.username}</h1>
                  <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase">Pro</span>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Global Ranking #124</p>
                  <div className="w-1 h-1 rounded-full bg-white/10" />
                  <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Verified Player</p>
                </div>
              </div>
            </div>
            <div className="flex gap-10">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">Credits</span>
                <div className="flex items-center gap-2 text-xl font-black text-white italic">
                   <Coins className="w-4 h-4 text-yellow-500" />
                   <span>{data.coins.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">Passes</span>
                <div className="flex items-center gap-2 text-xl font-black text-white italic">
                   <Ticket className="w-4 h-4 text-primary" />
                   <span>{data.tickets}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 modular-border bg-primary p-8 flex flex-col justify-between group cursor-pointer hover:bg-primary/90 transition-all">
             <div className="flex justify-between items-start">
               <Zap className="w-10 h-10 text-white fill-white/20" />
               <ArrowUpRight className="w-6 h-6 text-white/40 group-hover:text-white transition-colors" />
             </div>
             <div className="space-y-1">
               <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Enter Matchmaking</h2>
               <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Current Multiplier: x2.5 XP</p>
             </div>
             <Link href="/play" className="absolute inset-0 z-20" />
          </div>
        </div>

        {/* Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Activity */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STATS.map((stat, i) => (
                <div key={i} className="modular-border bg-slate-950/40 p-6 flex flex-col gap-4">
                  <stat.icon className={cn("w-6 h-6", stat.color)} />
                  <div>
                    <p className="text-2xl font-black text-white">{stat.value}</p>
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="modular-border bg-slate-950/20 p-8 flex-1 min-h-[400px]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/40 italic">Global Intelligence Feed</h3>
                <div className="flex gap-1">
                   <div className="w-2 h-0.5 bg-primary" />
                   <div className="w-4 h-0.5 bg-white/10" />
                </div>
              </div>
              <NeuralFeed />
            </div>
          </div>

          {/* Sidebar Modules */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="modular-border bg-slate-950/40 p-8 space-y-8">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-black uppercase tracking-widest text-primary">Season Pass</h4>
                <span className="text-[10px] font-bold text-white/20 italic">LVL {data.passLevel}</span>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-bold text-white/40 uppercase">
                  <span>Progress</span>
                  <span className="text-white">{data.passXp} / 1000 XP</span>
                </div>
                <Progress value={data.passXp / 10} className="h-1 bg-white/5" />
              </div>
              <Link href="/pass" className="flex items-center justify-between p-4 bg-white/5 rounded border border-white/5 group hover:bg-white/10 transition-all">
                <span className="text-[10px] font-black uppercase text-white/60">View Rewards</span>
                <ChevronRight className="w-4 h-4 text-white/20 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="modular-border bg-secondary/10 p-8 space-y-6">
               <div className="space-y-1">
                 <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.3em]">Special Event</p>
                 <h4 className="text-2xl font-black uppercase italic text-white tracking-tighter">Cyber Grand Prix</h4>
               </div>
               <p className="text-xs text-white/40 font-medium leading-relaxed">Join the high-stakes knowledge race. Prize pool: 15,000 Credits.</p>
               <Link href="/events" className="block w-full py-4 bg-secondary text-slate-950 font-black text-[10px] uppercase tracking-widest text-center rounded hover:scale-[1.02] transition-all">
                  Access Protocol
               </Link>
            </div>
          </div>

        </div>
      </main>
    </SceneContainer>
  );
}
