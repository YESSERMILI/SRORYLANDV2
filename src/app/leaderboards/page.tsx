"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, ArrowUp, ArrowDown, ChevronLeft, Medal, Users, User } from "lucide-react";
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
    <SceneContainer className="bg-background">
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-28 w-full min-h-screen">
        
        {/* HEADER */}
        <header className="p-6 lg:p-10 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-50 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 bento-card flex items-center justify-center hover:bg-white/10 transition-all">
             <ChevronLeft className="w-6 h-6 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[10px] font-black text-primary tracking-[0.4em] uppercase mb-1 italic">Global_Rankings</h1>
              <span className="text-3xl text-impact text-white">LEADERBOARD</span>
           </div>
           <div className="w-12 h-12 bento-card flex items-center justify-center text-primary/40">
             <Trophy className="w-6 h-6" />
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col gap-12 flex-1">
          
          {/* MY RANK MODULE */}
          <div className="bento-card bg-primary/5 p-10 border-primary/20 flex flex-col md:flex-row items-center justify-between gap-10 animate-in zoom-in duration-700">
             <div className="flex items-center gap-10">
                <div className="flex flex-col items-center">
                   <span className="text-[10px] font-black text-white/20 uppercase tracking-widest italic">MY RANK</span>
                   <span className="text-5xl font-impact text-primary italic leading-none">#42</span>
                </div>
                <div className="w-20 h-20 modular-border border-primary/20 p-1.5 bg-black/40">
                   <Image src={data.avatar} alt="You" width={80} height={80} className="object-cover" />
                </div>
                <div className="flex flex-col">
                   <span className="text-3xl text-impact text-white">./{data.username}</span>
                   <span className="text-[10px] font-black text-white/30 uppercase tracking-widest italic">MASTER DIVISION</span>
                </div>
             </div>
             <div className="text-right">
                <p className="text-5xl text-impact text-white">1,850</p>
                <div className="flex items-center gap-2 mt-2 justify-end">
                   <div className="flex items-center gap-1.5 px-3 py-1 bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-black uppercase">
                      <ArrowUp className="w-3 h-3" /> +2 NODES
                   </div>
                </div>
             </div>
          </div>

          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12">
            {/* PODIUM */}
            <div className="lg:col-span-5 flex items-end justify-center gap-6 pt-12">
               {/* 2nd Place */}
               <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-12 duration-700 w-1/3">
                  <div className="relative">
                     <div className="w-24 h-24 modular-border border-white/10 p-1 bg-black overflow-hidden relative group">
                        <Image src={MOCK_LEADERS[1].avatar} alt="2nd" fill className="object-cover opacity-80" />
                     </div>
                     <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-400 text-[11px] font-black text-black flex items-center justify-center">02</div>
                  </div>
                  <div className="w-full h-24 bg-white/5 border-t-2 border-slate-400 flex flex-col items-center justify-center p-4">
                     <span className="text-[9px] font-black text-white/40 truncate w-full text-center uppercase">{MOCK_LEADERS[1].name}</span>
                     <div className="flex items-center gap-2 mt-2 text-white">
                        <span className="text-xl text-impact">13.2K</span>
                     </div>
                  </div>
               </div>

               {/* 1st Place */}
               <div className="flex flex-col items-center gap-5 z-10 animate-in slide-in-from-bottom-16 duration-1000 w-1/3">
                  <Trophy className="w-12 h-12 text-yellow-500 animate-float" />
                  <div className="w-32 h-32 modular-border border-yellow-500/40 p-2 bg-black overflow-hidden relative">
                     <Image src={MOCK_LEADERS[0].avatar} alt="Winner" fill className="object-cover" />
                  </div>
                  <div className="w-full h-36 bg-white/5 border-t-4 border-yellow-500 flex flex-col items-center justify-center p-6 shadow-2xl">
                     <span className="text-xs font-black text-yellow-500 truncate w-full text-center uppercase mb-1">{MOCK_LEADERS[0].name}</span>
                     <span className="text-3xl text-impact text-white">14.5K</span>
                     <span className="text-[9px] font-black text-yellow-500/40 mt-3 uppercase tracking-widest italic">RANK_1</span>
                  </div>
               </div>

               {/* 3rd Place */}
               <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-12 duration-500 w-1/3">
                  <div className="relative">
                     <div className="w-24 h-24 modular-border border-white/10 p-1 bg-black overflow-hidden relative">
                        <Image src={MOCK_LEADERS[2].avatar} alt="3rd" fill className="object-cover opacity-70" />
                     </div>
                     <div className="absolute -top-3 -right-3 w-8 h-8 bg-orange-700 text-[11px] font-black text-white flex items-center justify-center">03</div>
                  </div>
                  <div className="w-full h-20 bg-white/5 border-t-2 border-orange-700 flex flex-col items-center justify-center p-4">
                     <span className="text-[9px] font-black text-white/40 truncate w-full text-center uppercase">{MOCK_LEADERS[2].name}</span>
                     <div className="flex items-center gap-2 mt-2 text-white">
                        <span className="text-xl text-impact">12.8K</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* LIST */}
            <div className="lg:col-span-7 flex flex-col gap-4">
               <div className="flex items-center justify-between px-2 mb-2">
                  <div className="flex items-center gap-3">
                     <Users className="w-4 h-4 text-white/20" />
                     <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] italic">OTHER TOP NODES</h3>
                  </div>
                  <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em]">GLOBAL_SYNC_ACTIVE</span>
               </div>
               
               {MOCK_LEADERS.slice(3).map((leader) => (
                  <div key={leader.id} className="bento-card p-6 flex items-center justify-between bg-black/40 border-white/5 hover:border-white/20 group cursor-pointer transition-all">
                     <div className="flex items-center gap-8">
                        <span className="text-sm font-black text-white/20 w-8 italic">#{leader.id}</span>
                        <div className="w-14 h-14 modular-border border-white/10 p-1 bg-black group-hover:border-primary/40 transition-all">
                           <Image src={leader.avatar} alt={leader.name} width={56} height={56} className="object-cover opacity-80" />
                        </div>
                        <div className="flex flex-col">
                           <span className="text-xl text-impact text-white">{leader.name}</span>
                           <span className="text-[9px] font-black text-white/20 uppercase tracking-widest italic">LVL {Math.floor(Math.random() * 20) + 10}</span>
                        </div>
                     </div>
                     <div className="text-right flex items-center gap-10">
                        <div className="flex flex-col items-end">
                           <p className="text-2xl text-impact text-white">{(leader.score / 1000).toFixed(1)}K</p>
                           <span className="text-[9px] font-black text-white/20 uppercase italic">CREDITS</span>
                        </div>
                        <div className="w-6 flex justify-center">
                          {leader.trend === 'up' && <ArrowUp className="w-5 h-5 text-secondary" />}
                          {leader.trend === 'down' && <ArrowDown className="w-5 h-5 text-destructive" />}
                          {leader.trend === 'stable' && <div className="w-4 h-0.5 bg-white/20" />}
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