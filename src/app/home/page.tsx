"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Play, Trophy, Ticket, ChevronRight, Star, Target, Zap, Activity, Grid3X3, Brain, ArrowUpRight } from "lucide-react";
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
        
        <header className="p-4 lg:p-10 flex items-center justify-between w-full max-w-7xl mx-auto z-20">
          <div className="flex items-center gap-6">
            <Link href="/profile" className="relative group">
              <div className="w-14 h-14 p-1 bg-black border border-white/10 group-hover:border-primary transition-all rounded-lg overflow-hidden">
                <img src={data.avatar} alt="Profile" className="w-full h-full object-cover rounded-md" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-primary text-black text-[10px] font-black px-2 py-0.5 shadow-xl rounded-sm">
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
                   <div className="flex items-center gap-2 px-4 py-2 bg-black border border-white/10 rounded-lg shadow-inner">
                      <Coins className="w-3.5 h-3.5 text-primary" />
                      <span className="text-sm font-black text-white">{data.coins.toLocaleString()}</span>
                   </div>
                   <div className="flex items-center gap-2 px-4 py-2 bg-black border border-white/10 rounded-lg shadow-inner">
                      <Ticket className="w-3.5 h-3.5 text-white/40" />
                      <span className="text-sm font-black text-white">{data.tickets}</span>
                   </div>
                </div>
                <div className="text-[8px] font-black text-primary uppercase tracking-widest mt-2 animate-pulse">SYSTEM_ONLINE_0X44</div>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 py-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Tactical Hero Panel */}
            <div className="hud-panel-solid p-8 lg:p-16 tactical-border rounded-2xl group min-h-[450px] flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              
              <div className="relative z-10 space-y-10 max-w-xl">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-md">
                    <Activity className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">MISSION_PROTOCOL_ACTIVE</span>
                  </div>
                  <h1 className="text-6xl lg:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-white">
                    INTEL <br/><span className="text-primary">EXTRACTION</span>
                  </h1>
                  <p className="text-sm lg:text-lg text-white/50 font-medium leading-relaxed uppercase tracking-tight max-w-md">Sync with the neural network to retrieve high-value data and claim elite clearance rewards.</p>
                </div>
                
                <Link href="/play" className="inline-flex items-center justify-center h-20 px-14 bg-primary text-black font-black uppercase italic tracking-[0.2em] hover:scale-105 hover:bg-white transition-all shadow-[0_0_50px_rgba(16,185,129,0.25)] rounded-sm">
                   INITIATE_ARENA <ArrowUpRight className="w-6 h-6 ml-4" />
                </Link>
              </div>

              <div className="absolute bottom-12 right-12 z-10 hidden lg:block">
                 <div className="w-56 h-56 border border-white/5 flex items-center justify-center bg-black/40 relative group-hover:border-primary/20 transition-all rounded-3xl">
                    <Brain className="w-28 h-28 text-white/5" />
                    <div className="absolute top-4 right-4 text-[9px] font-black text-white/10 uppercase italic">NEURAL_LINK_01</div>
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 ml-2 flex items-center gap-3">
                     <Grid3X3 className="w-4 h-4 text-primary" /> LIVE_NETWORK_FEED
                  </h3>
                  <div className="hud-panel-solid p-8 rounded-2xl h-[350px] overflow-hidden">
                     <NeuralFeed />
                  </div>
               </div>

               <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 ml-2 flex items-center gap-3">
                     <Target className="w-4 h-4 text-primary" /> PRIMARY_OBJECTIVES
                  </h3>
                  <div className="flex flex-col gap-4">
                     {GOALS.map((goal) => (
                       <div key={goal.id} className="hud-panel-solid p-6 rounded-2xl space-y-5 hover:border-primary/30 transition-all cursor-default">
                          <div className="flex justify-between items-start">
                             <div className="space-y-1">
                               <p className="font-black italic uppercase text-xl text-white leading-none">{goal.title}</p>
                               <p className="text-[10px] text-primary font-black uppercase tracking-widest">EXTRACT: +{goal.reward} CREDITS</p>
                             </div>
                             <div className="text-sm font-black text-white/40 italic">0{goal.progress} / 0{goal.total}</div>
                          </div>
                          <SegmentedProgress value={(goal.progress / goal.total) * 100} segments={15} className="h-2" colorClassName="bg-primary" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-10">
             <div className="hud-panel-solid p-8 rounded-2xl space-y-10 tactical-border">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em]">ELITE_PASS_STATUS</span>
                      <h4 className="text-4xl font-black italic text-white uppercase tracking-tighter">LVL {data.passLevel}</h4>
                   </div>
                   <div className="w-16 h-16 border border-primary/20 flex items-center justify-center bg-primary/5 rounded-xl">
                      <Zap className="w-8 h-8 text-primary shadow-primary" />
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between text-[10px] font-black uppercase text-white/30">
                      <span>XP_PROGRESSION</span>
                      <span className="text-primary">{data.passXp} / 1000 XP</span>
                   </div>
                   <SegmentedProgress value={data.passXp / 10} segments={20} className="h-2.5" colorClassName="bg-primary" />
                </div>

                <Link href="/pass" className="flex items-center justify-between p-6 bg-black border border-white/5 hover:border-primary/40 transition-all group rounded-xl">
                   <div className="flex items-center gap-4">
                      <Trophy className="w-5 h-5 text-primary" />
                      <span className="text-[10px] font-black uppercase text-white/40 group-hover:text-white tracking-[0.2em]">ACCESS_TIER_REWARDS</span>
                   </div>
                   <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-white transition-transform group-hover:translate-x-1" />
                </Link>
             </div>

             <div className="hud-panel-solid p-8 rounded-2xl space-y-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 flex items-center gap-3">
                   <Target className="w-4 h-4 text-primary" /> CIRCUIT_AVAILABILITY
                </h3>
                <div className="space-y-4">
                   <div className="p-6 bg-black border border-white/5 space-y-3 group cursor-pointer hover:border-primary/40 transition-all rounded-xl relative">
                      <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-primary animate-pulse rounded-full" />
                      <p className="text-2xl font-black italic text-white uppercase tracking-tight">GLOBAL_GRAND_SLAM</p>
                      <div className="flex items-center justify-between">
                         <span className="text-[9px] font-black text-white/20 uppercase italic tracking-widest">T-MINUS 2D 04H</span>
                         <span className="text-[11px] font-black text-primary uppercase flex items-center gap-2 italic">03 <Ticket className="w-4 h-4" /></span>
                      </div>
                   </div>
                   <Link href="/events" className="w-full h-14 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-primary/5 transition-all italic rounded-xl">
                      EXPAND_PROTOCOL_LIST <ChevronRight className="w-4 h-4" />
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