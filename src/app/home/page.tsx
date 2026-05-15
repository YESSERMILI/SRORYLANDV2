"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Play, Trophy, Ticket, ChevronRight, Star, Target, Zap, Sparkles, LayoutGrid, Brain } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { NeuralFeed } from "@/components/game/NeuralFeed";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "Nexus Path", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Deep Focus", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-32 w-full min-h-screen pb-32 lg:pb-10">
        
        <header className="p-4 lg:p-10 flex items-center justify-between w-full max-w-7xl mx-auto z-20">
          <div className="flex items-center gap-5">
            <Link href="/profile" className="relative group">
              <div className="w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-br from-primary to-secondary">
                <div className="w-full h-full bg-background rounded-[0.9rem] p-0.5">
                   <Image src={data.avatar} alt="Profile" width={48} height={48} className="object-cover rounded-[0.8rem]" />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 bg-accent text-black text-[9px] font-black px-1.5 rounded-md border-2 border-background shadow-xl">
                {data.level}
              </div>
            </Link>
            <div>
              <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">Registered User</p>
              <h2 className="text-xl font-black tracking-tight text-white leading-none">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border-white/5">
                <Coins className="w-3.5 h-3.5 text-accent" />
                <span className="text-xs font-black text-white">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border-white/5">
                <Ticket className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-black text-white">{data.tickets}</span>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-10 py-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Professional Hero Card */}
            <div className="p-8 lg:p-16 rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-background to-transparent border border-white/5 relative overflow-hidden group shadow-2xl min-h-[350px] flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10 space-y-8 max-w-lg">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/20">
                    <Sparkles className="w-3 h-3 text-primary" />
                    <span className="text-[9px] font-black text-primary uppercase tracking-widest">Global Season Active</span>
                  </div>
                  <h1 className="text-4xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-white">Knowledge <br/><span className="text-primary">Without Limits</span></h1>
                  <p className="text-sm lg:text-base text-white/50 font-medium leading-relaxed">Join the world's most sophisticated intelligence network and earn rewards through diverse cognitive challenges.</p>
                </div>
                
                <Link href="/play" className="inline-flex items-center justify-center h-16 px-12 bg-primary text-white rounded-2xl font-black uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] transition-all group overflow-hidden relative">
                  <Play className="w-4 h-4 mr-3 fill-white" /> Access Arena
                </Link>
              </div>

              <div className="absolute bottom-10 right-10 z-10 hidden lg:block animate-float">
                 <div className="w-40 h-40 rounded-3xl border-2 border-white/5 flex items-center justify-center backdrop-blur-3xl bg-white/5">
                    <Brain className="w-20 h-20 text-primary/20" />
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 ml-2 flex items-center gap-2">
                     <LayoutGrid className="w-3.5 h-3.5" /> Recent Activity
                  </h3>
                  <div className="glass-panel p-6 rounded-[2rem] h-[280px] overflow-hidden border-white/5">
                     <NeuralFeed />
                  </div>
               </div>

               <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 ml-2 flex items-center gap-2">
                     <Star className="w-3.5 h-3.5" /> Daily Goals
                  </h3>
                  <div className="flex flex-col gap-4">
                     {GOALS.map((goal) => (
                       <div key={goal.id} className="p-6 glass-panel rounded-[2rem] space-y-4 border-white/5 bg-white/[0.01]">
                          <div className="flex justify-between items-start">
                             <div>
                               <p className="font-black uppercase text-base text-white">{goal.title}</p>
                               <p className="text-[9px] text-accent font-bold uppercase tracking-widest mt-0.5">+{goal.reward} Points</p>
                             </div>
                             <div className="text-[10px] font-black text-white/40 italic">{goal.progress}/{goal.total}</div>
                          </div>
                          <SegmentedProgress value={(goal.progress / goal.total) * 100} segments={12} className="h-1.5" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-10">
             <div className="p-8 rounded-[2.5rem] bg-gradient-to-b from-primary/10 to-transparent border border-white/10 space-y-8 relative overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">Nexus Pass</span>
                      <h4 className="text-2xl font-black text-white">Tier {data.passLevel}</h4>
                   </div>
                   <div className="w-14 h-14 rounded-2xl glass-panel border-primary/30 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary" />
                   </div>
                </div>

                <div className="space-y-3">
                   <div className="flex justify-between text-[9px] font-black uppercase text-white/30">
                      <span>Progression Gauge</span>
                      <span className="text-primary">{data.passXp}/1000</span>
                   </div>
                   <SegmentedProgress value={data.passXp / 10} segments={15} className="h-2" colorClassName="bg-primary" />
                </div>

                <Link href="/pass" className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                   <div className="flex items-center gap-3">
                      <Trophy className="w-4 h-4 text-accent" />
                      <span className="text-[10px] font-black uppercase text-white/60 group-hover:text-white">Collect Rewards</span>
                   </div>
                   <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white" />
                </Link>
             </div>

             <div className="p-8 glass-panel rounded-[2.5rem] space-y-6 border-white/5 bg-white/[0.01] shadow-2xl">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 flex items-center gap-2">
                   <Target className="w-4 h-4 text-primary" /> Open Sessions
                </h3>
                <div className="space-y-4">
                   <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 group cursor-pointer hover:border-primary/40 transition-all">
                      <p className="text-base font-black text-white leading-tight">Global Open Cup</p>
                      <div className="flex items-center justify-between">
                         <span className="text-[9px] font-bold text-white/20 uppercase italic">Ends in 2 Days</span>
                         <span className="text-[10px] font-black text-primary uppercase flex items-center gap-1.5">3 <Ticket className="w-3 h-3" /></span>
                      </div>
                   </div>
                   <Link href="/events" className="w-full py-4 rounded-xl border border-primary/20 text-primary text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary/5 transition-all">
                      Full Circuit <ChevronRight className="w-3.5 h-3.5" />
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