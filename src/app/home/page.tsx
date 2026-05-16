"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Trophy, Ticket, ChevronRight, Zap, ArrowUpRight, Activity, Cpu } from "lucide-react";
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
    <SceneContainer className="lg:pt-16 pb-24 lg:pb-0">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto p-4 lg:p-10 flex flex-col gap-6">
        
        {/* Profile Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          <div className="lg:col-span-8 modular-border bg-slate-900/60 p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 lg:w-20 lg:h-20 modular-border p-1 bg-black overflow-hidden">
                <img src={data.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl lg:text-3xl font-black uppercase tracking-tight text-white">{data.username}</h1>
                  <span className="px-2 py-0.5 border border-primary text-primary text-[8px] font-bold uppercase">PRO</span>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest italic">Rank #124</p>
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  <p className="text-[9px] font-bold text-secondary uppercase tracking-widest italic">Verified Node</p>
                </div>
              </div>
            </div>
            <div className="flex gap-8">
              <div className="flex flex-col items-end">
                <span className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">Credits</span>
                <div className="flex items-center gap-2 text-xl font-black text-white italic">
                   <Coins className="w-4 h-4 text-yellow-500" />
                   <span>{data.coins.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">Tickets</span>
                <div className="flex items-center gap-2 text-xl font-black text-white italic">
                   <Ticket className="w-4 h-4 text-primary" />
                   <span>{data.tickets}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 modular-border bg-primary p-6 lg:p-8 flex flex-col justify-between group cursor-pointer hover:bg-primary/90 transition-all relative">
             <div className="flex justify-between items-start">
               <Cpu className="w-8 h-8 text-black" />
               <ArrowUpRight className="w-5 h-5 text-black/40 group-hover:text-black transition-colors" />
             </div>
             <div className="space-y-1 text-black">
               <h2 className="text-xl font-black uppercase italic tracking-tighter">Enter Arena</h2>
               <p className="text-[8px] font-black opacity-60 uppercase tracking-widest">Active Multiplier: x2.5 XP</p>
             </div>
             <Link href="/play" className="absolute inset-0 z-20" />
          </div>
        </div>

        {/* Stats and Feed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {STATS.map((stat, i) => (
                <div key={i} className="modular-border bg-slate-900/40 p-5 flex flex-col gap-3">
                  <stat.icon className={cn("w-5 h-5", stat.color)} />
                  <div>
                    <p className="text-xl font-black text-white italic">{stat.value}</p>
                    <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="modular-border bg-slate-900/20 p-6 flex-1 min-h-[300px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 italic">Activity Feed</h3>
                <div className="flex gap-1">
                   <div className="w-2 h-0.5 bg-primary" />
                   <div className="w-4 h-0.5 bg-white/10" />
                </div>
              </div>
              <NeuralFeed />
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="modular-border bg-slate-900/60 p-6 space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Season Pass</h4>
                <span className="text-[9px] font-black text-white/40 italic">LVL {data.passLevel}</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[8px] font-black text-white/40 uppercase tracking-widest">
                  <span>Progress</span>
                  <span className="text-white">{data.passXp} / 1000 XP</span>
                </div>
                <Progress value={data.passXp / 10} className="h-1 bg-white/10" />
              </div>
              <Link href="/pass" className="flex items-center justify-between p-3 modular-border bg-white/5 group hover:bg-white/10 transition-all">
                <span className="text-[9px] font-black uppercase text-white/60">View Rewards</span>
                <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="modular-border border-secondary/20 bg-secondary/5 p-6 space-y-4">
               <div className="space-y-1">
                 <p className="text-[8px] font-black text-secondary uppercase tracking-[0.3em]">Special Event</p>
                 <h4 className="text-lg font-black uppercase italic text-white tracking-tighter">Grand Prix Circuit</h4>
               </div>
               <p className="text-[10px] text-white/40 font-medium leading-relaxed uppercase">Join the speed knowledge race. Prize pool: 15,000 Credits.</p>
               <Link href="/events" className="block w-full py-3 bg-secondary text-slate-950 font-black text-[9px] uppercase tracking-widest text-center hover:scale-[1.02] transition-all italic">
                  Join Protocol
               </Link>
            </div>
          </div>
        </div>
      </main>
    </SceneContainer>
  );
}