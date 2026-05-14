"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Shield, Zap, TrendingUp, History, Medal, ChevronLeft, User, BarChart3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36 max-w-md mx-auto w-full">
        {/* Profile Header HUD */}
        <header className="p-6 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5">
           <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center active:scale-90 transition-all">
             <ChevronLeft className="w-6 h-6" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="font-headline font-black uppercase tracking-[0.3em] text-[10px] text-primary">Player Profile</h1>
              <span className="text-sm font-black italic uppercase tracking-tight">Dossier #0042</span>
           </div>
           <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center active:scale-90 transition-all">
             <Settings className="w-6 h-6" />
           </button>
        </header>

        <div className="px-6 space-y-10 overflow-y-auto no-scrollbar pt-4 flex-1">
           {/* Identity Core */}
           <div className="flex flex-col items-center gap-6 py-4 animate-in fade-in zoom-in duration-700">
              <div className="relative group">
                 <div className="absolute inset-0 bg-primary/25 blur-[100px] animate-pulse rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="w-32 h-32 rounded-[2.5rem] border-4 border-primary/50 overflow-hidden relative z-10 shadow-[0_0_60px_rgba(139,92,246,0.25)] p-1 bg-black/20">
                    <Image src={data.avatar} alt="Avatar" width={128} height={128} className="object-cover rounded-[2rem]" />
                 </div>
                 <div className="absolute -bottom-2 -right-2 bg-secondary rounded-2xl px-4 py-1.5 text-base font-black text-black border-4 border-background shadow-2xl">
                    {data.level}
                 </div>
              </div>
              <div className="text-center space-y-1">
                 <h2 className="text-4xl font-black font-headline uppercase tracking-tighter italic leading-none">{data.username}</h2>
                 <p className="text-sm font-black text-primary uppercase tracking-[0.3em] italic">{data.rank} League</p>
              </div>
           </div>

           {/* Performance HUD */}
           <div className="grid grid-cols-3 gap-4">
              <div className="glass p-5 rounded-[2rem] border-white/5 flex flex-col items-center gap-3 shadow-xl group hover:border-primary/30 transition-all">
                 <Shield className="w-6 h-6 text-primary drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]" />
                 <div className="flex flex-col items-center">
                    <span className="text-lg font-black italic">68%</span>
                    <span className="text-[8px] font-black uppercase text-white/40 tracking-[0.2em]">Win Ratio</span>
                 </div>
              </div>
              <div className="glass p-5 rounded-[2rem] border-white/5 flex flex-col items-center gap-3 shadow-xl group hover:border-secondary/30 transition-all">
                 <TrendingUp className="w-6 h-6 text-secondary drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                 <div className="flex flex-col items-center">
                    <span className="text-lg font-black italic">142</span>
                    <span className="text-[8px] font-black uppercase text-white/40 tracking-[0.2em]">Battles</span>
                 </div>
              </div>
              <div className="glass p-5 rounded-[2rem] border-white/5 flex flex-col items-center gap-3 shadow-xl group hover:border-yellow-400/30 transition-all">
                 <Medal className="w-6 h-6 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                 <div className="flex flex-col items-center">
                    <span className="text-lg font-black italic">18</span>
                    <span className="text-[8px] font-black uppercase text-white/40 tracking-[0.2em]">Medals</span>
                 </div>
              </div>
           </div>

           {/* Achievements Wall HUD */}
           <section className="space-y-5">
              <div className="flex items-center gap-3 px-2">
                <BarChart3 className="w-4 h-4 text-white/40" />
                <h3 className="text-[9px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Achievement Record</h3>
              </div>
              <div className="flex gap-5 overflow-x-auto pb-6 no-scrollbar px-2">
                 {[...Array(6)].map((_, i) => (
                    <div key={i} className={cn(
                       "min-w-[85px] aspect-square glass rounded-[2rem] flex items-center justify-center border-white/5 transition-all duration-500 shadow-xl",
                       i < 3 ? "border-primary/50 bg-primary/10 shadow-[0_0_20px_rgba(139,92,246,0.2)] scale-110" : "opacity-25 grayscale"
                    )}>
                       <div className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center shadow-inner",
                          i < 3 ? "bg-primary/20" : "bg-white/5"
                       )}>
                          <Zap className={cn("w-6 h-6", i < 3 ? "text-primary" : "text-white/40")} />
                       </div>
                    </div>
                 ))}
              </div>
           </section>

           {/* Combat History HUD */}
           <section className="space-y-5 pb-12">
              <div className="flex items-center justify-between px-2">
                 <div className="flex items-center gap-3">
                   <History className="w-4 h-4 text-white/40" />
                   <h3 className="text-[9px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Combat Log</h3>
                 </div>
                 <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em] cursor-pointer hover:neon-text-primary transition-all">Export Data</span>
              </div>
              <div className="space-y-4">
                 {[...Array(5)].map((_, i) => (
                    <div key={i} className="glass rounded-[2rem] p-5 flex items-center justify-between border-white/5 shadow-lg group hover:bg-white/[0.05] transition-all duration-300">
                       <div className="flex items-center gap-5">
                          <div className={cn(
                             "w-1.5 h-10 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]",
                             i % 2 === 0 ? "bg-green-500 shadow-green-500/20" : "bg-destructive shadow-destructive/20"
                          )} />
                          <div className="space-y-1">
                             <h5 className="text-sm font-black italic uppercase tracking-tight">{i % 2 === 0 ? 'Victory' : 'Defeat'}</h5>
                             <p className="text-[9px] text-white/30 uppercase tracking-[0.25em] font-black">Ranked Match • Sector 7G</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className={cn(
                             "text-base font-black italic tracking-tighter",
                             i % 2 === 0 ? "text-green-400" : "text-destructive"
                          )}>
                             {i % 2 === 0 ? '+65' : '-22'} IQ
                          </p>
                          <span className="text-[8px] font-black uppercase tracking-widest text-white/20">2h ago</span>
                       </div>
                    </div>
                 ))}
              </div>
           </section>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}