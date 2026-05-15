
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Trophy, Ticket, ChevronRight, Zap, Grid3X3, Target, Brain, ArrowUpRight, Activity } from "lucide-react";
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
      <div className="flex-1 flex flex-col lg:pl-28 w-full min-h-screen pb-28 lg:pb-8">
        
        <header className="p-4 lg:p-8 flex items-center justify-between w-full max-w-7xl mx-auto z-20">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="w-12 h-12 p-0.5 bg-black border border-white/10 group-hover:border-primary transition-all rounded-lg overflow-hidden">
                <img src={data.avatar} alt="Profile" className="w-full h-full object-cover rounded-md" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-primary text-black text-[9px] font-black px-1.5 py-0.5 shadow-xl rounded-sm">
                {data.level}
              </div>
            </Link>
            <div className="hidden sm:block">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] mb-0.5">OPERATIVE</p>
              <h2 className="text-xl font-black tracking-tighter text-white italic uppercase leading-none">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-3 py-1.5 bg-black border border-white/10 rounded-lg">
                <Coins className="w-3 h-3 text-primary" />
                <span className="text-xs font-black text-white">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 bg-black border border-white/10 rounded-lg">
                <Ticket className="w-3 h-3 text-white/40" />
                <span className="text-xs font-black text-white">{data.tickets}</span>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 py-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Refined Tactical Hero Panel */}
            <div className="hud-panel-solid p-8 lg:p-12 tactical-border rounded-xl group min-h-[300px] lg:min-h-[380px] flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              
              <div className="relative z-10 space-y-6 max-w-lg">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-md">
                    <Activity className="w-3 h-3 text-primary" />
                    <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">MISSION_ACTIVE</span>
                  </div>
                  <h1 className="text-4xl lg:text-7xl font-black uppercase tracking-tighter italic leading-[0.85] text-white">
                    INTEL <br/><span className="text-primary">EXTRACTION</span>
                  </h1>
                  <p className="text-xs lg:text-base text-white/50 font-medium uppercase tracking-tight max-w-sm">Sync with the neural network to retrieve data and claim elite clearance.</p>
                </div>
                
                <Link href="/play" className="inline-flex items-center justify-center h-16 px-10 bg-primary text-black font-black uppercase italic tracking-[0.1em] hover:scale-105 hover:bg-white transition-all shadow-[0_0_40px_rgba(16,185,129,0.2)] rounded-sm text-sm">
                   INITIATE_ARENA <ArrowUpRight className="w-5 h-5 ml-3" />
                </Link>
              </div>

              <div className="absolute bottom-8 right-8 z-10 hidden lg:block">
                 <div className="w-40 h-40 border border-white/5 flex items-center justify-center bg-black/40 relative group-hover:border-primary/20 transition-all rounded-2xl">
                    <Brain className="w-20 h-20 text-white/5" />
                    <div className="absolute top-3 right-3 text-[8px] font-black text-white/10 uppercase italic">NEURAL_LINK</div>
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-3">
                  <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 ml-1 flex items-center gap-2">
                     <Grid3X3 className="w-3.5 h-3.5 text-primary" /> LIVE_FEED
                  </h3>
                  <div className="hud-panel-solid p-6 rounded-xl h-[280px] overflow-hidden">
                     <NeuralFeed />
                  </div>
               </div>

               <div className="space-y-3">
                  <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 ml-1 flex items-center gap-2">
                     <Target className="w-3.5 h-3.5 text-primary" /> OBJECTIVES
                  </h3>
                  <div className="flex flex-col gap-3">
                     {GOALS.map((goal) => (
                       <div key={goal.id} className="hud-panel-solid p-5 rounded-xl space-y-4 hover:border-primary/30 transition-all">
                          <div className="flex justify-between items-start">
                             <div className="space-y-0.5">
                               <p className="font-black italic uppercase text-lg text-white leading-none">{goal.title}</p>
                               <p className="text-[9px] text-primary font-black uppercase tracking-widest">+{goal.reward} CREDITS</p>
                             </div>
                             <div className="text-xs font-black text-white/40 italic">0{goal.progress}/0{goal.total}</div>
                          </div>
                          <SegmentedProgress value={(goal.progress / goal.total) * 100} segments={12} className="h-1.5" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
             <div className="hud-panel-solid p-6 lg:p-8 rounded-xl space-y-8 tactical-border">
                <div className="flex items-center justify-between">
                   <div className="space-y-0.5">
                      <span className="text-[8px] font-black text-primary uppercase tracking-[0.3em]">PASS_STATUS</span>
                      <h4 className="text-3xl font-black italic text-white uppercase tracking-tighter">LVL {data.passLevel}</h4>
                   </div>
                   <div className="w-12 h-12 border border-primary/20 flex items-center justify-center bg-primary/5 rounded-lg">
                      <Zap className="w-6 h-6 text-primary" />
                   </div>
                </div>

                <div className="space-y-3">
                   <div className="flex justify-between text-[9px] font-black uppercase text-white/30">
                      <span>XP_PROGRESS</span>
                      <span className="text-primary">{data.passXp}/1000 XP</span>
                   </div>
                   <SegmentedProgress value={data.passXp / 10} segments={15} className="h-2" />
                </div>

                <Link href="/pass" className="flex items-center justify-between p-4 bg-black border border-white/5 hover:border-primary/40 transition-all group rounded-lg">
                   <div className="flex items-center gap-3">
                      <Trophy className="w-4 h-4 text-primary" />
                      <span className="text-[9px] font-black uppercase text-white/40 group-hover:text-white tracking-[0.1em]">ACCESS_REWARDS</span>
                   </div>
                   <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-white transition-transform group-hover:translate-x-1" />
                </Link>
             </div>

             <div className="hud-panel-solid p-6 lg:p-8 rounded-xl space-y-6">
                <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 flex items-center gap-2">
                   <Target className="w-3.5 h-3.5 text-primary" /> CIRCUITS
                </h3>
                <div className="space-y-3">
                   <div className="p-4 bg-black border border-white/5 space-y-2 group cursor-pointer hover:border-primary/40 transition-all rounded-lg relative">
                      <div className="absolute top-2 right-2 w-1 h-1 bg-primary animate-pulse rounded-full" />
                      <p className="text-xl font-black italic text-white uppercase tracking-tight">GLOBAL_GRAND_SLAM</p>
                      <div className="flex items-center justify-between">
                         <span className="text-[8px] font-black text-white/20 uppercase italic tracking-widest">T-MINUS 2D</span>
                         <span className="text-[10px] font-black text-primary uppercase flex items-center gap-1.5 italic">03 <Ticket className="w-3.5 h-3.5" /></span>
                      </div>
                   </div>
                   <Link href="/events" className="w-full h-12 border border-primary/20 text-primary text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-primary/5 transition-all italic rounded-lg">
                      VIEW_ALL_CIRCUITS <ChevronRight className="w-3.5 h-3.5" />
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
