
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, ArrowUp, ArrowDown, ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MOCK_LEADERS = [
  { id: 1, name: "CypherNode", score: 14500, avatar: "https://picsum.photos/seed/33/100/100", trend: 'up' },
  { id: 2, name: "NeonGhost", score: 13200, avatar: "https://picsum.photos/seed/44/100/100", trend: 'down' },
  { id: 3, name: "VoidWalker", score: 12800, avatar: "https://picsum.photos/seed/55/100/100", trend: 'stable' },
  { id: 4, name: "Solaris_99", score: 11500, avatar: "https://picsum.photos/seed/66/100/100", trend: 'up' },
  { id: 5, name: "GlitchMaster", score: 10200, avatar: "https://picsum.photos/seed/77/100/100", trend: 'up' },
  { id: 6, name: "X_Astro", score: 9800, avatar: "https://picsum.photos/seed/88/100/100", trend: 'down' },
  { id: 7, name: "ZionCore", score: 8500, avatar: "https://picsum.photos/seed/22/100/100", trend: 'stable' },
];

export default function LeaderboardsPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32">
        <div className="p-6 flex items-center justify-between">
           <Link href="/home" className="w-10 h-10 glass rounded-xl flex items-center justify-center">
             <ChevronLeft className="w-5 h-5" />
           </Link>
           <h1 className="font-headline font-black uppercase tracking-wider text-lg">Global Arena</h1>
           <div className="w-10" />
        </div>

        {/* Podium */}
        <div className="px-6 flex items-end justify-center gap-2 pt-8 pb-12 relative overflow-hidden">
           {/* Background Highlights */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
           
           {/* 2nd Place */}
           <div className="flex flex-col items-center gap-2 animate-in slide-in-from-bottom-8 duration-700">
              <div className="relative">
                 <div className="w-14 h-14 rounded-full border-2 border-slate-400 overflow-hidden">
                    <Image src={MOCK_LEADERS[1].avatar} alt="Avatar" width={56} height={56} className="object-cover" />
                 </div>
                 <div className="absolute -top-1 -right-1 w-5 h-5 bg-slate-400 rounded-full flex items-center justify-center text-[10px] font-black">2</div>
              </div>
              <div className="w-20 h-24 glass rounded-t-xl flex flex-col items-center justify-end p-2 border-slate-400/30">
                 <span className="text-[10px] font-black truncate w-full text-center">NeonGhost</span>
                 <span className="text-[8px] font-bold text-slate-400">13.2K</span>
              </div>
           </div>

           {/* 1st Place */}
           <div className="flex flex-col items-center gap-2 z-10 animate-in slide-in-from-bottom-12 duration-1000">
              <div className="relative scale-125 mb-4">
                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-yellow-400">
                    <Trophy className="w-6 h-6 animate-bounce" />
                 </div>
                 <div className="w-16 h-16 rounded-full border-4 border-yellow-400 overflow-hidden shadow-[0_0_20px_rgba(250,204,21,0.5)]">
                    <Image src={MOCK_LEADERS[0].avatar} alt="Avatar" width={64} height={64} className="object-cover" />
                 </div>
                 <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-[12px] font-black text-black">1</div>
              </div>
              <div className="w-24 h-32 bg-gradient-to-t from-yellow-400/40 to-yellow-400/10 backdrop-blur-md rounded-t-2xl flex flex-col items-center justify-end p-2 border-t-2 border-x-2 border-yellow-400/50">
                 <span className="text-[12px] font-black truncate w-full text-center">CypherNode</span>
                 <span className="text-[10px] font-bold text-yellow-400">14.5K</span>
              </div>
           </div>

           {/* 3rd Place */}
           <div className="flex flex-col items-center gap-2 animate-in slide-in-from-bottom-8 duration-500">
              <div className="relative">
                 <div className="w-12 h-12 rounded-full border-2 border-orange-600 overflow-hidden">
                    <Image src={MOCK_LEADERS[2].avatar} alt="Avatar" width={48} height={48} className="object-cover" />
                 </div>
                 <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-600 rounded-full flex items-center justify-center text-[8px] font-black">3</div>
              </div>
              <div className="w-18 h-20 glass rounded-t-xl flex flex-col items-center justify-end p-2 border-orange-600/30">
                 <span className="text-[10px] font-black truncate w-full text-center">VoidWalker</span>
                 <span className="text-[8px] font-bold text-orange-600">12.8K</span>
              </div>
           </div>
        </div>

        {/* User Rank Standout */}
        <div className="px-6 mb-4">
           <div className="glass rounded-2xl p-4 border-primary/50 shadow-[0_0_15px_rgba(139,92,246,0.2)] flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <span className="text-sm font-black text-primary">#42</span>
                 <div className="w-10 h-10 rounded-xl overflow-hidden border border-primary">
                    <Image src={data.avatar} alt="Avatar" width={40} height={40} className="object-cover" />
                 </div>
                 <span className="font-bold text-sm">{data.username} (You)</span>
              </div>
              <div className="text-right">
                 <p className="text-xs font-black font-headline">{(data.level * 1000 + data.xp) / 10}K</p>
                 <span className="text-[8px] font-black uppercase tracking-widest text-primary flex items-center justify-end gap-1">
                    <ArrowUp className="w-2 h-2" /> 2 Pos
                 </span>
              </div>
           </div>
        </div>

        {/* Other List */}
        <div className="px-6 space-y-2 flex-1 overflow-y-auto no-scrollbar">
           {MOCK_LEADERS.slice(3).map((leader) => (
              <div key={leader.id} className="glass rounded-xl p-3 flex items-center justify-between border-white/5 opacity-80 hover:opacity-100 transition-opacity">
                 <div className="flex items-center gap-4">
                    <span className="text-xs font-black text-muted-foreground w-4">{leader.id}</span>
                    <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10">
                       <Image src={leader.avatar} alt="Avatar" width={32} height={32} className="object-cover" />
                    </div>
                    <span className="font-bold text-xs">{leader.name}</span>
                 </div>
                 <div className="text-right flex items-center gap-3">
                    <p className="text-[10px] font-black">{leader.score / 1000}K</p>
                    {leader.trend === 'up' && <ArrowUp className="w-3 h-3 text-green-400" />}
                    {leader.trend === 'down' && <ArrowDown className="w-3 h-3 text-red-400" />}
                    {leader.trend === 'stable' && <div className="w-3 h-0.5 bg-muted-foreground rounded-full" />}
                 </div>
              </div>
           ))}
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
