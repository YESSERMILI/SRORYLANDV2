"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Flame, Coins, Play, Zap, Trophy, Bell, 
  Sparkles, Cpu, ChevronRight, ListChecks, MessageSquare, Box, Wallet, Globe, Target, Shield, Users
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { LiveTicker } from "@/components/game/LiveTicker";

export default function HomePage() {
  const { data } = useGameData();

  const DAILY_MISSIONS = [
    { id: 1, title: "Neural Surge", desc: "Correct 5 questions in raid", progress: 2, total: 5, reward: 150 },
    { id: 2, title: "Combat Test", desc: "Join 2 ranked arenas", progress: 1, total: 2, reward: 100 },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-20 w-full min-h-screen pb-24 lg:pb-0">
        <LiveTicker />
        
        <header className="p-4 lg:p-6 flex items-center justify-between w-full max-w-7xl mx-auto border-b border-white/[0.03]">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="w-10 h-10 rounded border border-white/10 overflow-hidden p-0.5 group-hover:border-primary/40 transition-all bg-black">
                <Image src={data.avatar} alt="User" width={40} height={40} className="object-cover opacity-80" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary text-black text-[8px] font-black rounded flex items-center justify-center italic border border-background">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <span className="text-[7px] font-technical text-primary tracking-widest uppercase">ID: {data.username}_CORE</span>
              <h2 className="text-xs font-black italic uppercase leading-none">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
             <div className="flex items-center gap-2 px-3 py-1.5 rounded hud-panel">
                <Coins className="w-3 h-3 text-yellow-400" />
                <span className="text-[9px] font-black italic">{data.coins.toLocaleString()}</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-primary/10 border border-primary/20">
                <Zap className="w-3 h-3 text-primary fill-primary/20" />
                <span className="text-[9px] font-black italic">{data.energy}/10</span>
             </div>
             <button className="w-8 h-8 flex items-center justify-center rounded hud-panel border-white/5 hover:bg-white/5">
                <Bell className="w-3 h-3 text-white/40" />
             </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 py-4">
          
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Main Action HUD */}
            <div className="glass-panel flex-1 min-h-[300px] flex flex-col items-center justify-center relative p-6 rounded overflow-hidden">
              <div className="absolute top-4 left-4 flex items-center gap-2">
                 <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                 <span className="text-[7px] font-technical text-primary tracking-widest">DEPLOYMENT_INIT_SEQUENCE</span>
              </div>
              
              <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-center relative z-10">
                <Link href="/play" className="group flex flex-col items-center">
                  <div className="w-24 h-24 rounded border border-primary/20 flex items-center justify-center relative shadow-[0_0_40px_rgba(0,242,255,0.1)] group-hover:scale-105 transition-all duration-500 bg-black/40">
                    <Play className="w-8 h-8 text-primary fill-primary ml-1" />
                    <div className="absolute inset-0 bg-primary/5 animate-pulse" />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-[7px] font-technical text-primary opacity-60">RANKED_GRID</span>
                    <h3 className="text-lg font-black italic uppercase tracking-tighter">ARENA_DEPLOY</h3>
                  </div>
                </Link>

                <div className="w-px h-20 bg-white/10 hidden md:block" />

                <Link href="/events" className="group flex flex-col items-center">
                  <div className="w-20 h-20 rounded border border-white/10 flex items-center justify-center relative group-hover:scale-105 transition-all duration-500 bg-black/20">
                    <Target className="w-7 h-7 text-secondary" />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-[7px] font-technical text-secondary opacity-60">TIMED_RAID</span>
                    <h3 className="text-sm font-black italic uppercase tracking-tighter text-white/60">SECTOR_EVENT</h3>
                  </div>
                </Link>
              </div>

              {/* HUD Progress */}
              <div className="absolute bottom-6 left-6 right-6 max-w-sm mx-auto w-full">
                 <div className="flex justify-between items-end mb-1.5 px-1">
                    <span className="text-[6px] font-technical text-primary uppercase">SYNC_PROGRESS</span>
                    <span className="text-[8px] font-black italic text-white/40">LVL {data.level}</span>
                 </div>
                 <SegmentedProgress value={(data.xp % 1000) / 10} segments={20} className="h-1" />
              </div>
            </div>

            {/* Tactical Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { icon: Globe, label: 'RANK', val: '#42', color: 'text-primary' },
                 { icon: Target, label: 'ACCURACY', val: '88%', color: 'text-white' },
                 { icon: Shield, label: 'DIVISION', val: 'GOLD', color: 'text-secondary' },
                 { icon: Box, label: 'VAULT', val: data.inventory?.boxes || 0, color: 'text-yellow-400' }
               ].map((stat, i) => (
                 <div key={i} className="hud-panel p-4 flex flex-col gap-1.5 rounded hover:bg-white/5 cursor-pointer">
                    <div className="flex items-center justify-between">
                       <stat.icon className={cn("w-3 h-3 opacity-40", stat.color)} />
                       <span className="text-[6px] font-technical text-white/20">{stat.label}</span>
                    </div>
                    <span className="text-lg font-black italic tracking-tighter">{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          {/* Intelligence Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
             {/* Tactical Pass Preview */}
             <Link href="/pass" className="hud-panel p-5 rounded border-primary/20 bg-primary/[0.02] group block">
                <div className="flex justify-between items-center mb-4">
                   <div className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-primary" />
                      <span className="text-[8px] font-technical text-primary italic uppercase tracking-widest">Tactical_Pass</span>
                   </div>
                   <span className="text-[10px] font-black italic">LVL {data.passLevel}</span>
                </div>
                <SegmentedProgress value={data.passXp / 10} segments={15} className="h-1.5 mb-3" />
                <div className="flex items-center gap-2 text-[8px] font-bold text-white/40 uppercase italic">
                   Next Reward: <span className="text-primary">+500 Credits</span>
                </div>
             </Link>

             {/* Neural Feed */}
             <section className="space-y-2">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <MessageSquare className="w-3 h-3 text-primary opacity-40" />
                      <h3 className="text-[7px] font-technical text-white/30 uppercase tracking-widest italic">NEURAL_STREAM</h3>
                   </div>
                </div>
                <div className="hud-panel p-3 rounded-lg border-white/[0.02] min-h-[140px]">
                   <NeuralFeed />
                </div>
             </section>

             {/* Missions */}
             <section className="space-y-2">
                <div className="flex items-center justify-between px-1">
                   <div className="flex items-center gap-2">
                      <ListChecks className="w-3 h-3 text-secondary opacity-40" />
                      <h3 className="text-[7px] font-technical text-white/30 uppercase tracking-widest italic">COMMAND_OBJ</h3>
                   </div>
                </div>
                <div className="hud-panel p-4 space-y-4 rounded-lg">
                   {DAILY_MISSIONS.map((mission) => (
                      <div key={mission.id} className="space-y-2">
                         <div className="flex justify-between items-start">
                            <p className="text-[10px] font-black italic uppercase leading-none">{mission.title}</p>
                            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-yellow-400/5 border border-yellow-400/10">
                               <Coins className="w-2 h-2 text-yellow-400" />
                               <span className="text-[8px] font-black text-yellow-400">+{mission.reward}</span>
                            </div>
                         </div>
                         <SegmentedProgress value={(mission.progress / mission.total) * 100} segments={10} className="h-1" />
                      </div>
                   ))}
                </div>
             </section>

             {/* Sector Status */}
             <section className="hud-panel p-4 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center border border-secondary/20">
                      <Users className="w-4 h-4 text-secondary" />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[6px] font-technical text-secondary uppercase">Sector_Alliance</span>
                      <span className="text-[10px] font-black italic uppercase">{data.clan || "UNALIGNED"}</span>
                   </div>
                </div>
                <Link href="/social" className="text-[7px] font-technical text-white/20 hover:text-white transition-colors">LINK_STATUS</Link>
             </section>
          </div>
        </main>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
