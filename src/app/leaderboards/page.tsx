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
        <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-background/90 backdrop-blur-xl z-50 w-full max-w-7xl mx-auto border-b border-white/5">
           <Link href="/home" className="w-14 h-14 bento-card flex items-center justify-center hover:bg-white hover:text-black transition-all">
             <ChevronLeft className="w-7 h-7" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-technical text-primary mb-2 tracking-[0.5em]">Global_Rankings</h1>
              <span className="text-4xl text-impact text-white italic">LEADERBOARD</span>
           </div>
           <div className="w-14 h-14 bento-card flex items-center justify-center text-primary glow-primary border-none">
             <Trophy className="w-7 h-7" />
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-8 lg:px-12 py-12 flex flex-col gap-16 flex-1">
          
          {/* MY RANK MODULE */}
          <div className="bento-card bg-primary p-12 flex flex-col md:flex-row items-center justify-between gap-12 animate-in zoom-in duration-1000 glow-primary border-none">
             <div className="flex items-center gap-12">
                <div className="flex flex-col items-center">
                   <span className="text-technical text-black/60 tracking-widest mb-2">MY RANK</span>
                   <span className="text-7xl font-impact text-black italic leading-none">#42</span>
                </div>
                <div className="w-24 h-24 bento-card border-black/20 p-2 bg-black/40">
                   <Image src={data.avatar} alt="You" width={96} height={96} className="object-cover" />
                </div>
                <div className="flex flex-col">
                   <span className="text-4xl text-impact text-black italic">./{data.username}</span>
                   <span className="text-technical text-black/60 tracking-widest mt-2">MASTER DIVISION</span>
                </div>
             </div>
             <div className="text-right">
                <p className="text-6xl text-impact text-black italic leading-none">1,850</p>
                <div className="flex items-center gap-3 mt-4 justify-end">
                   <div className="flex items-center gap-2 px-4 py-1.5 bg-black text-primary text-[11px] font-black uppercase italic leading-none">
                      <ArrowUp className="w-4 h-4" /> +2 NODES
                   </div>
                </div>
             </div>
          </div>

          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 items-end">
            {/* PODIUM */}
            <div className="lg:col-span-5 flex items-end justify-center gap-8 pt-12">
               {/* 2nd Place */}
               <div className="flex flex-col items-center gap-6 animate-in slide-in-from-bottom-12 duration-700 w-1/3">
                  <div className="relative">
                     <div className="w-28 h-28 bento-card border-white/10 p-1.5 bg-black overflow-hidden relative group">
                        <Image src={MOCK_LEADERS[1].avatar} alt="2nd" fill className="object-cover opacity-80" />
                     </div>
                     <div className="absolute -top-4 -right-4 w-10 h-10 bg-slate-400 text-sm font-black text-black flex items-center justify-center">02</div>
                  </div>
                  <div className="w-full h-28 bg-white/5 border-t-2 border-slate-400 flex flex-col items-center justify-center p-6 bento-card border-x-0 border-b-0">
                     <span className="text-technical text-white/40 truncate w-full text-center mb-2 tracking-tight">{MOCK_LEADERS[1].name}</span>
                     <span className="text-2xl text-impact text-white italic leading-none">13.2K</span>
                  </div>
               </div>

               {/* 1st Place */}
               <div className="flex flex-col items-center gap-8 z-10 animate-in slide-in-from-bottom-20 duration-1000 w-1/3">
                  <Trophy className="w-16 h-16 text-yellow-500 animate-float" />
                  <div className="w-36 h-36 bento-card border-yellow-500/40 p-2.5 bg-black overflow-hidden relative glow-primary">
                     <Image src={MOCK_LEADERS[0].avatar} alt="Winner" fill className="object-cover" />
                  </div>
                  <div className="w-full h-40 bg-white/5 border-t-4 border-yellow-500 flex flex-col items-center justify-center p-8 bento-card border-x-0 border-b-0 shadow-2xl">
                     <span className="text-sm font-black text-yellow-500 truncate w-full text-center uppercase mb-2 italic">{MOCK_LEADERS[0].name}</span>
                     <span className="text-4xl text-impact text-white italic leading-none">14.5K</span>
                     <span className="text-technical text-yellow-500/40 mt-4 tracking-widest">RANK 1</span>
                  </div>
               </div>

               {/* 3rd Place */}
               <div className="flex flex-col items-center gap-6 animate-in slide-in-from-bottom-12 duration-500 w-1/3">
                  <div className="relative">
                     <div className="w-28 h-28 bento-card border-white/10 p-1.5 bg-black overflow-hidden relative">
                        <Image src={MOCK_LEADERS[2].avatar} alt="3rd" fill className="object-cover opacity-70" />
                     </div>
                     <div className="absolute -top-4 -right-4 w-10 h-10 bg-orange-700 text-sm font-black text-white flex items-center justify-center">03</div>
                  </div>
                  <div className="w-full h-24 bg-white/5 border-t-2 border-orange-700 flex flex-col items-center justify-center p-6 bento-card border-x-0 border-b-0">
                     <span className="text-technical text-white/40 truncate w-full text-center mb-2 tracking-tight">{MOCK_LEADERS[2].name}</span>
                     <span className="text-2xl text-impact text-white italic leading-none">12.8K</span>
                  </div>
               </div>
            </div>

            {/* LIST */}
            <div className="lg:col-span-7 flex flex-col gap-6 w-full">
               <div className="flex items-center justify-between px-2 mb-2">
                  <div className="flex items-center gap-4">
                     <Users className="w-5 h-5 text-white/20" />
                     <h3 className="text-technical text-white/40 tracking-[0.4em]">OTHER TOP NODES</h3>
                  </div>
                  <span className="text-technical text-white/20 tracking-[0.3em]">GLOBAL_SYNC_ACTIVE</span>
               </div>
               
               {MOCK_LEADERS.slice(3).map((leader) => (
                  <div key={leader.id} className="bento-card p-8 flex items-center justify-between bg-white/[0.02] border-white/5 hover:border-primary/40 group cursor-pointer transition-all">
                     <div className="flex items-center gap-10">
                        <span className="text-xl font-black text-white/20 w-10 italic">#{leader.id}</span>
                        <div className="w-16 h-16 bento-card border-white/10 p-1.5 bg-black group-hover:border-primary transition-all">
                           <Image src={leader.avatar} alt={leader.name} width={64} height={64} className="object-cover opacity-80" />
                        </div>
                        <div className="flex flex-col">
                           <span className="text-2xl text-impact text-white italic leading-none">{leader.name}</span>
                           <span className="text-technical text-white/20 mt-3 tracking-widest">LVL {Math.floor(Math.random() * 20) + 10}</span>
                        </div>
                     </div>
                     <div className="text-right flex items-center gap-12">
                        <div className="flex flex-col items-end">
                           <p className="text-3xl text-impact text-white leading-none italic">{(leader.score / 1000).toFixed(1)}K</p>
                           <span className="text-technical text-white/20 mt-3">CREDITS</span>
                        </div>
                        <div className="w-8 flex justify-center">
                          {leader.trend === 'up' && <ArrowUp className="w-6 h-6 text-primary" />}
                          {leader.trend === 'down' && <ArrowDown className="w-6 h-6 text-destructive" />}
                          {leader.trend === 'stable' && <div className="w-5 h-1 bg-white/20" />}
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
