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
  const [loot, setLoot] = useState<{coins: number, xp: number, passXp?: number} | null>(null);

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
    { id: 'telecom', label: 'OPERATOR_DATA', icon: Wifi, color: 'text-primary' },
    { id: 'hardware', label: 'TACTICAL_GEAR', icon: Monitor, color: 'text-secondary' },
    { id: 'digital', label: 'COMMAND_CODES', icon: CreditCard, color: 'text-yellow-400' },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-20 w-full min-h-screen">
        <header className="p-4 lg:p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/[0.03] w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-9 h-9 hud-panel rounded flex items-center justify-center hover:bg-white/10 transition-all">
             <ChevronLeft className="w-4 h-4 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[8px] font-technical text-primary italic tracking-widest uppercase">Vault_System</h1>
              <span className="text-sm font-black italic uppercase">Rewards Matrix</span>
           </div>
           <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded hud-panel border-yellow-400/20">
                <Coins className="w-3 h-3 text-yellow-400" />
                <span className="text-[9px] font-black italic">{data.coins.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded hud-panel border-primary/20">
                <Ticket className="w-3 h-3 text-primary" />
                <span className="text-[9px] font-black italic">{data.tickets}</span>
              </div>
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-6 py-6 flex flex-col lg:grid lg:grid-cols-12 gap-8 overflow-y-auto no-scrollbar flex-1 pb-24">
           
           {/* Extraction Area */}
           <div className="lg:col-span-4 flex flex-col gap-6">
              <section className="space-y-3">
                 <div className="flex items-center gap-2 px-1">
                    <Package className="w-3.5 h-3.5 text-secondary opacity-40" />
                    <h3 className="text-[7px] font-technical text-white/40 italic uppercase">Extraction_Matrix</h3>
                 </div>
                 <div className="hud-panel rounded-lg p-8 flex flex-col items-center gap-6 relative overflow-hidden text-center group border-secondary/10 bg-secondary/[0.01]">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                       <Package className="w-24 h-24" />
                    </div>
                    
                    <div className={cn(
                      "w-20 h-20 flex items-center justify-center relative z-10 transition-all duration-700",
                      opening ? "scale-125 animate-bounce" : "group-hover:scale-110"
                    )}>
                      <Package className="w-full h-full text-secondary drop-shadow-[0_0_20px_rgba(139,92,246,0.4)]" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-lg font-black italic uppercase tracking-tighter">Vault Units: {data.inventory?.boxes || 0}</p>
                      <p className="text-[7px] font-technical text-white/20 uppercase tracking-[0.4em]">NEURAL_CARRIER_LINK</p>
                    </div>

                    {loot && (
                      <div className="absolute inset-0 bg-black/95 z-20 flex flex-col items-center justify-center p-6 animate-in zoom-in duration-500">
                        <Sparkles className="w-8 h-8 text-yellow-400 mb-2" />
                        <h4 className="text-[8px] font-technical text-primary mb-6 tracking-[0.5em] italic">EXTRACTION_SECURED</h4>
                        <div className="flex gap-8">
                          <div className="flex flex-col items-center gap-1.5">
                            <Coins className="w-4 h-4 text-yellow-400" />
                            <span className="text-xl font-black italic">+{loot.coins}</span>
                          </div>
                          <div className="flex flex-col items-center gap-1.5">
                            <Zap className="w-4 h-4 text-primary" />
                            <span className="text-xl font-black italic">+{loot.xp}</span>
                          </div>
                        </div>
                        <button onClick={() => setLoot(null)} className="mt-8 text-[7px] font-technical text-white/20 hover:text-white uppercase tracking-widest italic">DISMISS_LINK</button>
                      </div>
                    )}

                    <button 
                      className="w-full h-12 rounded border border-secondary/20 bg-secondary/10 text-secondary font-black italic uppercase text-[10px] tracking-widest hover:bg-secondary/20 transition-all disabled:opacity-30"
                      onClick={handleOpenBox}
                      disabled={(data.inventory?.boxes || 0) === 0 || opening}
                    >
                      {opening ? "EXTRACTING..." : "INITIATE_OPEN"}
                    </button>
                 </div>
              </section>

              {/* Login Tracker */}
              <section className="space-y-3">
                 <div className="flex items-center gap-2 px-1">
                    <Clock className="w-3.5 h-3.5 text-primary opacity-40" />
                    <h3 className="text-[7px] font-technical text-white/40 italic uppercase">Login_Sync</h3>
                 </div>
                 <div className="hud-panel rounded-lg p-5 border-primary/20 bg-black/40">
                    <div className="grid grid-cols-7 gap-1.5 mb-5">
                       {[...Array(7)].map((_, i) => (
                          <div key={i} className={cn(
                             "aspect-square rounded border border-white/5 flex items-center justify-center transition-all",
                             i < 1 ? "bg-primary/20 border-primary/40 text-primary" : "bg-white/[0.02]"
                          )}>
                             <span className="text-[8px] font-black italic">{i + 1}</span>
                          </div>
                       ))}
                    </div>
                    <button className="w-full h-9 rounded bg-primary text-black font-black uppercase text-[8px] italic tracking-widest">CLAIM_DAILY_REWARD</button>
                 </div>
              </section>
           </div>

           {/* Marketplace */}
           <div className="lg:col-span-8 flex flex-col gap-8">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                 {CATEGORIES.map((cat) => (
                    <button key={cat.id} className="hud-panel px-5 py-2 rounded flex items-center gap-2 hover:bg-white/5 transition-all shrink-0">
                       <cat.icon className={cn("w-3 h-3", cat.color)} />
                       <span className="text-[7px] font-technical italic text-white/60 tracking-widest">{cat.label}</span>
                    </button>
                 ))}
              </div>

              <section className="space-y-4">
                 <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                       <Trophy className="w-3.5 h-3.5 text-yellow-400 opacity-40" />
                       <h3 className="text-[7px] font-technical text-white/30 italic uppercase">Premium_Raffles</h3>
                    </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PRIZES.map((prize) => (
                       <div key={prize.id} className="relative group rounded overflow-hidden hud-panel hover:border-primary/20 transition-all duration-500">
                          <div className="aspect-video relative overflow-hidden">
                             <Image src={prize.imageUrl} alt={prize.description} fill className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
                             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                          </div>
                          <div className="p-4 flex items-center justify-between border-t border-white/[0.03]">
                             <div className="flex flex-col">
                                <span className="text-[6px] font-technical text-primary uppercase">Elite Drop</span>
                                <h4 className="text-[10px] font-black italic uppercase tracking-tighter">{prize.description}</h4>
                             </div>
                             <button className="h-8 px-4 rounded hud-panel text-[7px] font-technical hover:bg-primary hover:text-black transition-all uppercase italic">ENTER (1T)</button>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-4 pb-12">
                 <div className="flex items-center gap-2 px-1">
                    <Sparkles className="w-3.5 h-3.5 text-primary opacity-40" />
                    <h3 className="text-[7px] font-technical text-white/30 italic uppercase">Operator_Utility</h3>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                       { name: '5GB DATA', cost: 1200, icon: Wifi, color: 'text-primary' },
                       { name: '100 COMM', cost: 450, icon: MessageSquare, color: 'text-secondary' },
                       { name: 'SPEED_LINK', cost: 2500, icon: Zap, color: 'text-yellow-400' },
                       { name: 'DBL_XP_BUFF', cost: 500, icon: Shield, color: 'text-primary' },
                    ].map((perk, i) => (
                       <div key={i} className="hud-panel p-4 rounded flex flex-col items-center gap-3 text-center group hover:border-primary/20 transition-all cursor-pointer">
                          <perk.icon className={cn("w-4 h-4", perk.color)} />
                          <h5 className="text-[8px] font-black italic uppercase tracking-widest">{perk.name}</h5>
                          <div className="flex items-center justify-center gap-1.5 text-[9px] font-black text-yellow-400">
                             <Coins className="w-2.5 h-2.5" /> {perk.cost}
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
