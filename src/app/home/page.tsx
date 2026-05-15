"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Trophy, Ticket, ChevronRight, Zap, Play, Star, Clock } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { NeuralFeed } from "@/components/game/NeuralFeed";

export default function HomePage() {
  const { data } = useGameData();

  const GOALS = [
    { id: 1, title: "Daily Mastery", progress: 3, total: 5, reward: 250 },
    { id: 2, title: "Speed Reader", progress: 1, total: 2, reward: 150 },
  ];

  return (
    <SceneContainer className="lg:pt-16 pb-20 lg:pb-0">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Profile Snapshot */}
        <div className="lg:col-span-12 flex items-center justify-between bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={data.avatar} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-primary object-cover" />
              <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                {data.level}
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Welcome back,</p>
              <h2 className="text-xl font-bold tracking-tight">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-bold">
                <Coins className="w-4 h-4 text-amber-500" />
                <span>{data.coins.toLocaleString()}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium uppercase">Credits</span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1.5 text-slate-900 dark:text-white font-bold">
                <Ticket className="w-4 h-4 text-primary" />
                <span>{data.tickets}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium uppercase">Tickets</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="lg:col-span-8 space-y-8">
          <div className="relative h-64 lg:h-80 rounded-3xl overflow-hidden bg-primary text-white p-8 flex flex-col justify-end group shadow-lg">
            <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-4 -translate-y-4 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2">
              <Zap className="w-48 h-48" />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full w-fit">
                <Star className="w-3.5 h-3.5 fill-white" />
                <span className="text-xs font-bold uppercase tracking-wider">Daily Special</span>
              </div>
              <h1 className="text-3xl lg:text-5xl font-bold tracking-tight leading-tight">Test Your Brain<br />Against the World</h1>
              <Link href="/play" className="inline-flex items-center justify-center h-12 px-8 bg-white text-primary font-bold rounded-xl transition-all hover:bg-slate-100 hover:scale-105 active:scale-95">
                Start Playing <Play className="w-4 h-4 ml-2 fill-primary" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white px-1">Community Activity</h3>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 h-64 overflow-hidden">
                <NeuralFeed />
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white px-1">Active Goals</h3>
              <div className="flex flex-col gap-3">
                {GOALS.map((goal) => (
                  <div key={goal.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{goal.title}</p>
                        <p className="text-[10px] text-primary font-bold uppercase tracking-wider">+{goal.reward} XP</p>
                      </div>
                      <span className="text-xs text-slate-400 font-bold">{goal.progress}/{goal.total}</span>
                    </div>
                    <Progress value={(goal.progress / goal.total) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Season Pass</p>
                <h4 className="text-2xl font-bold">Tier {data.passLevel}</h4>
              </div>
              <Trophy className="w-8 h-8 text-amber-500" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-400">
                <span>Progress</span>
                <span className="text-primary">{data.passXp}/1000 XP</span>
              </div>
              <Progress value={data.passXp / 10} className="h-2" />
            </div>

            <Link href="/pass" className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl group transition-all hover:bg-slate-100">
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">View Rewards</span>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-2xl rounded-full -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Active Tournament</h3>
            <div className="space-y-1">
              <h4 className="text-xl font-bold">Global Grand Slam</h4>
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <Clock className="w-4 h-4" />
                <span>Ends in 2 days</span>
              </div>
            </div>
            <Link href="/events" className="w-full h-12 bg-white text-slate-900 rounded-xl font-bold flex items-center justify-center transition-all hover:bg-slate-100">
              Join Now
            </Link>
          </div>
        </div>
      </main>
    </SceneContainer>
  );
}
