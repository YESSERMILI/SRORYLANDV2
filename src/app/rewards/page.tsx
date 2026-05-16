"use client";

import { useState } from "react";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Ticket, Sparkles, ChevronLeft,
  Zap, ShoppingBag, Trophy, 
  Wifi, CreditCard, Package, Star, Terminal, Lock, Cpu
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
      }, 2500);
    }
  };

  const handleBuyPerk = (name: string, cost: number) => {
    if (useCoins(cost)) {
      toast({ title: "Purchase Confirmed", description: `${name} unlocked.` });
    } else {
      toast({ variant: "destructive", title: "Credit Failure", description: "Insufficient balance." });
    }
  };

  const handleEnterRaffle = (name: string, cost: number) => {
    if (useTickets(cost)) {
      toast({ title: "Raffle Entry Confirmed", description: `You entered for ${name}.` });
    } else {
      toast({ variant: "destructive", title: "Pass Failure", description: "Arena passes required." });
    }
  };

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      {/* SOLARIS HEADER */}
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 z-50 bg-slate-950 border-b-4 border-primary/20 w-full">
        <div className="flex items-center gap-6">
          <Link href="/home" className="w-12 h-12 bg-white/5 border-2 border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div>
            <span className="text-technical text-primary">Neural_Vault</span>
            <p className="text-3xl font-black uppercase text-white">ASSETS</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-3 px-6 py-3 bg-black border-2 border-primary/20">
              <Coins className="w-5 h-5 text-primary" />
              <span className="text-2xl font-black italic text-white">{data.coins.toLocaleString()}</span>
           </div>
           <div className="flex items-center gap-3 px-6 py-3 bg-black border-2 border-secondary/20">
              <Ticket className="w-5 h-5 text-secondary" />
              <span className="text-2xl font-black italic text-white">{data.tickets}</span>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8 lg:p-12 flex flex-col gap-16 w-full mb-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           
           {/* BOX EXTRACTOR */}
           <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="solaris-card p-12 relative overflow-hidden bg-primary/5 border-primary/20 text-center flex flex-col items-center gap-10">
                <div className={cn(
                  "w-40 h-40 flex items-center justify-center relative transition-all duration-1000",
                  opening ? "scale-110 rotate-12" : ""
                )}>
                  <Package className="w-full h-full text-primary drop-shadow-[0_0_20px_rgba(245,158,11,0.3)]" />
                  {opening && <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />}
                </div>

                <div className="space-y-2">
                   <h3 className="text-5xl font-black uppercase text-white tracking-tighter">
                     {data.inventory?.boxes || 0} NODES
                   </h3>
                   <p className="text-technical">EXTRACTABLE_ASSETS</p>
                </div>

                {loot && (
                  <div className="absolute inset-0 bg-slate-950/95 z-50 flex flex-col items-center justify-center p-12 animate-in fade-in zoom-in duration-500">
                    <Sparkles className="w-16 h-16 text-primary mb-8 animate-bounce" />
                    <h4 className="text-technical text-primary mb-10 tracking-[0.5em]">EXTRACTION_SUCCESS</h4>
                    <div className="grid grid-cols-2 gap-10 w-full">
                      <div className="flex flex-col items-center gap-2">
                        <Coins className="w-8 h-8 text-primary" />
                        <span className="text-4xl font-black italic text-white">+{loot.coins}</span>
                        <span className="text-[10px] font-mono text-white/40 uppercase">CREDITS</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <Zap className="w-8 h-8 text-secondary" />
                        <span className="text-4xl font-black italic text-white">+{loot.xp}</span>
                        <span className="text-[10px] font-mono text-white/40 uppercase">XP_UNITS</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setLoot(null)} 
                      className="mt-12 bg-primary text-black px-10 py-4 font-black uppercase italic hover:bg-white transition-all"
                    >
                      ACKNOWLEDGE
                    </button>
                  </div>
                )}

                <button 
                  onClick={handleOpenBox}
                  disabled={(data.inventory?.boxes || 0) === 0 || opening}
                  className="w-full h-20 bg-primary text-black font-black uppercase text-2xl tracking-tighter hover:bg-white disabled:opacity-30 transition-all shadow-[8px_8px_0px_rgba(255,255,255,0.05)]"
                >
                  {opening ? "EXTRACTING..." : "START_EXTRACTION"}
                </button>
              </div>

              <section className="space-y-6">
                 <div className="flex items-center gap-3">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                    <h3 className="text-technical">Protocol_Shop</h3>
                 </div>
                 <div className="flex flex-col gap-4">
                    {[
                       { name: 'Solar Boost', cost: 1500, icon: Zap, color: 'text-primary' },
                       { name: 'Ember Core', cost: 600, icon: Cpu, color: 'text-secondary' },
                       { name: 'Stream Link', cost: 900, icon: Wifi, color: 'text-white' },
                    ].map((perk, i) => (
                       <button 
                        key={i} 
                        onClick={() => handleBuyPerk(perk.name, perk.cost)}
                        className="solaris-card p-6 flex items-center justify-between group"
                       >
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-slate-900 flex items-center justify-center group-hover:bg-primary transition-all">
                                <perk.icon className={cn("w-6 h-6", perk.color, "group-hover:text-black")} />
                             </div>
                             <span className="text-lg font-black uppercase italic text-white">{perk.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-primary font-black">
                             <Coins className="w-4 h-4" /> {perk.cost}
                          </div>
                       </button>
                    ))}
                 </div>
              </section>
           </div>

           {/* RAFFLE TERMINAL */}
           <div className="lg:col-span-8 flex flex-col gap-10">
              <section className="space-y-8">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <Trophy className="w-6 h-6 text-primary" />
                       <h3 className="text-technical italic">Elite_Asset_Deployment</h3>
                    </div>
                    <div className="flex items-center gap-2 text-secondary px-4 py-1 bg-secondary/10 border border-secondary/40">
                       <Lock className="w-3 h-3" />
                       <span className="text-[10px] font-mono uppercase font-black">MASTER_LEVEL_ONLY</span>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {PRIZES.map((prize) => (
                       <div key={prize.id} className="solaris-card overflow-hidden group">
                          <div className="aspect-[16/10] relative overflow-hidden border-b-4 border-white/5">
                             <Image 
                               src={prize.imageUrl} 
                               alt={prize.description} 
                               fill 
                               className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                             />
                             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                          </div>
                          <div className="p-8 flex items-center justify-between bg-slate-950">
                             <div className="space-y-1">
                                <p className="text-technical text-primary">Item_Class_S</p>
                                <h4 className="text-2xl font-black uppercase text-white leading-none">{prize.description}</h4>
                             </div>
                             <button 
                              onClick={() => handleEnterRaffle(prize.description, 1)}
                              className="w-20 h-20 bg-primary text-black flex flex-col items-center justify-center gap-1 hover:bg-white transition-all shadow-[4px_4px_0px_rgba(255,255,255,0.1)]"
                             >
                                <span className="text-[10px] font-black">LINK</span>
                                <div className="flex items-center gap-1">
                                   <Ticket className="w-4 h-4" />
                                   <span className="text-2xl font-black">1</span>
                                </div>
                             </button>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-8">
                 <div className="flex items-center gap-4">
                    <Terminal className="w-6 h-6 text-primary" />
                    <h3 className="text-technical">Resource_Supplies</h3>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                       { name: 'Pass Node', cost: 10, icon: Ticket, color: 'text-primary' },
                       { name: 'Elite Mark', cost: 25, icon: Star, color: 'text-secondary' },
                       { name: 'Solar Icon', cost: 50, icon: Trophy, color: 'text-primary' },
                       { name: 'Sync Token', cost: 100, icon: CreditCard, color: 'text-white' },
                    ].map((item, i) => (
                       <button 
                        key={i} 
                        onClick={() => handleEnterRaffle(item.name, item.cost)}
                        className="solaris-card p-10 flex flex-col items-center text-center gap-6 group"
                       >
                          <div className="w-16 h-16 bg-slate-900 border-2 border-white/10 flex items-center justify-center group-hover:border-primary transition-all">
                             <item.icon className={cn("w-8 h-8", item.color)} />
                          </div>
                          <div className="space-y-1">
                             <h5 className="text-[10px] font-black uppercase text-white/40">{item.name}</h5>
                             <div className="flex items-center justify-center gap-2 text-2xl font-black text-white group-hover:text-primary transition-colors">
                                <Ticket className="w-5 h-5 text-secondary" /> {item.cost}
                             </div>
                          </div>
                       </button>
                    ))}
                 </div>
              </section>
           </div>
        </div>
      </main>
    </SceneContainer>
  );
}
