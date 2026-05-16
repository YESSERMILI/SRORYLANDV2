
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
  Activity,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

const PLANS = [
  {
    id: 'monthly',
    name: 'Standard Access',
    price: '$9.99',
    period: 'PER MONTH',
    features: [
      '2.5X XP Multiplier',
      'Basic Pro Avatars',
      'Daily Energy Refill',
      'Ad-Free Interface'
    ],
    accent: 'border-white/10',
    btnText: 'GET MONTHLY'
  },
  {
    id: 'yearly',
    name: 'Elite Pro',
    price: '$89.99',
    period: 'PER YEAR',
    discount: 'SAVE 35%',
    popular: true,
    features: [
      '5.0X XP Multiplier',
      'All Premium Avatars',
      'Unlimited Tournaments',
      'Legendary Status Badge',
      '10,000 Bonus Credits'
    ],
    accent: 'border-secondary',
    btnText: 'GET YEARLY'
  }
];

export default function SubscriptionPage() {
  const router = useRouter();
  const { data, upgradeToPro } = useGameData();
  const [step, setStep] = useState<'selection' | 'processing' | 'success'>('selection');
  const [procLog, setProcLog] = useState<string[]>([]);

  const handlePurchase = (planId: string) => {
    setStep('processing');
    
    const logs = [
      "STARTING SECURE PAYMENT...",
      "CHECKING DETAILS...",
      "SYNCING DATA...",
      "UPGRADING PERMISSIONS..."
    ];

    logs.forEach((log, i) => {
      setTimeout(() => {
        setProcLog(prev => [...prev, log]);
        if (i === logs.length - 1) {
          setTimeout(() => {
            upgradeToPro();
            setStep('success');
            setTimeout(() => {
              router.push('/home');
            }, 3000);
          }, 1000);
        }
      }, i * 600);
    });
  };

  if (step === 'processing') {
    return (
      <SceneContainer className="flex items-center justify-center bg-black">
        <div className="max-w-md w-full p-10 modular-border bg-slate-950 flex flex-col gap-8 border-secondary/20 shadow-[0_0_50px_rgba(6,182,212,0.1)] items-center justify-center text-center">
           <div className="flex items-center gap-4 text-secondary animate-pulse">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">SYNCING...</span>
           </div>
           <div className="flex flex-col gap-2 font-mono text-[9px] text-white/40">
              {procLog.map((log, i) => (
                <div key={i} className="flex gap-4">
                   <span className="text-secondary/40">[{new Date().toLocaleTimeString()}]</span>
                   <span className="text-white/80">{log}</span>
                </div>
              ))}
           </div>
        </div>
      </SceneContainer>
    );
  }

  if (step === 'success') {
    return (
      <SceneContainer className="flex items-center justify-center bg-black">
        <div className="flex flex-col items-center text-center gap-10 animate-in zoom-in-95 duration-700">
           <div className="relative">
              <div className="absolute -inset-16 bg-primary/10 blur-[100px] rounded-full animate-pulse" />
              <div className="w-32 h-32 modular-border border-primary flex items-center justify-center bg-black relative z-10 shadow-[0_0_50px_rgba(var(--primary),0.3)]">
                 <Crown className="w-14 h-14 text-primary drop-shadow-[0_0_20px_rgba(var(--primary),0.6)]" />
              </div>
           </div>
           <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter text-white glow-text-primary leading-none">PRO ACTIVE!</h1>
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.5em] italic">WELCOME TO THE ELITE CLUB</p>
           </div>
           <div className="flex flex-col items-center gap-2">
              <div className="w-48 h-1 bg-white/5 modular-border overflow-hidden">
                 <div className="h-full bg-primary animate-[shimmer_2s_infinite]" style={{ width: '100%' }} />
              </div>
              <p className="text-white/20 text-[8px] uppercase font-bold tracking-[0.3em] mt-4 italic">GOING TO HOME...</p>
           </div>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer>
      <NavBar />
      <div className="flex-1 flex flex-col lg:pl-24 pb-32 lg:pb-12 w-full min-h-screen">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-[#030712]/80 backdrop-blur-xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 modular-border flex items-center justify-center hover:bg-white/10 transition-all border-white/5">
            <ChevronLeft className="w-5 h-5 text-white/40" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[8px] font-black text-secondary tracking-[0.5em] uppercase mb-1 leading-none italic">UPGRADE PLAN</h1>
            <span className="text-xl lg:text-2xl font-black italic uppercase tracking-tighter leading-none text-white glow-text-secondary">PRO ACCESS</span>
          </div>
          <div className="w-10 h-10" />
        </header>

        <main className="w-full max-w-6xl mx-auto px-4 lg:px-10 py-12 flex flex-col gap-16 animate-in fade-in duration-500">
          
          <div className="text-center space-y-6 max-w-3xl mx-auto">
             <div className="inline-flex px-4 py-1.5 modular-border border-secondary/20 bg-secondary/5">
                <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] italic">ELITE BENEFITS</span>
             </div>
             <h2 className="text-3xl lg:text-5xl font-black italic uppercase tracking-tighter leading-tight text-white">Unlock the <span className="text-secondary">Full Experience</span></h2>
             <p className="text-white/40 text-[10px] lg:text-xs font-medium uppercase tracking-widest leading-relaxed italic">Choose a plan to level up faster and get exclusive prizes.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
             {PLANS.map((plan) => (
               <div 
                 key={plan.id}
                 className={cn(
                   "modular-border p-10 transition-all flex flex-col gap-10 relative overflow-hidden group",
                   plan.popular ? "bg-secondary/5 border-secondary/30 shadow-[0_0_40px_rgba(6,182,212,0.1)]" : "bg-slate-950/40 border-white/5"
                 )}
               >
                 {plan.popular && (
                   <div className="absolute top-0 right-0 px-6 py-2 bg-secondary text-slate-950 text-[10px] font-black uppercase tracking-widest italic shadow-2xl">BEST VALUE</div>
                 )}
                 
                 <div className="flex justify-between items-start">
                    <div className="space-y-2">
                       <h3 className="text-2xl font-black italic uppercase tracking-tight text-white leading-none">{plan.name}</h3>
                       {plan.discount && (
                         <div className="inline-flex px-2 py-0.5 bg-secondary/10 border border-secondary/20 mt-2">
                            <span className="text-secondary text-[9px] font-black uppercase italic tracking-widest">{plan.discount}</span>
                         </div>
                       )}
                    </div>
                    <div className="text-right">
                       <p className="text-4xl font-black italic text-white leading-none tracking-tighter">{plan.price}</p>
                       <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mt-2 italic">{plan.period}</p>
                    </div>
                 </div>

                 <div className="space-y-4 flex-1">
                    <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] mb-4 italic">WHAT YOU GET:</p>
                    {plan.features.map((feat, i) => (
                       <div key={i} className="flex items-center gap-4 group/item">
                          <CheckCircle2 className={cn("w-4 h-4", plan.popular ? "text-secondary" : "text-white/40")} />
                          <span className="text-[11px] font-bold text-white/70 uppercase tracking-tight">{feat}</span>
                       </div>
                    ))}
                 </div>

                 <GameButton 
                   className="w-full h-16 text-[11px]"
                   onClick={() => handlePurchase(plan.id)}
                   disabled={data.isPro}
                   glow={plan.popular}
                   variant={plan.popular ? 'secondary' : 'primary'}
                 >
                    {data.isPro ? 'PLAN ACTIVE' : plan.btnText}
                 </GameButton>
               </div>
             ))}
          </div>

          <section className="modular-border p-8 lg:p-12 bg-slate-950/40 space-y-12">
             <div className="flex items-center gap-4">
                <Activity className="w-5 h-5 text-secondary" />
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-white/40 italic">FREE VS PRO</h3>
             </div>
             
             <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="border-b border-white/5">
                         <th className="py-6 text-[9px] font-black uppercase text-white/20 tracking-[0.2em] italic">FEATURE</th>
                         <th className="py-6 text-[9px] font-black uppercase text-white/30 tracking-[0.2em] italic text-center">STANDARD</th>
                         <th className="py-6 text-[9px] font-black uppercase text-secondary tracking-[0.3em] italic text-center glow-text-secondary">PRO</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                      {[
                        { label: 'XP Multiplier', free: '1.0x', pro: 'Up to 5.0x' },
                        { label: 'Energy Capacity', free: '10 Units', pro: 'UNLIMITED' },
                        { label: 'Tournament Access', free: 'Limited', pro: 'UNLIMITED' },
                        { label: 'Premium Avatars', free: 'Locked', pro: 'UNLOCKED' },
                        { label: 'Daily Credits', free: 'Basic', pro: 'Extra Bonus' },
                      ].map((row, i) => (
                         <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                            <td className="py-7 text-[11px] font-black uppercase italic text-white/60">{row.label}</td>
                            <td className="py-7 text-[11px] font-black italic text-center text-white/20">{row.free}</td>
                            <td className="py-7 text-[11px] font-black italic text-center text-secondary">{row.pro}</td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </section>

          <footer className="text-center space-y-6 pb-20 border-t border-white/5 pt-12">
             <Link href="/home" className="inline-flex items-center gap-3 text-[10px] font-black text-white/40 hover:text-white transition-all uppercase italic tracking-[0.2em] group">
                BACK TO HOME <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
             </Link>
          </footer>
        </main>
      </div>
    </SceneContainer>
  );
}
