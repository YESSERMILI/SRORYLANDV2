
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
  Activity,
  Lock,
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
    btnText: 'INIT_MONTHLY'
  },
  {
    id: 'yearly',
    name: 'Elite Matrix',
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
    accent: 'border-primary',
    btnText: 'INIT_ANNUAL'
  }
];

export default function SubscriptionPage() {
  const router = useRouter();
  const { data, upgradeToPro } = useGameData();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [step, setStep] = useState<'selection' | 'processing' | 'success'>('selection');
  const [procLog, setProcLog] = useState<string[]>([]);

  const handlePurchase = (planId: string) => {
    setSelectedPlan(planId);
    setStep('processing');
    
    const logs = [
      "ESTABLISHING_SECURE_TUNNEL...",
      "VERIFYING_NODE_CREDENTIALS...",
      "ENCRYPTING_TRANSACTION_BLOCK...",
      "SYNCING_WITH_CENTRAL_CORE...",
      "UPGRADING_ACCESS_PERMISSIONS..."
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
            }, 3500);
          }, 1000);
        }
      }, i * 800);
    });
  };

  if (step === 'processing') {
    return (
      <SceneContainer className="flex items-center justify-center bg-black">
        <div className="max-w-md w-full p-10 modular-border bg-slate-950 flex flex-col gap-8">
           <div className="flex items-center gap-4 text-primary animate-pulse">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Processing_Link</span>
           </div>
           <div className="flex flex-col gap-2 font-mono text-[9px] text-white/40">
              {procLog.map((log, i) => (
                <div key={i} className="flex gap-4">
                   <span className="text-primary/40">[{new Date().toLocaleTimeString()}]</span>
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
              <div className="w-32 h-32 modular-border border-primary flex items-center justify-center bg-black relative z-10">
                 <Crown className="w-16 h-16 text-primary drop-shadow-[0_0_20px_rgba(var(--primary),0.6)]" />
              </div>
           </div>
           <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-white glow-text-primary">PRO_ACCESS_ENABLED</h1>
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.5em] italic">System parameters synchronized</p>
           </div>
           <div className="flex flex-col items-center gap-2">
              <div className="w-48 h-1 bg-white/5 modular-border overflow-hidden">
                 <div className="h-full bg-primary animate-[shimmer_2s_infinite]" style={{ width: '100%' }} />
              </div>
              <p className="text-white/20 text-[8px] uppercase font-bold tracking-[0.3em] mt-4 italic">Redirecting to command center...</p>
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
            <h1 className="text-[8px] font-black text-primary tracking-[0.5em] uppercase mb-1 leading-none italic">MEMBERSHIP_TERMINAL</h1>
            <span className="text-xl lg:text-3xl font-black italic uppercase tracking-tighter leading-none text-white glow-text-primary">UPGRADE</span>
          </div>
          <div className="w-10 h-10" />
        </header>

        <main className="w-full max-w-6xl mx-auto px-4 lg:px-10 py-12 flex flex-col gap-16 animate-in fade-in duration-500">
          
          <div className="text-center space-y-6 max-w-3xl mx-auto">
             <div className="inline-flex px-4 py-1.5 modular-border border-primary/20 bg-primary/5">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] italic">System Upgrade Modules</span>
             </div>
             <h2 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter leading-tight text-white">Unlock the <span className="text-primary">Full Matrix</span></h2>
             <p className="text-white/40 text-[10px] lg:text-xs font-medium uppercase tracking-widest leading-relaxed italic">Acquire pro-level permissions to accelerate your progression and access exclusive high-stakes tournaments.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
             {PLANS.map((plan) => (
               <div 
                 key={plan.id}
                 className={cn(
                   "modular-border p-10 transition-all flex flex-col gap-10 relative overflow-hidden group",
                   plan.popular ? "bg-primary/5 border-primary/30" : "bg-slate-950/40 border-white/5"
                 )}
               >
                 {plan.popular && (
                   <div className="absolute top-0 right-0 px-6 py-2 bg-primary text-slate-950 text-[10px] font-black uppercase tracking-widest italic shadow-2xl">ELITE_CHOICE</div>
                 )}
                 
                 <div className="flex justify-between items-start">
                    <div className="space-y-2">
                       <h3 className="text-2xl font-black italic uppercase tracking-tight text-white">{plan.name}</h3>
                       {plan.discount && (
                         <div className="inline-flex px-2 py-0.5 bg-secondary/10 border border-secondary/20">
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
                    <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] mb-4 italic">Protocol Benefits:</p>
                    {plan.features.map((feat, i) => (
                       <div key={i} className="flex items-center gap-4 group/item">
                          <CheckCircle2 className="w-4 h-4 text-primary group-hover/item:scale-110 transition-transform" />
                          <span className="text-[11px] font-bold text-white/70 uppercase tracking-tight">{feat}</span>
                       </div>
                    ))}
                 </div>

                 <GameButton 
                   className="w-full h-16 text-[11px]"
                   onClick={() => handlePurchase(plan.id)}
                   disabled={data.isPro}
                   glow={plan.popular}
                   variant={plan.popular ? 'primary' : 'secondary'}
                 >
                    {data.isPro ? 'PROTOCOL_ACTIVE' : plan.btnText}
                 </GameButton>
               </div>
             ))}
          </div>

          <section className="modular-border p-8 lg:p-12 bg-slate-950/40 space-y-12">
             <div className="flex items-center gap-4">
                <Activity className="w-5 h-5 text-primary" />
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-white/40 italic">System Variance Analysis</h3>
             </div>
             
             <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="border-b border-white/5">
                         <th className="py-6 text-[9px] font-black uppercase text-white/20 tracking-[0.2em] italic">Parameters</th>
                         <th className="py-6 text-[9px] font-black uppercase text-white/30 tracking-[0.2em] italic text-center">Base Node</th>
                         <th className="py-6 text-[9px] font-black uppercase text-primary tracking-[0.3em] italic text-center glow-text-primary">Elite Matrix</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                      {[
                        { label: 'XP Generation Rate', free: '1.0x', pro: 'Up to 5.0x' },
                        { label: 'Energy Storage Max', free: '10 Units', pro: 'Unlimited' },
                        { label: 'Premium Prize Access', free: 'Locked', pro: 'Full Permission' },
                        { label: 'Tournament Entries', free: 'Limited', pro: 'Global Access' },
                        { label: 'Custom Node Proxy', free: 'Basic', pro: 'Exclusive Pro' },
                      ].map((row, i) => (
                         <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                            <td className="py-7 text-[11px] font-black uppercase italic text-white/60">{row.label}</td>
                            <td className="py-7 text-[11px] font-black italic text-center text-white/20">{row.free}</td>
                            <td className="py-7 text-[11px] font-black italic text-center text-primary">{row.pro}</td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </section>

          <footer className="text-center space-y-6 pb-20 border-t border-white/5 pt-12">
             <div className="flex items-center justify-center gap-10">
                <div className="flex flex-col items-center gap-2">
                   <ShieldCheck className="w-5 h-5 text-emerald-500" />
                   <span className="text-[8px] font-black text-white/20 uppercase tracking-widest italic">SECURE_PAYMENT</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                   <Trophy className="w-5 h-5 text-yellow-500" />
                   <span className="text-[8px] font-black text-white/20 uppercase tracking-widest italic">ELITE_GUARANTEE</span>
                </div>
             </div>
             <Link href="/home" className="inline-flex items-center gap-3 text-[10px] font-black text-white/40 hover:text-white transition-all uppercase italic tracking-[0.2em] group">
                Return to Session Center <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
             </Link>
          </footer>
        </main>
      </div>
    </SceneContainer>
  );
}
