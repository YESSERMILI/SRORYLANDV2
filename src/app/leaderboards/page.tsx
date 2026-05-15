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
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all">
             <ChevronLeft className="w-6 h-6 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-1">Global Rankings</h1>
              <span className="text-xl lg:text-3xl font-black uppercase tracking-tighter">Leaderboard</span>
           </div>
           <div className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center text-primary/40">
             <Trophy className="w-6 h-6" />
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-12 py-10 flex flex-col lg:grid lg:grid-cols-12 gap-12 flex-1">
          
          {/* Podium Section */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center min-h-[500px] relative">
             <div className="absolute inset-0 bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
             
             <div className="flex items-end justify-center gap-4 lg:gap-6 pt-24 w-full max-w-md">
               {/* 2nd Place */}
               <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-12 duration-700 flex-1">
                  <div className="relative">
                     <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-[2rem] border-2 border-white/10 p-1.5 bg-black/50 overflow-hidden relative group">
                        <Image src={MOCK_LEADERS[1].avatar} alt="2nd Place" fill className="object-cover rounded-[1.75rem] opacity-80 group-hover:opacity-100 transition-opacity" />
                     </div>
                     <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-400 rounded-xl flex items-center justify-center text-[11px] font-black text-black border-2 border-background shadow-xl">02</div>
                  </div>
                  <div className="w-full h-24 lg:h-32 glass-panel rounded-t-[2rem] flex flex-col items-center justify-center p-4 border-white/10 shadow-lg">
                     <span className="text-[10px] font-bold text-white/40 truncate w-full text-center uppercase tracking-tight">{MOCK_LEADERS[1].name}</span>
                     <div className="flex items-center gap-2 mt-2">
                        <Medal className="w-4 h-4 text-slate-400" />
                        <span className="text-lg font-black tracking-tighter">13.2K</span>
                     </div>
                  </div>
               </div>

               {/* 1st Place */}
               <div className="flex flex-col items-center gap-5 z-10 animate-in slide-in-from-bottom-16 duration-1000 relative flex-1">
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 pointer-events-none">
                    <div className="animate-float">
                      <Trophy className="w-14 h-14 lg:w-20 lg:h-20 text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.6)]" />
                    </div>
                  </div>
                  
                  <div className="w-24 h-24 lg:w-36 lg:h-36 rounded-[2.5rem] border-4 border-yellow-400/40 p-2 bg-black/60 overflow-hidden relative shadow-[0_0_80px_rgba(250,204,21,0.2)]">
                     <Image src={MOCK_LEADERS[0].avatar} alt="Winner" fill className="object-cover rounded-[2rem]" />
                  </div>
                  <div className="w-full h-32 lg:h-48 bg-gradient-to-t from-yellow-400/20 to-yellow-400/5 backdrop-blur-3xl rounded-t-[2.5rem] flex flex-col items-center justify-center p-6 border-t border-x border-yellow-400/30 shadow-2xl">
                     <span className="text-xs font-bold text-yellow-400/80 truncate w-full text-center uppercase tracking-tight mb-1">{MOCK_LEADERS[0].name}</span>
                     <div className="flex items-center gap-3">
                        <Trophy className="w-5 h-5 text-yellow-400" />
                        <span className="text-2xl lg:text-4xl font-black text-yellow-400 tracking-tighter leading-none">14.5K</span>
                     </div>
                     <span className="text-[9px] font-black text-yellow-400/40 mt-3 uppercase tracking-[0.4em]">RANK 1</span>
                  </div>
               </div>

               {/* 3rd Place */}
               <div className="flex flex-col items-center gap-4 animate-in slide-in-from-bottom-12 duration-500 flex-1">
                  <div className="relative">
                     <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-[2rem] border-2 border-white/10 p-1.5 bg-black/50 overflow-hidden relative">
                        <Image src={MOCK_LEADERS[2].avatar} alt="3rd Place" fill className="object-cover rounded-[1.75rem] opacity-70" />
                     </div>
                     <div className="absolute -top-3 -right-3 w-8 h-8 bg-orange-700 rounded-xl flex items-center justify-center text-[11px] font-black text-white border-2 border-background shadow-xl">03</div>
                  </div>
                  <div className="w-full h-20 lg:h-28 glass-panel rounded-t-[2rem] flex flex-col items-center justify-center p-4 border-white/10 shadow-lg">
                     <span className="text-[10px] font-bold text-white/40 truncate w-full text-center uppercase tracking-tight">{MOCK_LEADERS[2].name}</span>
                     <div className="flex items-center gap-2 mt-2">
                        <Medal className="w-4 h-4 text-orange-700" />
                        <span className="text-lg font-black tracking-tighter">12.8K</span>
                     </div>
                  </div>
               </div>
             </div>
          </div>

          {/* List Section */}
          <div className="lg:col-span-7 flex flex-col gap-8">
             {/* Player Personal Stat Card */}
             <div className="glass-panel rounded-3xl p-8 border-primary/20 flex items-center justify-between animate-in zoom-in duration-700 shadow-2xl bg-primary/[0.02]">
                <div className="flex items-center gap-8">
                   <div className="flex flex-col items-center">
                      <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">My Rank</span>
                      <span className="text-3xl font-black text-primary tracking-tighter">#42</span>
                   </div>
                   <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl overflow-hidden border-2 border-primary/20 p-1.5 bg-black/40 shadow-inner">
                      <Image src={data.avatar} alt="Your Avatar" width={80} height={80} className="object-cover rounded-xl" />
                   </div>
                   <div className="flex flex-col">
                      <span className="font-black text-lg lg:text-2xl uppercase tracking-tight">{data.username}</span>
                      <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Master Division</span>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-2xl lg:text-4xl font-black tracking-tighter text-white">1,850 Pts</p>
                   <div className="flex items-center gap-2 mt-2 justify-end">
                      <span className="text-[10px] font-bold text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20 flex items-center gap-1.5">
                         <ArrowUp className="w-3 h-3" /> +2 Places
                      </span>
                   </div>
                </div>
             </div>

             {/* Table List */}
             <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between px-4 mb-2">
                   <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 text-white/20" />
                      <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Other Top Players</h3>
                   </div>
                   <span className="text-[10px] font-bold text-white/20 uppercase">Global Sync Active</span>
                </div>
                
                {MOCK_LEADERS.slice(3).map((leader) => (
                   <div key={leader.id} className="glass-panel rounded-2xl p-5 flex items-center justify-between border-white/5 hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 group cursor-pointer shadow-lg">
                      <div className="flex items-center gap-6 lg:gap-10">
                         <span className="text-sm font-black text-white/20 w-6 italic">#{leader.id}</span>
                         <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl overflow-hidden border border-white/10 p-1 bg-black/40 group-hover:border-primary/20 transition-all">
                            <Image src={leader.avatar} alt={leader.name} width={56} height={56} className="object-cover rounded-lg opacity-80 group-hover:opacity-100" />
                         </div>
                         <div className="flex flex-col">
                            <span className="font-black uppercase text-sm lg:text-lg tracking-tight">{leader.name}</span>
                            <span className="text-[9px] font-bold text-white/20 uppercase tracking-wider">Level {Math.floor(Math.random() * 20) + 10}</span>
                         </div>
                      </div>
                      <div className="text-right flex items-center gap-8">
                         <div className="flex flex-col items-end">
                            <p className="text-lg lg:text-2xl font-black tracking-tighter">{(leader.score / 1000).toFixed(1)}K</p>
                            <span className="text-[9px] font-bold text-white/20 uppercase">Points</span>
                         </div>
                         <div className="w-10 flex justify-center">
                           {leader.trend === 'up' && <ArrowUp className="w-5 h-5 text-green-500 drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]" />}
                           {leader.trend === 'down' && <ArrowDown className="w-5 h-5 text-destructive drop-shadow-[0_0_10px_rgba(239,68,68,0.4)]" />}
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
