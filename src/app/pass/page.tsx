"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Zap, Lock, CheckCircle2, Trophy, Coins, Box, ChevronLeft, Star, Package } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";

const TIERS = [
  { level: 1, reward: "100 Credits", icon: Coins, free: true, claimed: true },
  { level: 2, reward: "Neural Crate", icon: Box, free: true, claimed: true },
  { level: 3, reward: "Stealth Avatar", icon: Star, free: false, claimed: false },
  { level: 4, reward: "500 Credits", icon: Coins, free: true, claimed: false },
  { level: 5, reward: "Elite Token", icon: Zap, free: false, claimed: false },
  { level: 6, reward: "Tactical Vault", icon: Package, free: false, claimed: false },
  { level: 7, reward: "1000 Credits", icon: Coins, free: true, claimed: false },
  { level: 8, reward: "Sector Gear", icon: Trophy, free: false, claimed: false },
];

export default function PassPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-20 w-full min-h-screen">
        <header className="p-4 lg:p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/[0.03] w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-9 h-9 hud-panel rounded flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-4 h-4 text-white/40" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[8px] font-technical text-primary tracking-[0.4em] uppercase italic">Neural_Pass</h1>
            <span className="text-sm font-black italic uppercase">Season_01 Stealth</span>
          </div>
          <div className="w-9 h-9 hud-panel rounded flex items-center justify-center">
             <Star className="w-4 h-4 text-yellow-400" />
          </div>
        </header>

        <div className="w-full max-w-4xl mx-auto px-4 lg:px-6 py-8 flex flex-col gap-8 flex-1">
          {/* Header Stats */}
          <div className="hud-panel p-6 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6 border-primary/20 bg-primary/[0.02]">
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded border-2 border-primary/40 flex items-center justify-center bg-black/40 relative">
                   <Zap className="w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(0,242,255,0.5)]" />
                   <div className="absolute -bottom-2 -right-2 bg-primary text-black text-[10px] font-black px-2 py-0.5 rounded italic">LVL {data.passLevel}</div>
                </div>
                <div className="space-y-1">
                   <h3 className="text-xl font-black italic uppercase leading-none">STEALTH COMMANDER</h3>
                   <div className="flex items-center gap-3">
                      <SegmentedProgress value={data.passXp / 10} segments={10} className="h-1 w-32" />
                      <span className="text-[9px] font-black italic text-white/40">{data.passXp}/1000 XP</span>
                   </div>
                </div>
             </div>
             <button className="h-12 px-8 bg-yellow-400 text-black font-black uppercase italic tracking-widest text-[10px] rounded hover:scale-105 transition-all">UPGRADE_PREMIUM</button>
          </div>

          {/* Tier Track */}
          <div className="flex flex-col gap-3 pb-12">
             <div className="flex items-center justify-between px-2 mb-2">
                <span className="text-[7px] font-technical text-white/20 uppercase tracking-[0.3em]">Tier Progression Grid</span>
                <span className="text-[7px] font-technical text-white/20 uppercase tracking-[0.3em]">Season Ends in 12D</span>
             </div>
             
             {TIERS.map((tier) => {
                const isUnlocked = data.passLevel >= tier.level;
                const isClaimed = tier.claimed;

                return (
                   <div key={tier.level} className={cn(
                      "hud-panel p-4 rounded-lg flex items-center justify-between group transition-all",
                      !isUnlocked && "opacity-40 grayscale-[0.5]"
                   )}>
                      <div className="flex items-center gap-6">
                         <div className="w-10 text-[10px] font-black italic text-white/20">#{tier.level}</div>
                         <div className="w-12 h-12 rounded hud-panel flex items-center justify-center bg-black/40 relative">
                            <tier.icon className={cn("w-5 h-5", isUnlocked ? "text-primary" : "text-white/20")} />
                            {!tier.free && <div className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-black rounded-full p-0.5"><Lock className="w-2.5 h-2.5" /></div>}
                         </div>
                         <div className="flex flex-col">
                            <span className="text-[10px] font-black italic uppercase">{tier.reward}</span>
                            <span className="text-[7px] font-technical text-white/20 uppercase">{tier.free ? "FREE_TIER" : "PREMIUM_TIER"}</span>
                         </div>
                      </div>
                      <div className="flex items-center gap-4">
                         {isClaimed ? (
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                         ) : isUnlocked ? (
                            <button className="h-8 px-4 bg-primary/10 border border-primary/40 text-primary text-[8px] font-technical uppercase hover:bg-primary/20 transition-all italic">CLAIM_ITEM</button>
                         ) : (
                            <Lock className="w-4 h-4 text-white/10" />
                         )}
                      </div>
                   </div>
                );
             })}
          </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
