
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, ArrowUp, ArrowDown, ChevronLeft, Medal, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MOCK_LEADERS = [
  { id: 1, name: "CypherNode", score: 14500, avatar: "https://picsum.photos/seed/33/200/200", trend: 'up' },
  { id: 2, name: "NeonGhost", score: 13200, avatar: "https://picsum.photos/seed/44/200/200", trend: 'down' },
  { id: 3, name: "VoidWalker", score: 12800, avatar: "https://picsum.photos/seed/55/200/200", trend: 'stable' },
  { id: 4, name: "Solaris_99", score: 11500, avatar: "https://picsum.photos/seed/66/200/200", trend: 'up' },
  { id: 5, name: "GlitchMaster", score: 10200, avatar: "https://picsum.photos/seed/77/200/200", trend: 'up' },
  { id: 6, name: "X_Astro", score: 9800, avatar: "https://picsum.photos/seed/88/200/200", trend: 'down' },
  { id: 7, name: "ZionCore", score: 8500, avatar: "https://picsum.photos/seed/22/200/200", trend: 'stable' },
];

export default function LeaderboardsPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-24 w-full min-h-screen">
        {/* Header HUD */}
        <header className="p-6 lg:p-8 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center active:scale-90 transition-all">
             <ChevronLeft className="w-6 h-6" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="font-headline font-black uppercase tracking-[0.3em] text-[10px] lg:text-xs text-primary">Global Ranks</h1>
              <span className="text-sm lg:text-xl font-black italic uppercase tracking-tight">Arena Challengers</span>
           </div>
           <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-secondary">
             <Trophy className="w-6 h-6" />
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-10 flex flex-col lg:grid lg:grid-cols-12 gap-12 flex-1 overflow-y-auto no-scrollbar">
          {/* Podium Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative min-h-[500px]">
             {/* Background Aura */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
             
             <div className="flex items-end justify-center gap-4 lg:gap-8 pt-12">
               {/* 2nd Place */}
               <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-8 duration-700">
                  <div className="relative group">
                     <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-[2.5rem] border-2 border-slate-400/50 p-1.5 bg-black/40 overflow-hidden shadow-2xl group-hover:scale-110 transition-transform">
                        <Image src={MOCK_LEADERS[1].avatar} alt="Avatar" width={112} height={112} className="object-cover rounded-[2rem]" />
                     </div>
                     <div className="absolute -top-2 -right-2 w-8 h-8 lg:w-10 lg:h-10 bg-slate-400 rounded-xl flex items-center justify-center text-xs lg:text-sm font-black text-black border-2 border-background shadow-xl">2</div>
                  </div>
                  <div className="w-28 h-32 lg:w-36 lg:h-44 glass rounded-t-[2.5rem] flex flex-col items-center justify-center p-4 border-slate-400/20 shadow-2xl">
                     <span className="text-xs lg:text-sm font-black truncate w-full text-center italic uppercase tracking-tight">NeonGhost</span>
                     <div className="flex items-center gap-2 mt-3">
                        <Medal className="w-4 h-4 text-slate-400" />
                        <span className="text-sm lg:text-lg font-bold text-slate-400 tracking-tighter">13.2K</span>
                     </div>
                  </div>
               </div>

               {/* 1st Place - Ultra High End */}
               <div className="flex flex-col items-center gap-6 z-10 animate-in slide-in-from-bottom-12 duration-1000">
                  <div className="relative mb-8">
                     <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-yellow-400 animate-float">
                        <Trophy className="w-12 h-12 lg:w-16 lg:h-16 drop-shadow-[0_0_20px_rgba(250,204,21,0.7)]" />
                     </div>
                     <div className="w-28 h-28 lg:w-40 lg:h-40 rounded-[3rem] border-4 border-yellow-400 p-2 bg-black/50 overflow-hidden shadow-[0_0_60px_rgba(250,204,21,0.5)] scale-110">
                        <Image src={MOCK_LEADERS[0].avatar} alt="Avatar" width={160} height={160} className="object-cover rounded-[2.5rem]" />
                     </div>
                     <div className="absolute -top-2 -right-2 w-10 h-10 lg:w-14 lg:h-14 bg-yellow-400 rounded-[1.25rem] flex items-center justify-center text-lg lg:text-2xl font-black text-black border-4 border-background shadow-2xl">1</div>
                  </div>
                  <div className="w-40 h-48 lg:w-56 lg:h-64 bg-gradient-to-t from-yellow-400/30 to-yellow-400/10 backdrop-blur-3xl rounded-t-[3rem] flex flex-col items-center justify-center p-6 border-t-4 border-x-4 border-yellow-400/40 shadow-[0_0_100px_rgba(250,204,21,0.15)]">
                     <span className="text-base lg:text-xl font-black truncate w-full text-center italic uppercase tracking-tight">CypherNode</span>
                     <div className="flex items-center gap-3 mt-4">
                        <Trophy className="w-5 h-5 lg:w-6 lg:h-6 text-yellow-500" />
                        <span className="text-lg lg:text-2xl font-black text-yellow-400 tracking-tighter">14.5K</span>
                     </div>
                  </div>
               </div>

               {/* 3rd Place */}
               <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-8 duration-500">
                  <div className="relative group">
                     <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-[2rem] border-2 border-orange-600/50 p-1.5 bg-black/40 overflow-hidden shadow-2xl group-hover:scale-110 transition-transform">
                        <Image src={MOCK_LEADERS[2].avatar} alt="Avatar" width={96} height={96} className="object-cover rounded-[1.75rem]" />
                     </div>
                     <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-600 rounded-xl flex items-center justify-center text-xs font-black text-white border-2 border-background shadow-xl">3</div>
                  </div>
                  <div className="w-24 h-28 lg:w-32 lg:h-40 glass rounded-t-[2.5rem] flex flex-col items-center justify-center p-4 border-orange-600/20 shadow-2xl">
                     <span className="text-xs lg:text-sm font-black truncate w-full text-center italic uppercase tracking-tight">VoidWalker</span>
                     <div className="flex items-center gap-2 mt-3">
                        <Medal className="w-4 h-4 text-orange-600" />
                        <span className="text-sm lg:text-lg font-bold text-orange-600 tracking-tighter">12.8K</span>
                     </div>
                  </div>
               </div>
             </div>
          </div>

          {/* List Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
             {/* User Standing HUD */}
             <div className="glass-card rounded-[3rem] p-8 border-primary/50 shadow-[0_0_60px_rgba(139,92,246,0.2)] flex items-center justify-between animate-in zoom-in duration-1000">
                <div className="flex items-center gap-8">
                   <div className="flex flex-col items-center">
                      <span className="text-[10px] lg:text-xs font-black text-white/30 uppercase tracking-[0.3em]">Standings</span>
                      <span className="text-2xl lg:text-4xl font-black text-primary italic">#42</span>
                   </div>
                   <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-[1.75rem] overflow-hidden border-2 border-primary/40 p-1 bg-black/30 shadow-2xl relative">
                      <Image src={data.avatar} alt="Avatar" width={80} height={80} className="object-cover rounded-[1.25rem]" />
                      <div className="absolute inset-0 bg-primary/10" />
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="font-black text-lg lg:text-2xl italic uppercase tracking-tight leading-none">{data.username}</span>
                      <span className="text-[10px] lg:text-xs font-black text-white/40 uppercase tracking-[0.3em]">Combatant Status: Tier S</span>
                   </div>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                   <p className="text-2xl lg:text-4xl font-black font-headline italic tracking-tighter">1,850 IQ</p>
                   <span className="text-[10px] lg:text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2 px-3 py-1 glass rounded-full border-primary/20">
                      <ArrowUp className="w-3 h-3" /> +2 POS
                   </span>
                </div>
             </div>

             {/* Division List */}
             <div className="space-y-4">
                <div className="flex items-center gap-4 px-4">
                   <Users className="w-5 h-5 text-white/30" />
                   <span className="text-[10px] lg:text-xs font-black uppercase tracking-[0.4em] text-white/30">Sector Competitors</span>
                </div>
                {MOCK_LEADERS.slice(3).map((leader) => (
                   <div key={leader.id} className="glass rounded-[2.5rem] p-5 lg:p-6 flex items-center justify-between border-white/5 opacity-80 hover:opacity-100 transition-all duration-300 shadow-xl lg:hover:scale-[1.01] active:scale-[0.99] group cursor-pointer">
                      <div className="flex items-center gap-8">
                         <span className="text-xs lg:text-sm font-black text-muted-foreground w-6">#{leader.id}</span>
                         <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl overflow-hidden border border-white/10 p-1 bg-black/40 group-hover:border-primary/40 transition-colors">
                            <Image src={leader.avatar} alt="Avatar" width={56} height={56} className="object-cover rounded-xl" />
                         </div>
                         <span className="font-black italic uppercase text-sm lg:text-lg tracking-tight">{leader.name}</span>
                      </div>
                      <div className="text-right flex items-center gap-6">
                         <p className="text-lg lg:text-2xl font-black italic tracking-tighter">{(leader.score / 1000).toFixed(1)}K</p>
                         <div className="w-10 flex justify-center">
                           {leader.trend === 'up' && <ArrowUp className="w-5 h-5 text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]" />}
                           {leader.trend === 'down' && <ArrowDown className="w-5 h-5 text-destructive drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" />}
                           {leader.trend === 'stable' && <div className="w-5 h-1 bg-white/20 rounded-full" />}
                         </div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
