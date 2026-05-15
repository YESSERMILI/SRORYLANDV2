"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Play, Trophy, Ticket, ChevronRight, Star, Target, Zap, Sparkles, LayoutGrid, Rocket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { NeuralFeed } from "@/components/game/NeuralFeed";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "Star Path", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Zen Focus", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-32 w-full min-h-screen pb-32 lg:pb-10">
        
        <header className="p-4 lg:p-10 flex items-center justify-between w-full max-w-7xl mx-auto z-20">
          <div className="flex items-center gap-5">
            <Link href="/profile" className="relative group">
              <div className="w-14 h-14 rounded-full p-1 bg-gradient-to-br from-primary to-secondary group-hover:rotate-45 transition-transform duration-500">
                <div className="w-full h-full bg-background rounded-full p-1">
                   <Image src={data.avatar} alt="Profile" width={56} height={56} className="object-cover rounded-full" />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 bg-accent text-black text-[9px] font-black px-2 rounded-full border-2 border-background shadow-xl">
                {data.level}
              </div>
            </Link>
            <div>
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Cosmonaut</p>
              <h2 className="text-2xl font-black tracking-tight text-white leading-none">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel border-white/5 bg-white/5">
                <Coins className="w-4 h-4 text-accent" />
                <span className="text-sm font-black text-accent">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel border-white/5 bg-white/5">
                <Ticket className="w-4 h-4 text-primary" />
                <span className="text-sm font-black text-primary">{data.tickets}</span>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Hero Card */}
            <div className="p-10 lg:p-20 rounded-[3.5rem] bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent border border-white/10 relative overflow-hidden group shadow-2xl min-h-[400px] flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-1000" />
              
              <div className="relative z-10 space-y-10 max-w-lg">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/20">
                    <Rocket className="w-3.5 h-3.5 text-primary" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">Aura Season Active</span>
                  </div>
                  <h1 className="text-5xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-white">Infinite <br/><span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Knowledge</span></h1>
                  <p className="text-sm lg:text-lg text-white/50 font-medium leading-relaxed">Expand your consciousness and dominate the leaderboards in our high-fidelity trivia multiverse.</p>
                </div>
                
                <Link href="/play" className="inline-flex items-center justify-center h-20 px-14 bg-gradient-to-r from-primary to-secondary text-white rounded-3xl font-black uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_50px_rgba(168,85,247,0.4)] transition-all group overflow-hidden relative">
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <Play className="w-5 h-5 mr-3 fill-white" /> Start Journey
                </Link>
              </div>

              <div className="absolute bottom-10 right-10 z-10 hidden lg:block animate-float">
                 <div className="w-48 h-48 rounded-full border-4 border-white/5 flex items-center justify-center backdrop-blur-3xl bg-white/5">
                    <Sparkles className="w-24 h-24 text-primary/30" />
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-5">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/30 ml-4 flex items-center gap-2">
                     <LayoutGrid className="w-4 h-4" /> Live Streams
                  </h3>
                  <div className="glass-panel p-8 rounded-[3rem] h-[300px] overflow-hidden border-white/5 bg-white/[0.02]">
                     <NeuralFeed />
                  </div>
               </div>

               <div className="space-y-5">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/30 ml-4 flex items-center gap-2">
                     <Star className="w-4 h-4" /> Daily Echoes
                  </h3>
                  <div className="flex flex-col gap-4">
                     {GOALS.map((goal) => (
                       <div key={goal.id} className="p-8 glass-panel rounded-[3rem] space-y-5 group cursor-pointer border-white/5 bg-white/[0.02]">
                          <div className="flex justify-between items-start">
                             <div>
                               <p className="font-black uppercase text-lg text-white group-hover:text-primary transition-colors">{goal.title}</p>
                               <p className="text-[10px] text-accent font-bold uppercase tracking-widest mt-1">Reward: +{goal.reward} Credits</p>
                             </div>
                             <div className="text-xs font-black text-white/40 italic">{goal.progress}/{goal.total}</div>
                          </div>
                          <SegmentedProgress value={(goal.progress / goal.total) * 100} segments={15} className="h-2" />
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-10">
             <div className="p-10 rounded-[4rem] bg-gradient-to-b from-primary/10 to-transparent border border-white/10 space-y-10 relative overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Cosmos Pass</span>
                      <h4 className="text-3xl font-black text-white">Tier {data.passLevel}</h4>
                   </div>
                   <div className="w-16 h-16 rounded-[2rem] glass-panel border-primary/40 flex items-center justify-center">
                      <Zap className="w-7 h-7 text-primary animate-pulse" />
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between text-[10px] font-black uppercase text-white/30">
                      <span>Experience Gauge</span>
                      <span className="text-primary">{data.passXp}/1000</span>
                   </div>
                   <SegmentedProgress value={data.passXp / 10} segments={20} className="h-3" colorClassName="bg-primary" />
                </div>

                <Link href="/pass" className="flex items-center justify-between p-6 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                   <div className="flex items-center gap-4">
                      <Trophy className="w-5 h-5 text-accent" />
                      <span className="text-xs font-black uppercase text-white/60 group-hover:text-white transition-colors">Unclaimed Artifacts</span>
                   </div>
                   <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white transition-all" />
                </Link>
             </div>

             <div className="p-10 glass-panel rounded-[4rem] space-y-8 border-white/5 bg-white/[0.02] shadow-2xl">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/30 flex items-center gap-3">
                   <Target className="w-5 h-5 text-primary" /> Open Challenges
                </h3>
                <div className="space-y-5">
                   <div className="p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/5 space-y-3 group cursor-pointer hover:border-primary/50 transition-all">
                      <p className="text-lg font-black text-white leading-tight">Nebula Grand Prix</p>
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-bold text-white/20 uppercase">Ends in 2D 14H</span>
                         <span className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2">3 <Ticket className="w-3.5 h-3.5" /></span>
                      </div>
                   </div>
                   <Link href="/events" className="w-full py-6 rounded-3xl border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary/10 transition-all">
                      View All Nexus Events <ChevronRight className="w-4 h-4" />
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