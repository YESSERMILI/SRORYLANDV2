"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Play, Trophy, Ticket, ChevronRight, Star, Target, Zap, Activity, Grid3X3, Brain, ArrowUpRight } from "lucide-react";
import Image from "image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { NeuralFeed } from "@/components/game/NeuralFeed";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "CORE_SYNCHRON", progress: 3, total: 5, reward: 250 },
    { id: 2, title: "DATA_EXTRACTION", progress: 1, total: 2, reward: 150 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-32 w-full min-h-screen pb-32 lg:pb-12">
        
        <header className="p-4 lg:p-8 flex items-center justify-between w-full max-w-7xl mx-auto z-20">
          <div className="flex items-center gap-6">
            <Link href="/profile" className="relative group">
              <div className="w-14 h-14 p-1 bg-white/5 border border-white/10 group-hover:border-primary transition-all">
                <img src={data.avatar} alt="Profile" width={56} height={56} className="object-cover" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-primary text-black text-[10px] font-black px-2 py-0.5 shadow-xl">
                {data.level}
              </div>
            </Link>
            <div className="hidden md:block">
              <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em] mb-1">OPERATIVE_ID</p>
              <h2 className="text-2xl font-black tracking-tighter text-white italic uppercase leading-none">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex flex-col items-end">
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-2 px-3 py-1.5 bg-black/40 border border-white/5">
                      <Coins className="w-3.5 h-3.5 text-primary" />
                      <span className="text-xs font-black">{data.coins.toLocaleString()}</span>
                   </div>
                   <div className="flex items-center gap-2 px-3 py-1.5 bg-black/40 border border-white/5">
                      <Ticket className="w-3.5 h-3.5 text-white/40" />
                      <span className="text-xs font-black">{data.tickets}</span>
                   </div>
                </div>
                <div className="text-[8px] font-black text-primary uppercase tracking-widest mt-1.5 animate-pulse">SYSTEM_ACTIVE</div>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 py-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* High-Impact Kinetic Hero */}
            <div className="p-8 lg:p-14 border border-white/5 bg-black/40 relative overflow-hidden group min-h-[400px] flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              
              <div className="relative z-10 space-y-10 max-w-xl">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20">
                    <Activity className="w-3.5 h-3.5 text-primary" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">SEASON_01_COMMAND</span>
                  </div>
                  <h1 className="text-5xl lg:text-8xl font-black uppercase tracking-tighter italic leading-[0.85] text-white">
                    SYSTEM <br/><span className="text-primary">OVERRIDE</span>
                  </h1>
                  <p className="text-sm lg:text-lg text-white/40 font-medium leading-relaxed uppercase tracking-tight max-w-md">Extract high-value knowledge from the global intelligence network and secure elite rewards.</p>
                </div>
                
                <Link href="/play" className="inline-flex items-center justify-center h-16 px-12 bg-primary text-black font-black uppercase italic tracking-widest hover:scale-105 hover:bg-white transition-all group overflow-hidden relative shadow-[0_0_40px_rgba(255,102,0,0.2)]">
                   INITIATE_SESSION <ArrowUpRight className="w-5 h-5 ml-3" />
                </Link>
              </div>

              <div className="absolute bottom-10 right-10 z-10 hidden lg:block">
                 <div className="w-48 h-48 border border-white/5 flex items-center justify-center bg-white/[0.02] relative group-hover:border-primary/20 transition-all">
                    <Brain className="w-24 h-24 text-white/5" />
                    <div className="absolute top-2 right-2 text-[8px] font-black text-white/10 uppercase italic">NEURAL_SCAN</div>
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
               <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 ml-1 flex items-center gap-2">
                     <Grid3X3 className="w-4 h-4 text-primary" /> LIVE_FEED
                  </h3>
                  <div className="border border-white/5 p-6 h-[300px] overflow-hidden bg-black/20">
                     <NeuralFeed />
                  </div>
               </div>

               <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 ml-1 flex items-center gap-2">
                     <Target className="w-4 h-4 text-primary" /> PRIMARY_OBJECTIVES
                  </h3>
                  <div className="flex flex-col gap-4">
                     {GOALS.map((goal) => (
                       <div key={goal.id} className="p-6 border border-white/5 bg-black/20 space-y-4 group hover:border-white/10 transition-all">
                          <div className="flex justify-between items-start">
                             <div className="space-y-1">
                               <p className="font-black italic uppercase text-lg text-white leading-none">{goal.title}</p>
                               <p className="text-[10px] text-primary font-black uppercase tracking-widest">+{goal.reward} CREDITS</p>
                             </div>
                             <div className="text-[11px] font-black text-white/40 italic">0{goal.progress}/0{goal.total}</div>
                          </div>
                          <SegmentedProgress value={(goal.progress / goal.total) * 100} segments={15} className="h-1.5" colorClassName="bg-primary" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-10">
             <div className="p-8 border border-white/5 bg-black/40 space-y-10 relative overflow-hidden">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em]">COMMAND_PASS</span>
                      <h4 className="text-3xl font-black italic text-white uppercase tracking-tighter">LVL {data.passLevel}</h4>
                   </div>
                   <div className="w-14 h-14 border border-white/10 flex items-center justify-center bg-primary/10">
                      <Zap className="w-7 h-7 text-primary" />
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between text-[9px] font-black uppercase text-white/20">
                      <span>SYNC_PROGRESSION</span>
                      <span className="text-primary">{data.passXp}/1000 XP</span>
                   </div>
                   <SegmentedProgress value={data.passXp / 10} segments={20} className="h-2" colorClassName="bg-primary" />
                </div>

                <Link href="/pass" className="flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all group">
                   <div className="flex items-center gap-3">
                      <Trophy className="w-4 h-4 text-primary" />
                      <span className="text-[10px] font-black uppercase text-white/40 group-hover:text-white tracking-widest">CLAIM_REWARDS</span>
                   </div>
                   <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-white" />
                </Link>
             </div>

             <div className="p-8 border border-white/5 bg-black/40 space-y-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 flex items-center gap-2">
                   <Target className="w-4 h-4 text-primary" /> CIRCUIT_ACCESS
                </h3>
                <div className="space-y-4">
                   <div className="p-6 bg-white/[0.01] border border-white/5 space-y-3 group cursor-pointer hover:border-primary/40 transition-all relative">
                      <div className="absolute top-2 right-2 w-1 h-1 bg-primary animate-pulse" />
                      <p className="text-xl font-black italic text-white uppercase tracking-tight">GLOBAL_GRAND_SLAM</p>
                      <div className="flex items-center justify-between">
                         <span className="text-[9px] font-black text-white/20 uppercase italic tracking-widest">T-MINUS 2D 04H</span>
                         <span className="text-[10px] font-black text-primary uppercase flex items-center gap-2 italic">03 <Ticket className="w-3.5 h-3.5" /></span>
                      </div>
                   </div>
                   <Link href="/events" className="w-full py-4 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary/5 transition-all italic">
                      ACCESS_ALL_PROTOCOLS <ChevronRight className="w-4 h-4" />
                   </Link>
                </div>
             </div>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}