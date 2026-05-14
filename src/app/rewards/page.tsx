
"use client";

import { useState } from "react";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Ticket, Gift, Clock, Sparkles, ChevronLeft, ChevronRight,
  CheckCircle2, Star, Zap, ShoppingBag, Trophy, Shield, 
  Wifi, CreditCard, Monitor, MessageSquare, Box, Package
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

const PRIZES = PlaceHolderImages.filter(img => img.id.includes('reward'));

export default function RewardsPage() {
  const { data, openBox } = useGameData();
  const [opening, setOpening] = useState(false);
  const [loot, setLoot] = useState<{coins: number, xp: number} | null>(null);

  const handleOpenBox = () => {
    if ((data.inventory?.boxes || 0) > 0 && !opening) {
      setOpening(true);
      setLoot(null);
      setTimeout(() => {
        const result = openBox();
        setLoot(result);
        setOpening(false);
      }, 2000);
    }
  };

  const CATEGORIES = [
    { id: 'telecom', label: 'Operator Perks', icon: Wifi, color: 'text-primary' },
    { id: 'hardware', label: 'Gear Shop', icon: Monitor, color: 'text-secondary' },
    { id: 'digital', label: 'Vouchers', icon: CreditCard, color: 'text-yellow-400' },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36 lg:pb-0 lg:pl-24 w-full min-h-screen">
        <header className="p-6 lg:p-10 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 hud-glass rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all group">
             <ChevronLeft className="w-6 h-6 group-hover:text-primary transition-colors" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="font-headline font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs text-primary italic">The Vault</h1>
              <span className="text-sm lg:text-2xl font-black italic uppercase tracking-tighter">Rewards & Loot</span>
           </div>
           <div className="flex items-center gap-3">
              <div className="hud-panel px-4 py-2 flex items-center gap-3 border-yellow-400/20">
                <Coins className="w-5 h-5 text-yellow-400 fill-yellow-400/20" />
                <span className="text-sm lg:text-lg font-black font-headline italic tracking-tighter">{data.coins.toLocaleString()}</span>
              </div>
              <div className="hud-panel px-4 py-2 flex items-center gap-3 border-primary/20">
                <Ticket className="w-5 h-5 text-primary fill-primary/20" />
                <span className="text-sm lg:text-lg font-black font-headline italic tracking-tighter">{data.tickets}</span>
              </div>
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-6 flex flex-col lg:grid lg:grid-cols-12 gap-12 overflow-y-auto no-scrollbar flex-1 pb-32">
           <div className="lg:col-span-4 flex flex-col gap-10">
              
              {/* Loot Crate Section */}
              <section className="space-y-6">
                 <div className="flex items-center gap-3 px-2">
                    <Box className="w-5 h-5 text-secondary" />
                    <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Quantum Crates</h3>
                 </div>
                 <div className="hud-panel rounded-[2.5rem] p-8 border-secondary/30 flex flex-col items-center gap-8 relative overflow-hidden bg-black/60 group">
                    <div className="absolute inset-0 bg-secondary/5 group-hover:bg-secondary/10 transition-colors pointer-events-none" />
                    
                    <div className="relative">
                      {opening && (
                        <div className="absolute inset-0 bg-secondary/20 blur-3xl animate-pulse rounded-full" />
                      )}
                      <div className={cn(
                        "w-32 h-32 lg:w-40 lg:h-40 flex items-center justify-center relative z-10 transition-all duration-700",
                        opening ? "scale-110 rotate-12" : "group-hover:scale-105"
                      )}>
                        <Package className={cn(
                          "w-full h-full text-secondary drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]",
                          opening && "animate-bounce"
                        )} />
                      </div>
                    </div>

                    <div className="text-center space-y-2">
                      <p className="text-2xl font-black italic uppercase tracking-tighter">Available: {data.inventory?.boxes || 0}</p>
                      <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest italic">Common Crate Tier I</p>
                    </div>

                    {loot && (
                      <div className="absolute inset-0 bg-black/90 z-20 flex flex-col items-center justify-center p-6 animate-in zoom-in duration-500 rounded-[2.5rem]">
                        <Sparkles className="w-12 h-12 text-yellow-400 mb-4 animate-pulse" />
                        <h4 className="text-xl font-black italic uppercase text-primary mb-6">Extraction Complete</h4>
                        <div className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <Coins className="w-6 h-6 text-yellow-400" />
                            <span className="text-lg font-black italic">+{loot.coins}</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <Zap className="w-6 h-6 text-primary" />
                            <span className="text-lg font-black italic">+{loot.xp}</span>
                          </div>
                        </div>
                        <button onClick={() => setLoot(null)} className="mt-8 text-[9px] font-black uppercase tracking-widest text-white/40 hover:text-white">Close Payload</button>
                      </div>
                    )}

                    <GameButton 
                      className="w-full h-14 rounded-2xl text-[11px] italic" 
                      variant="secondary" 
                      onClick={handleOpenBox}
                      disabled={(data.inventory?.boxes || 0) === 0 || opening}
                    >
                      {opening ? "EXTRACTING..." : "OPEN CRATE"}
                    </GameButton>
                 </div>
              </section>

              <section className="space-y-6">
                 <div className="flex items-center gap-3 px-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Daily Sync</h3>
                 </div>
                 <div className="hud-panel rounded-[2.5rem] p-8 border-primary/30 space-y-8 relative overflow-hidden bg-black/60">
                    <div className="grid grid-cols-4 gap-3 relative z-10">
                       {[...Array(7)].map((_, i) => (
                          <div key={i} className={cn(
                             "aspect-square rounded-xl hud-glass border-white/5 flex flex-col items-center justify-center gap-1.5 transition-all",
                             i < 1 && "bg-primary/20 border-primary/40",
                             i === 1 && "bg-secondary/20 border-secondary/50 animate-pulse",
                             i > 1 && "opacity-30"
                          )}>
                             {i < 1 ? <CheckCircle2 className="w-5 h-5 text-primary" /> : <span className="text-[7px] font-black uppercase text-white/40">D{i + 1}</span>}
                          </div>
                       ))}
                    </div>
                    <button className="w-full h-14 rounded-2xl bg-primary/10 border border-primary/30 text-primary font-black italic text-xs uppercase tracking-widest hover:bg-primary/20 transition-all">Claim Day 2 Bonus</button>
                 </div>
              </section>
           </div>

           <div className="lg:col-span-8 flex flex-col gap-12">
              <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
                 {CATEGORIES.map((cat) => (
                    <button key={cat.id} className="hud-glass px-6 py-3 rounded-2xl flex items-center gap-3 border-white/5 hover:border-white/20 transition-all shrink-0">
                       <cat.icon className={cn("w-4 h-4", cat.color)} />
                       <span className="text-[10px] font-black uppercase tracking-widest italic">{cat.label}</span>
                    </button>
                 ))}
              </div>

              <section className="space-y-6">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                       <Trophy className="w-5 h-5 text-yellow-400" />
                       <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Premium Raffles</h3>
                    </div>
                    <span className="text-[10px] font-black text-secondary flex items-center gap-1 cursor-pointer hover:neon-text-secondary transition-all italic">VIEW ALL <ChevronRight className="w-3 h-3" /></span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PRIZES.map((prize) => (
                       <div key={prize.id} className="relative group rounded-[2.5rem] overflow-hidden hud-panel border-white/5 hover:border-primary/40 transition-all duration-700 shadow-2xl">
                          <div className="aspect-[16/10] relative overflow-hidden bg-black/40">
                             <Image src={prize.imageUrl} alt={prize.description} fill className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                          </div>
                          <div className="p-6 space-y-4">
                             <h4 className="text-xl font-black italic uppercase tracking-tight leading-none">{prize.description}</h4>
                             <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <div className="flex items-center gap-2 text-secondary font-black text-lg italic">
                                   <Ticket className="w-4 h-4" /> 1 Ticket
                                </div>
                                <button className="h-10 px-6 rounded-xl bg-white/5 border border-white/10 text-[9px] font-black uppercase italic hover:bg-primary hover:text-black transition-all">Enter Draw</button>
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-6 pb-20">
                 <div className="flex items-center gap-3 px-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Data Vault</h3>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                       { name: '5GB DATA', cost: 1200, icon: Wifi, color: 'text-primary' },
                       { name: '100 SMS', cost: 450, icon: MessageSquare, color: 'text-secondary' },
                       { name: '24H SPEED', cost: 2500, icon: Zap, color: 'text-yellow-400' },
                       { name: 'DOUBLE XP', cost: 500, icon: Shield, color: 'text-primary' },
                    ].map((perk, i) => (
                       <div key={i} className="hud-panel p-6 rounded-[2rem] flex flex-col items-center gap-4 text-center border-white/5 group hover:border-primary/30 transition-all cursor-pointer">
                          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                             <perk.icon className={cn("w-6 h-6", perk.color)} />
                          </div>
                          <h5 className="text-xs font-black italic uppercase tracking-tight leading-none">{perk.name}</h5>
                          <div className="flex items-center justify-center gap-1.5 text-[10px] font-black text-yellow-400">
                             <Coins className="w-3 h-3" /> {perk.cost}
                          </div>
                       </div>
                    ))}
                 </div>
              </section>
           </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
