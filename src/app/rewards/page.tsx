"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Ticket, Gift, Clock, Sparkles, ChevronLeft, ShoppingCart, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { GameButton } from "@/components/game/GameButton";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const PRIZES = PlaceHolderImages.filter(img => img.id.includes('reward'));

export default function RewardsPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36 max-w-md mx-auto w-full">
        {/* Marketplace Header */}
        <header className="p-6 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5">
           <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center active:scale-90 transition-all">
             <ChevronLeft className="w-6 h-6" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="font-headline font-black uppercase tracking-[0.3em] text-[10px] text-primary">IQ Marketplace</h1>
              <span className="text-sm font-black italic uppercase tracking-tight">Exchange Loot</span>
           </div>
           <div className="glass px-4 py-2 rounded-2xl flex items-center gap-3 border-yellow-400/20 shadow-lg">
            <Coins className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
            <span className="text-xs font-black font-headline tracking-tighter">{data.coins}</span>
          </div>
        </header>

        <div className="px-6 space-y-10 overflow-y-auto no-scrollbar pt-8 flex-1">
           
           {/* Daily Rewards Strip */}
           <section className="space-y-5">
              <div className="flex items-center justify-between px-2">
                 <h3 className="text-[9px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Daily Check-in</h3>
                 <span className="text-[10px] font-black text-secondary uppercase italic">Node 4 of 7 Active</span>
              </div>
              <div className="glass rounded-[2.5rem] p-6 border-white/10 shadow-xl space-y-6">
                <div className="flex justify-between gap-2 overflow-x-auto pb-2 no-scrollbar">
                   {[...Array(7)].map((_, i) => (
                      <div key={i} className={cn(
                         "min-w-[60px] aspect-square rounded-[1.25rem] glass border-white/5 flex flex-col items-center justify-center gap-1.5 transition-all duration-500",
                         i < 3 && "bg-primary/20 border-primary/50 shadow-[0_0_15px_rgba(167,139,250,0.3)]",
                         i === 3 && "bg-secondary/20 border-secondary/50 animate-pulse shadow-[0_0_15px_rgba(6,182,212,0.3)] scale-110",
                         i > 3 && "opacity-40"
                      )}>
                         {i < 3 ? <CheckCircle2 className="w-6 h-6 text-primary" /> : i === 3 ? <Gift className="w-6 h-6 text-secondary" /> : <Clock className="w-5 h-5 text-white/10" />}
                         <span className={cn("text-[8px] font-black uppercase tracking-tighter", i === 3 ? "text-secondary" : "text-white/40")}>Day {i + 1}</span>
                      </div>
                   ))}
                </div>
                <GameButton className="w-full h-14" variant="secondary" glow>Claim Daily: 50 Credits</GameButton>
              </div>
           </section>

           {/* Grand Prize HUD */}
           <section className="space-y-5">
              <div className="flex items-center gap-3 px-2">
                <Trophy className="w-4 h-4 text-yellow-400/60" />
                <h3 className="text-[9px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Premium Raffles</h3>
              </div>
              <div className="grid grid-cols-1 gap-5">
                 {PRIZES.map((prize) => (
                    <div key={prize.id} className="glass rounded-[2.5rem] overflow-hidden flex border-white/10 hover:border-primary/30 transition-all duration-500 group shadow-xl hover:scale-[1.02]">
                       <div className="w-2/5 aspect-square relative shrink-0 bg-black/40 p-0.5">
                          <Image src={prize.imageUrl} alt={prize.description} fill className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80" />
                          <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
                       </div>
                       <div className="flex-1 p-6 flex flex-col justify-between">
                          <div className="space-y-1">
                             <h4 className="font-black font-headline italic uppercase text-base leading-tight tracking-tight">{prize.description}</h4>
                             <p className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-black">2,480 Nodes Entered</p>
                          </div>
                          <div className="flex items-center justify-between mt-6">
                             <div className="flex items-center gap-2 text-secondary font-black text-xs italic tracking-tighter">
                                <Ticket className="w-4 h-4 fill-secondary/20" /> 1 Ticket
                             </div>
                             <button className="px-5 py-2 glass rounded-xl text-[9px] font-black uppercase tracking-widest text-primary hover:bg-primary/10 transition-colors border-primary/20">Enter Draw</button>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </section>

           {/* Consumables HUD */}
           <section className="space-y-5 pb-12">
              <div className="flex items-center gap-3 px-2">
                <ShoppingCart className="w-4 h-4 text-white/40" />
                <h3 className="text-[9px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Tactical Gear</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="glass p-5 rounded-[2.25rem] border-white/10 flex flex-col items-center gap-4 text-center group cursor-pointer hover:border-primary/40 transition-all shadow-lg active:scale-95">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-inner group-hover:scale-110 transition-transform">
                       <Sparkles className="w-7 h-7 text-primary" />
                    </div>
                    <div className="space-y-1">
                       <h5 className="text-xs font-black uppercase italic tracking-tight">Double XP</h5>
                       <p className="text-[8px] text-white/30 uppercase tracking-widest font-black">3 Match Burst</p>
                    </div>
                    <div className="flex items-center gap-2 font-black text-xs text-yellow-400 italic">
                       <Coins className="w-3.5 h-3.5" /> 500
                    </div>
                 </div>
                 <div className="glass p-5 rounded-[2.25rem] border-white/10 flex flex-col items-center gap-4 text-center group cursor-pointer hover:border-secondary/40 transition-all shadow-lg active:scale-95">
                    <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-inner group-hover:scale-110 transition-transform">
                       <Clock className="w-7 h-7 text-secondary" />
                    </div>
                    <div>
                       <h5 className="text-xs font-black uppercase italic tracking-tight">Time Lock</h5>
                       <p className="text-[8px] text-white/30 uppercase tracking-widest font-black">Pause Timer 1x</p>
                    </div>
                    <div className="flex items-center gap-2 font-black text-xs text-yellow-400 italic">
                       <Coins className="w-3.5 h-3.5" /> 250
                    </div>
                 </div>
              </div>
           </section>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}