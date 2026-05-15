"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Trophy, Ticket, ChevronRight, Zap, Target, Brain, ArrowUpRight, Activity } from "lucide-react";
import Link from "next/link";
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
      <div className="flex-1 flex flex-col lg:pl-32 w-full min-h-screen pb-32 lg:pb-8">
        
        <header className="p-6 lg:p-10 flex items-center justify-between w-full max-w-7xl mx-auto z-20">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="w-14 h-14 p-0.5 bg-black border border-white/10 group-hover:border-primary transition-all rounded-xl overflow-hidden shadow-lg">
                <img src={data.avatar} alt="Profile" className="w-full h-full object-cover rounded-lg" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-primary text-black text-[9px] font-black px-2 py-0.5 shadow-xl rounded-md border border-background">
                {data.level}
              </div>
            </Link>
            <div className="hidden sm:block">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] mb-0.5">OPERATIVE STATUS</p>
              <h2 className="text-2xl font-black tracking-tighter text-white italic uppercase leading-none">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2.5 px-4 py-2 glass-panel rounded-xl border-white/5">
                <Coins className="w-4 h-4 text-primary" />
                <span className="text-sm font-black text-white">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2.5 px-4 py-2 glass-panel rounded-xl border-white/5">
                <Ticket className="w-4 h-4 text-white/40" />
                <span className="text-sm font-black text-white">{data.tickets}</span>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 py-2 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Professional Hero Panel */}
            <div className="glass-panel p-8 lg:p-16 rounded-[2rem] border-white/5 relative group min-h-[350px] lg:min-h-[420px] flex flex-col justify-center overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              
              <div className="relative z-10 space-y-8 max-w-xl">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-lg">
                    <Activity className="w-3.5 h-3.5 text-primary" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">MISSION_PROTOCOL_ACTIVE</span>
                  </div>
                  <h1 className="text-4xl lg:text-7xl font-black uppercase tracking-tighter italic leading-[0.85] text-white">
                    NEURAL <br/><span className="text-primary drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">EXTRACTION</span>
                  </h1>
                  <p className="text-sm lg:text-lg text-white/50 font-medium uppercase tracking-tight max-w-md">Synchronize with the intelligence network to retrieve encrypted data and secure your rank.</p>
                </div>
                
                <Link href="/play" className="inline-flex items-center justify-center h-16 px-12 bg-primary text-black font-black uppercase italic tracking-[0.1em] hover:scale-105 hover:bg-white transition-all shadow-[0_0_50px_rgba(16,185,129,0.3)] rounded-xl text-sm group">
                   INITIATE_ARENA <ArrowUpRight className="w-5 h-5 ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>

              <div className="absolute bottom-10 right-10 z-10 hidden lg:block">
                 <div className="w-48 h-48 border border-white/5 flex items-center justify-center glass-panel relative group-hover:border-primary/20 transition-all rounded-3xl">
                    <Brain className="w-24 h-24 text-white/5" />
                    <div className="absolute top-4 right-4 text-[9px] font-black text-white/10 uppercase italic">LINK_ESTABLISHED</div>
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 ml-2 flex items-center gap-2">
                     <Activity className="w-4 h-4 text-primary" /> GLOBAL_FEED
                  </h3>
                  <div className="glass-panel p-6 rounded-2xl h-[300px] overflow-hidden border-white/5">
                     <NeuralFeed />
                  </div>
               </div>

               <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 ml-2 flex items-center gap-2">
                     <Target className="w-4 h-4 text-primary" /> PRIORITY_GOALS
                  </h3>
                  <div className="flex flex-col gap-4">
                     {GOALS.map((goal) => (
                       <div key={goal.id} className="glass-panel p-6 rounded-2xl space-y-4 hover:border-primary/30 transition-all cursor-pointer group">
                          <div className="flex justify-between items-start">
                             <div className="space-y-1">
                               <p className="font-black italic uppercase text-xl text-white leading-none group-hover:text-primary transition-colors">{goal.title}</p>
                               <p className="text-[10px] text-primary/60 font-black uppercase tracking-widest">+{goal.reward} CREDITS</p>
                             </div>
                             <div className="text-xs font-black text-white/40 italic">0{goal.progress}/0{goal.total}</div>
                          </div>
                          <SegmentedProgress value={(goal.progress / goal.total) * 100} segments={12} className="h-2" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8">
             <div className="glass-panel p-8 lg:p-10 rounded-[2rem] space-y-10 border-primary/20 bg-primary/[0.02] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">PASS_CLEARANCE</span>
                      <h4 className="text-4xl font-black italic text-white uppercase tracking-tighter">LVL {data.passLevel}</h4>
                   </div>
                   <div className="w-14 h-14 border border-primary/20 flex items-center justify-center bg-primary/10 rounded-2xl shadow-inner">
                      <Zap className="w-7 h-7 text-primary" />
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between text-[10px] font-black uppercase text-white/30">
                      <span>XP_PROGRESS_SYNC</span>
                      <span className="text-primary">{data.passXp}/1000 XP</span>
                   </div>
                   <SegmentedProgress value={data.passXp / 10} segments={15} className="h-2.5" />
                </div>

                <Link href="/pass" className="flex items-center justify-between p-5 bg-black/40 border border-white/5 hover:border-primary/40 transition-all group rounded-xl">
                   <div className="flex items-center gap-4">
                      <Trophy className="w-5 h-5 text-primary" />
                      <span className="text-[10px] font-black uppercase text-white/40 group-hover:text-white tracking-[0.1em]">ACCESS_REWARDS</span>
                   </div>
                   <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-white transition-transform group-hover:translate-x-1" />
                </Link>
             </div>

             <div className="glass-panel p-8 lg:p-10 rounded-[2rem] space-y-8 border-white/5">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 flex items-center gap-2">
                   <Target className="w-4 h-4 text-primary" /> ACTIVE_CIRCUITS
                </h3>
                <div className="space-y-4">
                   <div className="p-5 bg-black border border-white/5 space-y-3 group cursor-pointer hover:border-primary/40 transition-all rounded-2xl relative overflow-hidden">
                      <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-primary animate-pulse rounded-full" />
                      <p className="text-2xl font-black italic text-white uppercase tracking-tight">GLOBAL_GRAND_SLAM</p>
                      <div className="flex items-center justify-between">
                         <span className="text-[9px] font-black text-white/20 uppercase italic tracking-widest">T-MINUS 2D 04H</span>
                         <span className="text-[11px] font-black text-primary uppercase flex items-center gap-2 italic">03 <Ticket className="w-4 h-4" /></span>
                      </div>
                   </div>
                   <Link href="/events" className="w-full h-14 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-primary/5 transition-all italic rounded-xl">
                      VIEW_ALL_CIRCUITS <ChevronRight className="w-4 h-4" />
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
