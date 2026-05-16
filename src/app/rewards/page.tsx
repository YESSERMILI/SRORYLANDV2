"use client";

import { useState } from "react";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Ticket, Gift, Clock, Sparkles, ChevronLeft,
  Zap, ShoppingBag, Trophy, Shield, 
  Wifi, CreditCard, Monitor, MessageSquare, Package, Star
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const PRIZES = PlaceHolderImages.filter(img => img.id.includes('reward'));

export default function RewardsPage() {
  const { data, openBox, useCoins, useTickets } = useGameData();
  const { toast } = useToast();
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

  const handleBuyPerk = (name: string, cost: number) => {
    if (useCoins(cost)) {
      toast({
        title: "Purchase Successful",
        description: `You unlocked ${name}!`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Insufficient Coins",
        description: "You need more coins to unlock this support item.",
      });
    }
  };

  const handleEnterRaffle = (name: string, cost: number) => {
    if (useTickets(cost)) {
      toast({
        title: "Raffle Entry Confirmed",
        description: `You have been entered into the ${name} drawing!`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Insufficient Tickets",
        description: "Tickets are required for premium raffle entries.",
      });
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-24 w-full min-h-screen">
        <header className="p-4 lg:p-8 flex items-center justify-between sticky top-0 bg-slate-950/80 backdrop-blur-xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-10 h-10 modular-border flex items-center justify-center hover:bg-white/10 transition-all border-white/10">
             <ChevronLeft className="w-5 h-5 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[10px] font-black text-secondary tracking-[0.4em] uppercase mb-1 italic">PRIZE_STORE</h1>
              <span className="text-xl lg:text-3xl font-black uppercase tracking-tighter text-white glow-text-secondary italic">THE VAULT</span>
           </div>
           <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 modular-border border-yellow-400/20 bg-yellow-400/5">
                <Coins className="w-3.5 h-3.5 text-yellow-500" />
                <span className="text-xs font-black text-white">{data.coins.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 modular-border border-secondary/20 bg-secondary/5">
                <Ticket className="w-3.5 h-3.5 text-secondary" />
                <span className="text-xs font-black text-white">{data.tickets}</span>
              </div>
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-10 py-10 flex flex-col lg:grid lg:grid-cols-12 gap-10 flex-1 overflow-y-auto no-scrollbar pb-32">
           
           <div className="lg:col-span-4 flex flex-col gap-8">
              <section className="space-y-4">
                 <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2 italic">
                    <Package className="w-4 h-4 text-secondary" /> VAULT_EXTRACTION
                 </h3>
                 <div className="modular-border p-10 flex flex-col items-center gap-8 relative overflow-hidden text-center bg-slate-900/60 border-white/5">
                    <div className={cn(
                      "w-24 h-24 flex items-center justify-center relative z-10 transition-all duration-700",
                      opening ? "scale-125 animate-bounce" : "group-hover:scale-110"
                    )}>
                      <Package className="w-full h-full text-secondary drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-4xl font-black italic uppercase tracking-tighter leading-none text-white">{data.inventory?.boxes || 0} UNITS</p>
                      <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] italic">Ready for decryption</p>
                    </div>

                    {loot && (
                      <div className="absolute inset-0 bg-slate-950/95 z-20 flex flex-col items-center justify-center p-8 animate-in zoom-in duration-500">
                        <Sparkles className="w-10 h-10 text-yellow-400 mb-4" />
                        <h4 className="text-[10px] font-black text-secondary mb-8 tracking-[0.5em] uppercase italic">Rewards Secured</h4>
                        <div className="flex gap-12">
                          <div className="flex flex-col items-center gap-2">
                            <Coins className="w-6 h-6 text-yellow-500" />
                            <span className="text-3xl font-black italic text-white">+{loot.coins}</span>
                          </div>
                          <div className="flex flex-col items-center gap-2">
                            <Zap className="w-6 h-6 text-secondary" />
                            <span className="text-3xl font-black italic text-white">+{loot.xp}</span>
                          </div>
                        </div>
                        <button onClick={() => setLoot(null)} className="mt-12 text-[10px] font-black text-white/30 hover:text-white uppercase tracking-widest transition-colors italic">DISMISS</button>
                      </div>
                    )}

                    <button 
                      className="w-full h-16 modular-border bg-secondary text-slate-950 font-black uppercase italic tracking-widest text-xs hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-30 border-none shadow-[0_0_30px_rgba(6,182,212,0.3)]"
                      onClick={handleOpenBox}
                      disabled={(data.inventory?.boxes || 0) === 0 || opening}
                    >
                      {opening ? "EXTRACTING..." : "INITIATE_EXTRACTION"}
                    </button>
                 </div>
              </section>

              <section className="space-y-4">
                 <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2 italic">
                    <ShoppingBag className="w-4 h-4 text-secondary" /> PERFORMANCE_SUPPORT
                 </h3>
                 <div className="grid grid-cols-1 gap-4">
                    {[
                       { name: 'Double XP Buff', cost: 1200, icon: Shield, color: 'text-secondary' },
                       { name: 'Energy Refill', cost: 450, icon: Zap, color: 'text-yellow-500' },
                       { name: 'Speed Link', cost: 800, icon: Wifi, color: 'text-white' },
                    ].map((perk, i) => (
                       <button 
                        key={i} 
                        onClick={() => handleBuyPerk(perk.name, perk.cost)}
                        className="modular-border p-5 flex items-center justify-between hover:bg-white/5 transition-all group border-white/5"
                       >
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 modular-border border-white/5 bg-slate-900 flex items-center justify-center">
                                <perk.icon className={cn("w-5 h-5", perk.color)} />
                             </div>
                             <span className="text-xs font-black uppercase italic tracking-tight text-white">{perk.name}</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1.5 modular-border border-yellow-500/20 bg-yellow-500/5 text-yellow-500 text-[10px] font-black italic">
                             <Coins className="w-3.5 h-3.5" /> {perk.cost}
                          </div>
                       </button>
                    ))}
                 </div>
              </section>
           </div>

           <div className="lg:col-span-8 flex flex-col gap-10">
              <section className="space-y-6">
                 <div className="flex items-center justify-between px-2">
                    <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2 italic">
                       <Trophy className="w-4 h-4 text-secondary" /> PREMIUM_RAFFLES
                    </h3>
                    <span className="text-[10px] font-black text-secondary uppercase italic">Elite Clearance Required</span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PRIZES.map((prize) => (
                       <div key={prize.id} className="relative group overflow-hidden modular-border border-white/5 hover:border-secondary/20 transition-all duration-500 bg-slate-900/40">
                          <div className="aspect-[16/10] relative overflow-hidden">
                             <Image src={prize.imageUrl} alt={prize.description} fill className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
                             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                          </div>
                          <div className="p-8 flex items-center justify-between border-t border-white/5">
                             <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                   <Star className="w-3 h-3 text-secondary fill-secondary" />
                                   <span className="text-[9px] font-black text-secondary uppercase tracking-widest italic">PREMIUM_DROP</span>
                                </div>
                                <h4 className="text-lg font-black italic uppercase tracking-tighter leading-none text-white">{prize.description}</h4>
                             </div>
                             <button 
                              onClick={() => handleEnterRaffle(prize.description, 1)}
                              className="h-14 px-6 modular-border bg-slate-950 hover:bg-secondary hover:text-slate-950 transition-all flex flex-col items-center justify-center gap-0.5 border-white/10"
                             >
                                <span className="text-[9px] font-black uppercase italic">ENTER</span>
                                <div className="flex items-center gap-1.5">
                                   <Ticket className="w-4 h-4" />
                                   <span className="text-lg font-black leading-none">1</span>
                                </div>
                             </button>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-6 pb-20">
                 <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2 px-2 italic">
                    <CreditCard className="w-4 h-4 text-secondary" /> VIRTUAL_ASSETS
                 </h3>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                       { name: 'Global Ticket', cost: 10, icon: Ticket, color: 'text-secondary' },
                       { name: 'Special Badge', cost: 25, icon: Star, color: 'text-yellow-500' },
                       { name: 'Elite Avatar', cost: 50, icon: ShoppingBag, color: 'text-white' },
                       { name: 'Master Frame', cost: 100, icon: Shield, color: 'text-secondary' },
                    ].map((item, i) => (
                       <button 
                        key={i} 
                        onClick={() => handleEnterRaffle(item.name, item.cost)}
                        className="modular-border p-8 flex flex-col items-center gap-4 text-center group hover:border-secondary/20 transition-all border-white/5 bg-slate-900/40"
                       >
                          <div className="w-12 h-12 modular-border border-white/5 bg-slate-950 flex items-center justify-center group-hover:scale-110 transition-transform">
                             <item.icon className={cn("w-6 h-6", item.color)} />
                          </div>
                          <div className="space-y-1">
                             <h5 className="text-[9px] font-black italic uppercase tracking-wider text-white/80">{item.name}</h5>
                             <div className="flex items-center justify-center gap-1.5 text-xl font-black text-white">
                                <Ticket className="w-4 h-4 text-secondary" /> {item.cost}
                             </div>
                          </div>
                       </button>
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