
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Sword, Users, Shield, Zap, ChevronLeft, Target, Globe, Cpu, AlertTriangle, User, Coins } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function DuelsPage() {
  const router = useRouter();
  const { data, useEnergy } = useGameData();
  const [isSearching, setIsSearching] = useState(false);
  const [rival, setRival] = useState<any>(null);

  const startMatchmaking = () => {
    if (useEnergy(3)) {
      setIsSearching(true);
      setTimeout(() => {
        setRival({
          username: "Void_Rival_0x9",
          level: data.level + 2,
          avatar: "https://picsum.photos/seed/rival1/200/200",
          rank: "Gold II"
        });
        setTimeout(() => {
          router.push("/arena?mode=duel");
        }, 2000);
      }, 3000);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-24 w-full min-h-screen">
        <header className="p-4 lg:p-8 flex items-center justify-between sticky top-0 bg-background/40 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 hud-glass rounded-lg flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all border-white/10">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[9px] font-black text-secondary tracking-[0.5em] uppercase italic">Neural_Matchmaking</h1>
            <span className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter">1V1 Duels</span>
          </div>
          <div className="hud-glass px-4 py-2 flex items-center gap-3 border-secondary/20 shadow-lg">
            <Zap className="w-4 h-4 text-secondary fill-secondary/20" />
            <span className="text-[11px] font-black italic">{data.energy}/10</span>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-12 flex flex-col items-center justify-center gap-12 flex-1">
          
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
             {/* Player Card */}
             <div className="flex flex-col items-center gap-6">
                <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-[3rem] border-4 border-primary/40 p-2 bg-black/40 relative overflow-hidden group">
                   <Image src={data.avatar} alt="You" fill className="object-cover rounded-[2.5rem] opacity-80 group-hover:opacity-100 transition-opacity" />
                   <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>
                <div className="text-center">
                   <h3 className="text-2xl font-black italic uppercase tracking-tight">{data.username}</h3>
                   <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">YOU :: LVL {data.level}</p>
                </div>
             </div>

             <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
                   <Sword className={cn("w-8 h-8 text-white/20", isSearching && "text-secondary animate-spin")} />
                </div>
                <span className="text-[12px] font-black italic text-white/20 uppercase">VS</span>
             </div>

             {/* Rival Card */}
             <div className="flex flex-col items-center gap-6">
                <div className="w-32 h-32 lg:w-48 lg:h-48 rounded-[3rem] border-4 border-white/5 p-2 bg-black/40 relative overflow-hidden group">
                   {rival ? (
                      <>
                        <Image src={rival.avatar} alt="Rival" fill className="object-cover rounded-[2.5rem] animate-in zoom-in duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent" />
                      </>
                   ) : (
                      <div className="w-full h-full flex items-center justify-center bg-white/5 rounded-[2.5rem]">
                         <Users className="w-12 h-12 text-white/10" />
                      </div>
                   )}
                </div>
                <div className="text-center">
                   <h3 className={cn("text-2xl font-black italic uppercase tracking-tight transition-all", rival ? "text-white" : "text-white/10")}>
                      {rival ? rival.username : "FINDING..."}
                   </h3>
                   <p className="text-[10px] font-black text-secondary uppercase tracking-[0.3em]">
                      {rival ? `RIVAL :: LVL ${rival.level}` : "NEURAL_LINK_PENDING"}
                   </p>
                </div>
             </div>
          </div>

          <div className="w-full max-w-md flex flex-col gap-6">
             <div className="hud-panel p-6 border-secondary/20 text-center space-y-2">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Stakes</p>
                <div className="flex items-center justify-center gap-4">
                   <div className="flex items-center gap-2">
                      <Coins className="w-4 h-4 text-yellow-400" />
                      <span className="text-xl font-black italic">500</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-xl font-black italic">+250 XP</span>
                   </div>
                </div>
             </div>

             <button 
                onClick={startMatchmaking}
                disabled={isSearching || data.energy < 3}
                className={cn(
                  "w-full h-20 rounded-[2rem] font-headline font-black uppercase italic text-lg tracking-widest transition-all",
                  "bg-secondary text-black shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 active:scale-95 disabled:opacity-50"
                )}
             >
                {isSearching ? "SEARCHING..." : "ENTER DUEL (3 ENERGY)"}
             </button>
             
             <p className="text-[8px] font-black text-center text-white/20 uppercase tracking-[0.4em]">1v1 Ranked Rules Apply :: Winner takes all</p>
          </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
