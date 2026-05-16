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
  Loader2,
  Star
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

const PLANS = [
  {
    id: 'monthly',
    name: 'BASIC PRO',
    price: '$9.99',
    period: 'MONTHLY',
    features: [
      '2.5X EXPERIENCE',
      'BASIC PRO AVATARS',
      'DAILY ENERGY FILL',
      'ZERO ADS'
    ],
    accent: 'bg-zinc-900',
    textColor: 'text-white',
    btnText: 'GET BASIC'
  },
  {
    id: 'yearly',
    name: 'ELITE PRO',
    price: '$89.99',
    period: 'YEARLY',
    discount: 'SAVE 35%',
    popular: true,
    features: [
      '5.0X EXPERIENCE',
      'ELITE AVATAR PACK',
      'FREE TOURNAMENTS',
      'ELITE STATUS BADGE',
      '10K BONUS CREDITS'
    ],
    accent: 'bg-secondary',
    textColor: 'text-black',
    btnText: 'GET ELITE'
  }
];

export default function SubscriptionPage() {
  const router = useRouter();
  const { data, upgradeToPro } = useGameData();
  const [step, setStep] = useState<'selection' | 'processing' | 'success'>('selection');
  const [procLog, setProcLog] = useState<string[]>([]);

  const handlePurchase = (planId: string) => {
    setStep('processing');
    const logs = ["CONNECTING...", "SYNCING PACKETS...", "UPGRADING LEVEL...", "LOCKING IN..."];

    logs.forEach((log, i) => {
      setTimeout(() => {
        setProcLog(prev => [...prev, log]);
        if (i === logs.length - 1) {
          setTimeout(() => {
            upgradeToPro();
            setStep('success');
            setTimeout(() => {
              router.push('/home');
            }, 2500);
          }, 1000);
        }
      }, i * 600);
    });
  };

  if (step === 'processing') {
    return (
      <SceneContainer className="flex items-center justify-center bg-black">
        <div className="max-w-md w-full p-12 bento-card bg-zinc-900 flex flex-col gap-10 items-center text-center animate-in zoom-in-95 duration-500 border border-white/10">
           <Loader2 className="w-16 h-16 text-secondary animate-spin" />
           <div className="space-y-4 font-mono text-xs text-secondary/60">
              {procLog.map((log, i) => (
                <div key={i} className="flex gap-4">
                   <span className="text-white/20">[{i}]</span>
                   <span className="text-white">{log}</span>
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
        <div className="flex flex-col items-center text-center gap-12 animate-in zoom-in-95 duration-700">
           <div className="w-40 h-40 bento-card bg-secondary flex items-center justify-center glow-secondary animate-float">
              <Crown className="w-20 h-20 text-black" />
           </div>
           <div className="space-y-4">
              <h1 className="text-6xl lg:text-8xl text-impact text-white">UPGRADED!</h1>
              <p className="text-secondary text-[12px] font-black uppercase tracking-[0.5em] italic">WELCOME TO THE ELITE</p>
           </div>
        </div>
      </SceneContainer>
    );
  }

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-black">
      <NavBar />
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-14 h-14 bento-card bg-zinc-900 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="text-center">
            <h1 className="text-[10px] font-black text-secondary tracking-[0.4em] uppercase mb-1">MEMBERSHIP</h1>
            <span className="text-3xl text-impact text-white">PRO ACCESS</span>
          </div>
          <div className="w-14 h-14" />
      </header>

      <main className="w-full max-w-6xl mx-auto p-8 lg:p-12 flex flex-col gap-16 animate-in fade-in duration-500">
          
          <div className="text-center space-y-8 max-w-3xl mx-auto">
             <div className="inline-flex px-6 py-2 bg-secondary text-black rounded-full font-black text-[10px] uppercase tracking-widest italic">LEVEL_UP</div>
             <h2 className="text-5xl lg:text-7xl text-impact text-white leading-tight">UNLOCK THE <span className="text-secondary">FULL EXPERIENCE</span></h2>
             <p className="text-white/40 text-xs font-bold uppercase tracking-widest italic leading-relaxed">GET BETTER REWARDS AND UNLIMITED ENERGY IN THE ARENA.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
             {PLANS.map((plan) => (
               <div 
                 key={plan.id}
                 className={cn(
                   "bento-card p-12 transition-all flex flex-col gap-12 relative overflow-hidden group",
                   plan.accent,
                   plan.popular && "glow-secondary"
                 )}
               >
                 {plan.popular && (
                   <div className="absolute top-0 right-0 px-8 py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest italic shadow-2xl">BEST VALUE</div>
                 )}
                 
                 <div className="flex justify-between items-start">
                    <div className="space-y-4">
                       <h3 className={cn("text-4xl text-impact leading-none", plan.textColor)}>{plan.name}</h3>
                       {plan.discount && (
                         <div className="inline-flex px-3 py-1 bg-black text-white">
                            <span className="text-[10px] font-black uppercase italic tracking-widest">{plan.discount}</span>
                         </div>
                       )}
                    </div>
                    <div className="text-right">
                       <p className={cn("text-5xl text-impact leading-none", plan.textColor)}>{plan.price}</p>
                       <p className={cn("text-[9px] font-black uppercase tracking-widest mt-3 opacity-60", plan.textColor)}>{plan.period}</p>
                    </div>
                 </div>

                 <div className="space-y-6 flex-1">
                    <p className={cn("text-[10px] font-black uppercase tracking-widest opacity-40 italic", plan.textColor)}>BENEFITS:</p>
                    {plan.features.map((feat, i) => (
                       <div key={i} className="flex items-center gap-4">
                          <CheckCircle2 className={cn("w-5 h-5", plan.popular ? "text-black" : "text-secondary")} />
                          <span className={cn("text-sm font-black uppercase", plan.textColor)}>{feat}</span>
                       </div>
                    ))}
                 </div>

                 <GameButton 
                   className="w-full h-20 text-sm"
                   onClick={() => handlePurchase(plan.id)}
                   disabled={data.isPro}
                   glow={plan.popular}
                   variant={plan.popular ? 'secondary' : 'primary'}
                 >
                    {data.isPro ? 'ACTIVE' : plan.btnText}
                 </GameButton>
               </div>
             ))}
          </div>

          <section className="bento-card p-12 bg-zinc-900 border border-white/5 space-y-12">
             <div className="flex items-center gap-6">
                <Activity className="w-8 h-8 text-secondary" />
                <h3 className="text-2xl text-impact text-white">FREE VS PRO</h3>
             </div>
             
             <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="border-b border-white/10">
                         <th className="py-6 text-[10px] font-black uppercase text-white/30 tracking-widest">FEATURE</th>
                         <th className="py-6 text-[10px] font-black uppercase text-white/30 tracking-widest text-center">BASIC</th>
                         <th className="py-6 text-[10px] font-black uppercase text-secondary tracking-widest text-center">PRO</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                      {[
                        { label: 'EXPERIENCE SPEED', free: '1.0X', pro: '5.0X' },
                        { label: 'ARENA ENERGY', free: '10 UNITS', pro: 'UNLIMITED' },
                        { label: 'TOURNAMENTS', free: 'LIMITED', pro: 'FREE' },
                        { label: 'CUSTOM AVATARS', free: 'BASIC', pro: 'ALL' },
                      ].map((row, i) => (
                         <tr key={i} className="group hover:bg-white/5 transition-colors">
                            <td className="py-8 text-sm font-black uppercase italic text-white/60">{row.label}</td>
                            <td className="py-8 text-sm font-black italic text-center text-white/20">{row.free}</td>
                            <td className="py-8 text-sm font-black italic text-center text-secondary">{row.pro}</td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </section>
      </main>
    </SceneContainer>
  );
}