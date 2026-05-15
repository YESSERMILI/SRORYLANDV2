"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Play, Trophy, Bell, Ticket, ChevronRight, Star, Target } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "Quick Quiz", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Friendly Match", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-24 w-full min-h-screen pb-32">
        
        <header className="p-6 flex items-center justify-between w-full max-w-6xl mx-auto">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative">
              <div className="w-14 h-14 rounded-2xl border-2 border-primary/10 overflow-hidden bg-white shadow-sm">
                <Image src={data.avatar} alt="Profile" width={56} height={56} className="object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary text-white text-[10px] font-bold rounded-lg flex items-center justify-center border-2 border-white">
                {data.level}
              </div>
            </Link>
            <div>
              <h2 className="text-lg font-bold">{data.username}</h2>
              <span className="text-xs text-muted-foreground">Rank: {data.rank}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
             <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-500/10 text-yellow-700 border border-yellow-500/20">
                <Coins className="w-4 h-4" />
                <span className="text-xs font-bold">{data.coins}</span>
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
                <Ticket className="w-4 h-4" />
                <span className="text-xs font-bold">{data.tickets}</span>
             </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Play Hero */}
            <div className="p-10 lg:p-16 rounded-[2.5rem] bg-primary text-white shadow-xl shadow-primary/20 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
              <div className="absolute inset-0 opacity-10 bg-[url('https://picsum.photos/seed/bg/800/400')] bg-cover" />
              <div className="relative z-10 space-y-6 max-w-sm">
                <h1 className="text-4xl lg:text-5xl font-bold leading-tight">Ready for a challenge?</h1>
                <p className="text-primary-foreground/80 font-medium">Test your knowledge and earn points to level up your status.</p>
                <Link href="/play" className="inline-flex items-center justify-center h-14 px-10 bg-white text-primary rounded-2xl font-bold shadow-lg hover:scale-105 transition-all">
                  <Play className="w-5 h-5 mr-3 fill-primary" /> Start Playing
                </Link>
              </div>
              <div className="relative z-10 hidden md:block">
                 <div className="w-48 h-48 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30">
                    <Trophy className="w-24 h-24 text-white" />
                 </div>
              </div>
            </div>

            {/* Daily Goals */}
            <div className="space-y-4">
               <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Today's Goals</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {GOALS.map((goal) => (
                    <div key={goal.id} className="p-6 glass-panel rounded-3xl space-y-4">
                       <div className="flex justify-between items-start">
                          <div>
                            <p className="font-bold">{goal.title}</p>
                            <p className="text-xs text-muted-foreground">Reward: {goal.reward} Coins</p>
                          </div>
                          <div className="text-xs font-bold text-primary">{goal.progress}/{goal.total}</div>
                       </div>
                       <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${(goal.progress / goal.total) * 100}%` }} />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
             {/* Stats Card */}
             <div className="p-8 rounded-[2rem] bg-zinc-900 text-white space-y-6">
                <div className="flex items-center justify-between">
                   <span className="text-xs font-bold text-zinc-400 uppercase">Season Progress</span>
                   <span className="text-xs font-bold">Lvl {data.passLevel}</span>
                </div>
                <div className="space-y-2">
                   <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-secondary" style={{ width: `${(data.passXp % 1000) / 10}%` }} />
                   </div>
                   <p className="text-[10px] text-zinc-500 font-bold uppercase">Next Reward: 500 Coins</p>
                </div>
                <Link href="/pass" className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                   <div className="flex items-center gap-3">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-bold">View Season Pass</span>
                   </div>
                   <ChevronRight className="w-4 h-4" />
                </Link>
             </div>

             {/* Tournament Preview */}
             <div className="p-6 glass-panel rounded-[2rem] space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                   <Target className="w-4 h-4" /> Competitions
                </h3>
                <div className="space-y-3">
                   <div className="p-4 rounded-2xl bg-muted/50 border border-border">
                      <p className="text-sm font-bold">Weekly Sprint</p>
                      <p className="text-xs text-muted-foreground">Ends in 2 days</p>
                   </div>
                   <Link href="/events" className="text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
                      View all tournaments <ChevronRight className="w-3 h-3" />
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