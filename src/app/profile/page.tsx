
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Settings, Shield, Zap, TrendingUp, History, Medal, ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32">
        {/* Header */}
        <div className="p-6 flex items-center justify-between">
           <Link href="/home" className="w-10 h-10 glass rounded-xl flex items-center justify-center">
             <ChevronLeft className="w-5 h-5" />
           </Link>
           <h1 className="font-headline font-black uppercase tracking-wider text-lg">Player Dossier</h1>
           <button className="w-10 h-10 glass rounded-xl flex items-center justify-center">
             <Settings className="w-5 h-5" />
           </button>
        </div>

        <div className="px-6 space-y-8 overflow-y-auto no-scrollbar">
           {/* Identity Card */}
           <div className="flex flex-col items-center gap-4 py-4">
              <div className="relative">
                 <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse rounded-full" />
                 <div className="w-24 h-24 rounded-3xl border-4 border-primary overflow-hidden relative z-10 shadow-[0_0_30px_rgba(139,92,246,0.4)]">
                    <Image src={data.avatar} alt="Avatar" width={96} height={96} className="object-cover" />
                 </div>
                 <div className="absolute -bottom-2 -right-2 bg-secondary rounded-xl px-3 py-1 text-sm font-black border-2 border-background">
                    {data.level}
                 </div>
              </div>
              <div className="text-center">
                 <h2 className="text-2xl font-black font-headline uppercase tracking-tighter italic">{data.username}</h2>
                 <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mt-1">{data.rank} Division</p>
              </div>
           </div>

           {/* Stats Grid */}
           <div className="grid grid-cols-3 gap-3">
              <div className="glass p-3 rounded-xl border-white/5 flex flex-col items-center gap-1">
                 <Shield className="w-4 h-4 text-primary" />
                 <span className="text-sm font-black">64%</span>
                 <span className="text-[8px] font-bold uppercase text-muted-foreground tracking-widest">Accuracy</span>
              </div>
              <div className="glass p-3 rounded-xl border-white/5 flex flex-col items-center gap-1">
                 <TrendingUp className="w-4 h-4 text-secondary" />
                 <span className="text-sm font-black">124</span>
                 <span className="text-[8px] font-bold uppercase text-muted-foreground tracking-widest">Battles</span>
              </div>
              <div className="glass p-3 rounded-xl border-white/5 flex flex-col items-center gap-1">
                 <Medal className="w-4 h-4 text-yellow-400" />
                 <span className="text-sm font-black">12</span>
                 <span className="text-[8px] font-bold uppercase text-muted-foreground tracking-widest">Trophies</span>
              </div>
           </div>

           {/* Achievements Wall */}
           <section className="space-y-4">
              <h3 className="text-sm font-black font-headline uppercase tracking-wider text-white">Achievements</h3>
              <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar px-2">
                 {[...Array(6)].map((_, i) => (
                    <div key={i} className={cn(
                       "min-w-[70px] aspect-square glass rounded-2xl flex items-center justify-center border-white/5 transition-all",
                       i < 3 ? "border-primary/50 bg-primary/10 shadow-[0_0_10px_rgba(139,92,246,0.3)]" : "opacity-30"
                    )}>
                       <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                          <Zap className={cn("w-4 h-4", i < 3 ? "text-primary" : "text-white/40")} />
                       </div>
                    </div>
                 ))}
              </div>
           </section>

           {/* History List */}
           <section className="space-y-4 pb-8">
              <div className="flex items-center justify-between">
                 <h3 className="text-sm font-black font-headline uppercase tracking-wider text-white">Combat History</h3>
                 <span className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1 cursor-pointer">View All <History className="w-3 h-3" /></span>
              </div>
              <div className="space-y-3">
                 {[...Array(5)].map((_, i) => (
                    <div key={i} className="glass rounded-xl p-3 flex items-center justify-between border-white/5">
                       <div className="flex items-center gap-3">
                          <div className={cn(
                             "w-1 h-8 rounded-full",
                             i % 2 === 0 ? "bg-green-500" : "bg-red-500"
                          )} />
                          <div>
                             <h5 className="text-xs font-bold uppercase">{i % 2 === 0 ? 'Victory' : 'Defeat'}</h5>
                             <p className="text-[8px] text-muted-foreground uppercase tracking-widest font-bold">Ranked Match • 2h ago</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className={cn(
                             "text-xs font-black",
                             i % 2 === 0 ? "text-green-400" : "text-red-400"
                          )}>
                             {i % 2 === 0 ? '+45' : '-12'} IQ
                          </p>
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
