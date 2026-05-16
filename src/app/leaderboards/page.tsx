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
    <SceneContainer className="bg-black">
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-32 w-full min-h-screen">
        
        {/* HEADER */}
        <header className="p-10 lg:p-16 flex items-center justify-between sticky top-0 bg-black/90 backdrop-blur-2xl z-50 w-full max-w-[1600px] mx-auto border-b-4 border-white/5">
           <Link href="/home" className="w-16 h-16 bento-card flex items-center justify-center hover:bg-white hover:text-black transition-all border-2">
             <ChevronLeft className="w-8 h-8" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-technical text-primary mb-2 tracking-[0.8em]">GLOBAL_NODES</h1>
              <span className="text-6xl text-impact text-white italic">LEADERBOARD</span>
           </div>
           <div className="w-16 h-16 bento-card flex items-center justify-center text-primary glow-primary border-none bg-primary/10">
             <Trophy className="w-8 h-8" />
           </div>
        </header>

        <div className="w-full max-w-[1600px] mx-auto px-10 lg:px-16 py-16 flex flex-col gap-20 flex-1">
          
          {/* MY RANK MODULE */}
          <div className="bento-card bg-primary p-16 flex flex-col md:flex-row items-center justify-between gap-16 animate-in zoom-in duration-1000 glow-primary border-none">
             <div className="flex items-center gap-16">
                <div className="flex flex-col items-center">
                   <span className="text-technical text-black/60 tracking-[0.4em] mb-4">MY_RANK</span>
                   <span className="text-8xl font-impact text-black italic leading-none">#42</span>
                </div>
                <div className="w-32 h-32 bento-card border-black/20 p-2 bg-black shadow-2xl">
                   <Image src={data.avatar} alt="You" width={128} height={128} className="object-cover" />
                </div>
                <div className="flex flex-col">
                   <span className="text-6xl text-impact text-black italic">./{data.username}</span>
                   <span className="text-technical text-black/60 tracking-[0.4em] mt-4 uppercase">MASTER_DIVISION_LOG</span>
                </div>
             </div>
             <div className="text-right">
                <p className="text-8xl text-impact text-black italic leading-none">1,850</p>
                <div className="flex items-center gap-4 mt-6 justify-end">
                   <div className="flex items-center gap-3 px-6 py-2 bg-black text-primary text-technical border border-white/10 leading-none">
                      <ArrowUp className="w-5 h-5" /> +2 NODES
                   </div>
                </div>
             </div>
          </div>

          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-16 items-end">
            {/* PODIUM */}
            <div className="lg:col-span-5 flex items-end justify-center gap-10 pt-16">
               {/* 2nd Place */}
               <div className="flex flex-col items-center gap-8 animate-in slide-in-from-bottom-12 duration-700 w-1/3">
                  <div className="relative">
                     <div className="w-32 h-32 bento-card border-white/10 p-2 bg-black overflow-hidden relative group">
                        <Image src={MOCK_LEADERS[1].avatar} alt="2nd" fill className="object-cover opacity-80" />
                     </div>
                     <div className="absolute -top-6 -right-6 w-12 h-12 bg-slate-400 text-lg font-black text-black flex items-center justify-center">02</div>
                  </div>
                  <div className="w-full h-32 bg-white/5 border-t-4 border-slate-400 flex flex-col items-center justify-center p-8 bento-card border-x-0 border-b-0">
                     <span className="text-technical text-white/40 truncate w-full text-center mb-3 tracking-tight">{MOCK_LEADERS[1].name}</span>
                     <span className="text-4xl text-impact text-white italic leading-none">13.2K</span>
                  </div>
               </div>

               {/* 1st Place */}
               <div className="flex flex-col items-center gap-10 z-10 animate-in slide-in-from-bottom-24 duration-1000 w-1/3">
                  <Trophy className="w-20 h-20 text-yellow-500 animate-float drop-shadow-[0_0_20px_rgba(234,179,8,0.5)]" />
                  <div className="w-44 h-44 bento-card border-yellow-500/40 p-3 bg-black overflow-hidden relative glow-primary">
                     <Image src={MOCK_LEADERS[0].avatar} alt="Winner" fill className="object-cover" />
                  </div>
                  <div className="w-full h-44 bg-white/5 border-t-8 border-yellow-500 flex flex-col items-center justify-center p-10 bento-card border-x-0 border-b-0 shadow-3xl">
                     <span className="text-lg font-black text-yellow-500 truncate w-full text-center uppercase mb-4 italic leading-none">{MOCK_LEADERS[0].name}</span>
                     <span className="text-6xl text-impact text-white italic leading-none">14.5K</span>
                     <span className="text-technical text-yellow-500/40 mt-6 tracking-[0.5em]">ELITE_01</span>
                  </div>
               </div>

               {/* 3rd Place */}
               <div className="flex flex-col items-center gap-8 animate-in slide-in-from-bottom-12 duration-500 w-1/3">
                  <div className="relative">
                     <div className="w-32 h-32 bento-card border-white/10 p-2 bg-black overflow-hidden relative">
                        <Image src={MOCK_LEADERS[2].avatar} alt="3rd" fill className="object-cover opacity-70" />
                     </div>
                     <div className="absolute -top-6 -right-6 w-12 h-12 bg-orange-700 text-lg font-black text-white flex items-center justify-center">03</div>
                  </div>
                  <div className="w-full h-28 bg-white/5 border-t-4 border-orange-700 flex flex-col items-center justify-center p-8 bento-card border-x-0 border-b-0">
                     <span className="text-technical text-white/40 truncate w-full text-center mb-3 tracking-tight">{MOCK_LEADERS[2].name}</span>
                     <span className="text-4xl text-impact text-white italic leading-none">12.8K</span>
                  </div>
               </div>
            </div>

            {/* LIST */}
            <div className="lg:col-span-7 flex flex-col gap-8 w-full">
               <div className="flex items-center justify-between px-2 mb-4">
                  <div className="flex items-center gap-6">
                     <Users className="w-6 h-6 text-white/20" />
                     <h3 className="text-technical text-white/40 tracking-[0.6em] uppercase">SYSTEM_NODES</h3>
                  </div>
                  <span className="text-technical text-white/20 tracking-[0.4em]">SYNC_READY</span>
               </div>
               
               {MOCK_LEADERS.slice(3).map((leader) => (
                  <div key={leader.id} className="bento-card p-10 flex items-center justify-between bg-white/5 border-2 border-white/10 hover:border-primary/50 group cursor-pointer transition-all shadow-xl">
                     <div className="flex items-center gap-12">
                        <span className="text-3xl font-black text-white/20 w-12 italic">#{leader.id}</span>
                        <div className="w-20 h-20 bento-card border-white/20 p-2 bg-black group-hover:border-primary transition-all border-2">
                           <Image src={leader.avatar} alt={leader.name} width={80} height={80} className="object-cover opacity-80" />
                        </div>
                        <div className="flex flex-col">
                           <span className="text-4xl text-impact text-white italic leading-none">{leader.name}</span>
                           <span className="text-technical text-white/20 mt-4 uppercase">LVL {Math.floor(Math.random() * 20) + 10}_DATA</span>
                        </div>
                     </div>
                     <div className="text-right flex items-center gap-16">
                        <div className="flex flex-col items-end">
                           <p className="text-5xl text-impact text-white leading-none italic">{(leader.score / 1000).toFixed(1)}K</p>
                           <span className="text-technical text-white/20 mt-4 uppercase">CREDITS</span>
                        </div>
                        <div className="w-10 flex justify-center">
                          {leader.trend === 'up' && <ArrowUp className="w-8 h-8 text-primary glow-primary" />}
                          {leader.trend === 'down' && <ArrowDown className="w-8 h-8 text-destructive" />}
                          {leader.trend === 'stable' && <div className="w-8 h-2 bg-white/20" />}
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