
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Crown, 
  Zap, 
  ChevronLeft, 
  CheckCircle2, 
  Cpu, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Trophy,
  Activity
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

const PLANS = [
  {
    id: 'monthly',
    name: 'Standard Node',
    price: '$9.99',
    period: 'per month',
    features: [
      'Double XP multiplier',
      'Exclusive pro-only avatars',
      'Access to elite tournaments',
      'Ad-free terminal experience'
    ],
    accent: 'border-white/10',
    btnText: 'SELECT_MONTHLY'
  },
  {
    id: 'yearly',
    name: 'Elite Matrix',
    price: '$89.99',
    period: 'per year',
    discount: 'SAVE 25%',
    popular: true,
    features: [
      'All Monthly benefits',
      'Instant 5,000 Credits',
      '10 Tournament Passes',
      'Special "Legend" rank badge'
    ],
    accent: 'border-primary',
    btnText: 'SELECT_ANNUAL'
  }
];

export default function SubscriptionPage() {
  const router = useRouter();
  const { data, upgradeToPro } = useGameData();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePurchase = (planId: string) => {
    setSelectedPlan(planId);
    setIsProcessing(true);
    
    // Simulate secure payment processing
    setTimeout(() => {
      upgradeToPro();
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/home');
      }, 3000);
    }, 2500);
  };

  if (isSuccess) {
    return (
      <SceneContainer className="flex items-center justify-center bg-black">
        <div className="flex flex-col items-center text-center gap-8 animate-in zoom-in-95 duration-700">
           <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
              <div className="w-24 h-24 modular-border border-primary flex items-center justify-center bg-primary/10 relative z-10">
                 <Crown className="w-12 h-12 text-primary drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
              </div>
           </div>
           <div className="space-y-2">
              <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white">PRO_ACCESS_ENABLED</h1>
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.4em] italic">System parameters updated</p>
           </div>
           <p className="text-white/40 text-[9px] uppercase font-bold tracking-[0.2em]">Redirecting to main terminal...</p>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer>
      <NavBar />
      <div className="flex-1 flex flex-col lg:pl-24 pb-32 lg:pb-12 w-full min-h-screen">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-slate-950/80 backdrop-blur-xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 modular-border flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-5 h-5 text-white/40" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[8px] font-black text-primary tracking-[0.5em] uppercase mb-1 italic">Premium_Modules</h1>
            <span className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter text-white">Subscription</span>
          </div>
          <div className="w-10 h-10" /> {/* Spacer */}
        </header>

        <main className="w-full max-w-6xl mx-auto px-4 lg:px-10 py-12 flex flex-col gap-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div className="space-y-10">
                <div className="space-y-4">
                   <div className="inline-flex px-3 py-1 border border-primary/20 bg-primary/5">
                      <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em] italic">ELITE_TIER_BENEFITS</span>
                   </div>
                   <h2 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter leading-none text-white">Level Up Your <span className="text-primary">Experience</span></h2>
                   <p className="text-white/40 text-xs font-medium uppercase tracking-tight leading-relaxed italic max-w-md">Unlock the full potential of your knowledge node with the Elite Matrix subscription. Faster progression, exclusive assets, and high-stakes rewards.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { label: 'DOUBLE_XP', icon: Zap, color: 'text-primary' },
                     { label: 'ELITE_BADGE', icon: ShieldCheck, color: 'text-secondary' },
                     { label: 'PRO_MODULES', icon: Cpu, color: 'text-orange-500' },
                     { label: 'LEGEND_STATUS', icon: Trophy, color: 'text-yellow-500' }
                   ].map((item, i) => (
                      <div key={i} className="modular-border p-5 bg-white/[0.02] flex items-center gap-4">
                         <item.icon className={cn("w-5 h-5", item.color)} />
                         <span className="text-[10px] font-black uppercase italic text-white/80">{item.label}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                {PLANS.map((plan) => (
                  <div 
                    key={plan.id}
                    className={cn(
                      "modular-border p-8 transition-all flex flex-col gap-8 relative overflow-hidden group",
                      plan.accent,
                      plan.popular ? "bg-primary/5" : "bg-slate-950/40"
                    )}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 right-0 px-4 py-1.5 bg-primary text-black text-[8px] font-black uppercase tracking-widest italic">MOST_EFFICIENT</div>
                    )}
                    
                    <div className="flex justify-between items-start">
                       <div>
                          <h3 className="text-xl font-black italic uppercase tracking-tight text-white mb-1">{plan.name}</h3>
                          {plan.discount && <span className="text-secondary text-[8px] font-black uppercase tracking-widest">{plan.discount}</span>}
                       </div>
                       <div className="text-right">
                          <p className="text-3xl font-black italic text-white leading-none">{plan.price}</p>
                          <p className="text-[7px] font-black text-white/20 uppercase tracking-widest mt-1">{plan.period}</p>
                       </div>
                    </div>

                    <div className="space-y-3">
                       {plan.features.map((feat, i) => (
                          <div key={i} className="flex items-center gap-3">
                             <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                             <span className="text-[9px] font-medium text-white/60 uppercase tracking-tight">{feat}</span>
                          </div>
                       ))}
                    </div>

                    <GameButton 
                      className="w-full h-14 text-[10px]"
                      onClick={() => handlePurchase(plan.id)}
                      disabled={isProcessing || data.isPro}
                      glow={plan.popular}
                    >
                       {isProcessing && selectedPlan === plan.id ? 'VERIFYING_CREDENTIALS...' : data.isPro ? 'PROTOCOL_ACTIVE' : plan.btnText}
                    </GameButton>
                  </div>
                ))}
             </div>
          </div>

          <section className="modular-border p-10 bg-slate-950/40 space-y-8">
             <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-primary" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 italic">Member Comparisons</h3>
             </div>
             
             <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="border-b border-white/5">
                         <th className="py-4 text-[8px] font-black uppercase text-white/20 tracking-widest italic">Core Feature</th>
                         <th className="py-4 text-[8px] font-black uppercase text-white/20 tracking-widest italic text-center">Free Node</th>
                         <th className="py-4 text-[8px] font-black uppercase text-primary tracking-widest italic text-center">Elite Matrix</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                      {[
                        { label: 'Knowledge XP Gain', free: '1.0x', pro: '2.5x' },
                        { label: 'Energy Max Cap', free: '10 Units', pro: '25 Units' },
                        { label: 'Premium Raffles', free: 'Basic Only', pro: 'Full Access' },
                        { label: 'Custom HUD Skins', free: 'Locked', pro: 'Unlocked' },
                      ].map((row, i) => (
                         <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                            <td className="py-6 text-[10px] font-black uppercase italic text-white/60">{row.label}</td>
                            <td className="py-6 text-[10px] font-black italic text-center text-white/30">{row.free}</td>
                            <td className="py-6 text-[10px] font-black italic text-center text-primary">{row.pro}</td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </section>

          <footer className="text-center space-y-4 pb-12">
             <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] italic">Manage your active sessions and data nodes at any time.</p>
             <Link href="/home" className="inline-flex items-center gap-2 text-[9px] font-black text-white/40 hover:text-white transition-colors uppercase italic tracking-widest group">
                Return to Command Center <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
             </Link>
          </footer>
        </main>
      </div>
    </SceneContainer>
  );
}
