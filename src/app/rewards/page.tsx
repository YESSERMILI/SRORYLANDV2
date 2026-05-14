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
    { id: 'telecom', label: 'Operator', icon: Wifi, color: 'text-primary' },
    { id: 'hardware', label: 'Gear', icon: Monitor, color: 'text-secondary' },
    { id: 'digital', label: 'Vouchers', icon: CreditCard, color: 'text-yellow-400' },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-20 w-full min-h-screen">
        <header className="p-4 lg:p-8 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-10 h-10 glass-panel rounded flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all">
             <ChevronLeft className="w-5 h-5 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[8px] font-technical text-primary italic">VAULT_SYSTEM</h1>
              <span className="text-sm lg:text-lg font-black italic uppercase">Rewards Hub</span>
           </div>
           <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded glass-panel border-yellow-400/20">
                <Coins className="w-4 h-4 text-yellow-400" />
                <span className="text-[10px] font-bold italic">{data.coins.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded glass-panel border-primary/20">
                <Ticket className="w-4 h-4 text-primary" />
                <span className="text-[10px] font-bold italic">{data.tickets}</span>
              </div>
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-6 flex flex-col lg:grid lg:grid-cols-12 gap-8 overflow-y-auto no-scrollbar flex-1 pb-32">
           <div className="lg:col-span-4 flex flex-col gap-8">
              
              {/* Crate Interaction */}
              <section className="space-y-4">
                 <div className="flex items-center gap-2 px-1">
                    <Box className="w-4 h-4 text-secondary opacity-40" />
                    <h3 className="text-[8px] font-technical text-white/40 italic uppercase">Extraction Matrix</h3>
                 </div>
                 <div className="glass-panel rounded-xl p-8 flex flex-col items-center gap-6 relative overflow-hidden text-center group">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                       <Package className="w-24 h-24" />
                    </div>
                    
                    <div className={cn(
                      "w-24 h-24 lg:w-32 lg:h-32 flex items-center justify-center relative z-10 transition-all duration-700",
                      opening ? "scale-110 animate-bounce" : "group-hover:scale-105"
                    )}>
                      <Package className="w-full h-full text-secondary drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-xl font-black italic uppercase">Vault: {data.inventory?.boxes || 0}</p>
                      <p className="text-[8px] font-technical text-white/20 uppercase tracking-widest">Common Grade Tier I</p>
                    </div>

                    {loot && (
                      <div className="absolute inset-0 bg-black/95 z-20 flex flex-col items-center justify-center p-6 animate-in zoom-in duration-500">
                        <Sparkles className="w-8 h-8 text-yellow-400 mb-2" />
                        <h4 className="text-sm font-black italic uppercase text-primary mb-6 tracking-widest">EXTRACTED</h4>
                        <div className="flex gap-6">
                          <div className="flex flex-col items-center gap-1">
                            <Coins className="w-4 h-4 text-yellow-400" />
                            <span className="text-sm font-black">+{loot.coins}</span>
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <Zap className="w-4 h-4 text-primary" />
                            <span className="text-sm font-black">+{loot.xp}</span>
                          </div>
                        </div>
                        <button onClick={() => setLoot(null)} className="mt-8 text-[8px] font-technical text-white/30 hover:text-white uppercase tracking-widest">Dismiss</button>
                      </div>
                    )}

                    <GameButton 
                      className="w-full h-12 rounded-lg text-[10px] italic py-0" 
                      variant="secondary" 
                      onClick={handleOpenBox}
                      disabled={(data.inventory?.boxes || 0) === 0 || opening}
                    >
                      {opening ? "EXTRACTING..." : "INITIATE OPEN"}
                    </GameButton>
                 </div>
              </section>

              {/* Daily Streak */}
              <section className="space-y-4">
                 <div className="flex items-center gap-2 px-1">
                    <Clock className="w-4 h-4 text-primary opacity-40" />
                    <h3 className="text-[8px] font-technical text-white/40 italic uppercase">Login Synchronization</h3>
                 </div>
                 <div className="glass-panel rounded-xl p-6 border-primary/20 bg-black/60">
                    <div className="grid grid-cols-7 gap-2 mb-6">
                       {[...Array(7)].map((_, i) => (
                          <div key={i} className={cn(
                             "aspect-square rounded glass-panel border-white/5 flex items-center justify-center transition-all",
                             i < 1 && "bg-primary/20 border-primary/40 text-primary",
                             i === 1 && "bg-secondary/10 border-secondary/30 text-secondary animate-pulse"
                          )}>
                             <span className="text-[9px] font-black italic">{i + 1}</span>
                          </div>
                       ))}
                    </div>
                    <button className="w-full h-10 rounded border border-primary/20 bg-primary/5 text-primary text-[10px] font-technical hover:bg-primary/10 transition-all italic uppercase tracking-widest">Claim Reward D2</button>
                 </div>
              </section>
           </div>

           <div className="lg:col-span-8 flex flex-col gap-8">
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
                 {CATEGORIES.map((cat) => (
                    <button key={cat.id} className="hud-item px-5 py-2 rounded-full flex items-center gap-2 border-white/5 hover:border-white/20 shrink-0">
                       <cat.icon className={cn("w-3.5 h-3.5", cat.color)} />
                       <span className="text-[9px] font-technical italic text-white/60">{cat.label}</span>
                    </button>
                 ))}
              </div>

              <section className="space-y-4">
                 <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                       <Trophy className="w-4 h-4 text-yellow-400 opacity-40" />
                       <h3 className="text-[8px] font-technical text-white/40 italic uppercase">Sector Raffles</h3>
                    </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PRIZES.map((prize) => (
                       <div key={prize.id} className="relative group rounded-xl overflow-hidden glass-panel border-white/5 hover:border-primary/20 transition-all duration-500">
                          <div className="aspect-video relative overflow-hidden bg-black/40">
                             <Image src={prize.imageUrl} alt={prize.description} fill className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                          </div>
                          <div className="p-5 flex items-center justify-between border-t border-white/5">
                             <div className="flex flex-col">
                                <span className="text-[8px] font-technical text-primary">Limited Drop</span>
                                <h4 className="text-xs font-bold italic uppercase">{prize.description}</h4>
                             </div>
                             <button className="h-9 px-4 rounded bg-white/5 border border-white/10 text-[8px] font-technical hover:bg-primary hover:text-black transition-all">ENTER (1T)</button>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-4 pb-20">
                 <div className="flex items-center gap-2 px-1">
                    <Sparkles className="w-4 h-4 text-primary opacity-40" />
                    <h3 className="text-[8px] font-technical text-white/40 italic uppercase">Operator Perks</h3>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                       { name: '5GB Data', cost: 1200, icon: Wifi, color: 'text-primary' },
                       { name: '100 SMS', cost: 450, icon: MessageSquare, color: 'text-secondary' },
                       { name: '24H Speed', cost: 2500, icon: Zap, color: 'text-yellow-400' },
                       { name: 'Double XP', cost: 500, icon: Shield, color: 'text-primary' },
                    ].map((perk, i) => (
                       <div key={i} className="hud-item p-5 rounded-lg flex flex-col items-center gap-3 text-center border-white/5 group hover:border-primary/30 transition-all cursor-pointer">
                          <perk.icon className={cn("w-5 h-5", perk.color)} />
                          <h5 className="text-[10px] font-bold italic uppercase">{perk.name}</h5>
                          <div className="flex items-center justify-center gap-1.5 text-[9px] font-black text-yellow-400">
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
