"use client";

import { useState } from "react";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Ticket, Gift, Clock, Sparkles, ChevronLeft,
  Zap, ShoppingBag, Trophy, Shield, 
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
      }, 2000);
    }
  };

  const handleBuyPerk = (name: string, cost: number) => {
    if (useCoins(cost)) {
      toast({
        title: "Access Granted",
        description: `${name} has been added to your inventory.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Insufficient_Credits",
        description: "Protocol failure. Additional credits required for decryption.",
      });
    }
  };

  const handleEnterRaffle = (name: string, cost: number) => {
    if (useTickets(cost)) {
      toast({
        title: "Protocol_Linked",
        description: `Entry confirmed for ${name}. Stay synchronized.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Missing_Pass",
        description: "Arena tickets required for premium raffle link.",
      });
    }
  };

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      {/* HUD HEADER */}
      <header className="p-6 md:p-8 flex items-center justify-between sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5 w-full">
        <div className="flex items-center gap-6">
          <Link href="/home" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <span className="text-technical text-primary">Neural_Asset_Terminal</span>
            <p className="text-lg font-black italic uppercase text-white">The_Vault</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-3 px-5 py-2 rounded-xl bg-black/40 border border-yellow-500/20 shadow-[0_0_20px_rgba(234,179,8,0.05)]">
              <Coins className="w-4 h-4 text-yellow-500" />
              <span className="text-lg font-black italic text-white">{data.coins.toLocaleString()}</span>
           </div>
           <div className="flex items-center gap-3 px-5 py-2 rounded-xl bg-black/40 border border-primary/20 shadow-[0_0_20px_rgba(0,255,255,0.05)]">
              <Ticket className="w-4 h-4 text-primary" />
              <span className="text-lg font-black italic text-white">{data.tickets}</span>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-12 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* BOX DECRYPTION MODULE */}
           <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="hud-glass p-12 rounded-[2.5rem] relative overflow-hidden group border-primary/20 bg-primary/5 text-center flex flex-col items-center gap-8">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                
                <div className={cn(
                  "w-32 h-32 flex items-center justify-center relative transition-all duration-700",
                  opening ? "scale-125 animate-pulse" : ""
                )}>
                  <Package className="w-full h-full text-primary drop-shadow-[0_0_30px_rgba(0,255,255,0.4)]" />
                  <div className="absolute inset-0 animate-ping opacity-20 bg-primary/20 rounded-full" />
                </div>

                <div className="space-y-2">
                   <h3 className="text-5xl font-black italic uppercase text-white tracking-tighter leading-none">
                     {data.inventory?.boxes || 0} NODES
                   </h3>
                   <p className="text-technical">Encrypted_Assets_Pending</p>
                </div>

                {loot && (
                  <div className="absolute inset-0 bg-zinc-950/98 z-50 flex flex-col items-center justify-center p-10 animate-in fade-in zoom-in duration-500">
                    <Sparkles className="w-12 h-12 text-yellow-500 mb-6" />
                    <h4 className="text-technical text-primary mb-10 tracking-[0.5em]">SYNC_SUCCESSFUL</h4>
                    <div className="grid grid-cols-2 gap-8 w-full">
                      <div className="flex flex-col items-center gap-2">
                        <Coins className="w-6 h-6 text-yellow-500" />
                        <span className="text-3xl font-black italic text-white">+{loot.coins}</span>
                        <span className="text-[8px] font-mono text-white/30 uppercase">CREDITS</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <Zap className="w-6 h-6 text-primary" />
                        <span className="text-3xl font-black italic text-white">+{loot.xp}</span>
                        <span className="text-[8px] font-mono text-white/30 uppercase">XP_UNITS</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setLoot(null)} 
                      className="mt-12 text-technical hover:text-white transition-colors border-b border-primary/20 pb-1"
                    >
                      Acknowledge_Reciept
                    </button>
                  </div>
                )}

                <button 
                  onClick={handleOpenBox}
                  disabled={(data.inventory?.boxes || 0) === 0 || opening}
                  className={cn(
                    "w-full h-20 rounded-2xl font-black uppercase italic text-xl transition-all relative overflow-hidden",
                    "bg-primary text-black shadow-[0_0_30px_rgba(0,255,255,0.2)] hover:scale-[1.02] active:scale-95 disabled:opacity-30"
                  )}
                >
                  {opening ? "DECRYPTING..." : "INIT_DECRYPTION"}
                </button>
              </div>

              <section className="space-y-4">
                 <div className="flex items-center gap-3 px-2">
                    <ShoppingBag className="w-4 h-4 text-zinc-500" />
                    <h3 className="text-technical">Protocol_Enhancers</h3>
                 </div>
                 <div className="flex flex-col gap-2">
                    {[
                       { name: 'Neural Buff', cost: 1200, icon: Zap, color: 'text-primary' },
                       { name: 'Energy Link', cost: 450, icon: Cpu, color: 'text-secondary' },
                       { name: 'Data Stream', cost: 800, icon: Wifi, color: 'text-white' },
                    ].map((perk, i) => (
                       <button 
                        key={i} 
                        onClick={() => handleBuyPerk(perk.name, perk.cost)}
                        className="hud-glass p-5 rounded-2xl flex items-center justify-between border-white/5 hover:border-primary/20 transition-all group"
                       >
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 rounded-lg bg-zinc-900 flex items-center justify-center border border-white/10 group-hover:border-primary/40 transition-all">
                                <perk.icon className={cn("w-5 h-5", perk.color)} />
                             </div>
                             <span className="text-xs font-bold uppercase italic text-white">{perk.name}</span>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-black italic rounded-lg">
                             <Coins className="w-3 h-3" /> {perk.cost}
                          </div>
                       </button>
                    ))}
                 </div>
              </section>
           </div>

           {/* PREMIUM RAFFLES SECTION */}
           <div className="lg:col-span-8 flex flex-col gap-8">
              <section className="space-y-6">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                       <Trophy className="w-5 h-5 text-primary" />
                       <h3 className="text-technical italic">Strategic_Assets_Declassified</h3>
                    </div>
                    <div className="flex items-center gap-2 text-secondary animate-pulse">
                       <Lock className="w-3 h-3" />
                       <span className="text-[10px] font-mono uppercase">Elite_Clearance_Active</span>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PRIZES.map((prize) => (
                       <div key={prize.id} className="hud-glass rounded-[2rem] overflow-hidden border-white/5 hover:border-primary/20 transition-all group">
                          <div className="aspect-[16/10] relative overflow-hidden border-b border-white/5">
                             <Image 
                               src={prize.imageUrl} 
                               alt={prize.description} 
                               fill 
                               className="object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0" 
                             />
                             <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                             <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 rounded bg-secondary/10 border border-secondary/20 text-secondary text-[8px] font-mono tracking-widest uppercase">CLASS_S_ASSET</span>
                             </div>
                          </div>
                          <div className="p-8 flex items-center justify-between">
                             <div className="space-y-1">
                                <p className="text-technical text-primary/40">Item_Designation</p>
                                <h4 className="text-xl font-black italic uppercase text-white leading-none">{prize.description}</h4>
                             </div>
                             <button 
                              onClick={() => handleEnterRaffle(prize.description, 1)}
                              className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex flex-col items-center justify-center gap-1 group-hover:bg-primary group-hover:text-black transition-all"
                             >
                                <span className="text-[8px] font-black">LINK</span>
                                <div className="flex items-center gap-1">
                                   <Ticket className="w-3 h-3" />
                                   <span className="text-lg font-black italic">1</span>
                                </div>
                             </button>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-6 pb-20">
                 <div className="flex items-center gap-3 px-2">
                    <Terminal className="w-5 h-5 text-zinc-500" />
                    <h3 className="text-technical">Virtual_Entity_Supply</h3>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                       { name: 'Pass Node', cost: 10, icon: Ticket, color: 'text-primary' },
                       { name: 'Elite Badge', cost: 25, icon: Star, color: 'text-secondary' },
                       { name: 'Neural Icon', cost: 50, icon: Shield, color: 'text-primary' },
                       { name: 'Voucher', cost: 100, icon: CreditCard, color: 'text-zinc-400' },
                    ].map((item, i) => (
                       <button 
                        key={i} 
                        onClick={() => handleEnterRaffle(item.name, item.cost)}
                        className="hud-glass p-8 rounded-2xl flex flex-col items-center text-center gap-4 hover:border-primary/20 transition-all group border-white/5"
                       >
                          <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:border-primary/40 transition-all">
                             <item.icon className={cn("w-6 h-6", item.color)} />
                          </div>
                          <div className="space-y-1">
                             <h5 className="text-[10px] font-black italic uppercase text-white/60">{item.name}</h5>
                             <div className="flex items-center justify-center gap-2 text-xl font-black text-white">
                                <Ticket className="w-4 h-4 text-primary" /> {item.cost}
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
