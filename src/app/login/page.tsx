"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { ChevronRight, Lock, ShieldCheck, HelpCircle, FileText, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @fileOverview Login page for StoryLand.
 * Features a high-fidelity 'Celestial Bloom' transition instead of the previous book animation.
 */

export default function LoginPage() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "verifying" | "welcoming" | "opening">("idle");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 8 && password.length > 0) {
      setStatus("verifying");
      setTimeout(() => {
        setStatus("welcoming");
      }, 800);
    }
  };

  useEffect(() => {
    if (status === "welcoming") {
      const timer = setTimeout(() => {
        setStatus("opening");
      }, 2000); 
      return () => clearTimeout(timer);
    }
    if (status === "opening") {
      const timer = setTimeout(() => {
        router.push("/home");
      }, 1600); 
      return () => clearTimeout(timer);
    }
  }, [status, router]);

  return (
    <div className="h-[100dvh] w-full flex flex-col items-center justify-between p-8 bg-background overflow-hidden select-none relative">
      
      {/* MAGICAL WELCOME STAGE */}
      {status === "welcoming" && (
        <div className="absolute inset-0 z-[100] bg-background flex flex-col items-center justify-center animate-in fade-in duration-500 px-6">
          <h2 className="text-4xl md:text-6xl font-brand italic text-primary tracking-tighter text-center whitespace-nowrap animate-in zoom-in-95 duration-700">
            Welcome Back
          </h2>
          <div className="mt-8 h-1.5 w-32 bg-primary/10 rounded-full overflow-hidden">
             <div className="h-full bg-primary animate-shimmer" style={{ width: '100%' }} />
          </div>
        </div>
      )}

      {/* NEW CELESTIAL BLOOM ANIMATION */}
      {status === "opening" && (
        <div className="absolute inset-0 z-[200] flex items-center justify-center bg-background pointer-events-none">
          <div className="relative flex items-center justify-center">
            {/* Core Bloom Ring */}
            <div className="absolute w-4 h-4 rounded-full bg-primary animate-bloom shadow-[0_0_100px_rgba(var(--primary),0.8)]" />
            <div className="absolute w-4 h-4 rounded-full border-4 border-primary/20 animate-bloom-delayed" />
            
            {/* Starburst Particles */}
            {[...Array(40)].map((_, i) => (
              <div 
                key={i}
                className="absolute w-1 h-1 bg-primary rounded-full animate-starburst"
                style={{
                  '--angle': `${(i * 360) / 40}deg`,
                  '--dist': `${150 + Math.random() * 400}px`,
                  '--size': `${Math.random() * 4 + 2}px`,
                  animationDelay: `${Math.random() * 0.4}s`
                } as any}
              />
            ))}
          </div>
          
          {/* Final Transition Flash */}
          <div className="absolute inset-0 bg-primary opacity-0 animate-final-flash" />
        </div>
      )}

      {/* IDLE / VERIFYING STAGE: LOGIN FORM */}
      <div className={cn(
        "w-full flex-1 flex flex-col items-center justify-between transition-all duration-700",
        status !== "idle" && status !== "verifying" && "opacity-0 scale-95 pointer-events-none"
      )}>
        {/* Top Section: Branding */}
        <div className="w-full flex flex-col items-center gap-6 mt-6">
          <div className="w-20 h-20 rounded-[2.5rem] bg-primary/5 border-2 border-primary/10 flex items-center justify-center text-primary">
            <Lock className="w-10 h-10" />
          </div>
          <div className="text-center w-full px-4">
            <h1 className="text-4xl md:text-5xl font-brand uppercase italic text-foreground tracking-tighter leading-none whitespace-nowrap text-center">
              Welcome Back
            </h1>
            <p className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.3em] italic mt-3">
              Library of Wonders
            </p>
          </div>
        </div>

        {/* Middle Section: Form */}
        <form onSubmit={handleLogin} className="w-full max-w-sm flex flex-col gap-5">
          <div className="space-y-2">
            <label className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest pl-2 italic">
              Phone Number
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pr-3 border-r border-primary/20">
                <div className="w-6 h-4 bg-primary/20 rounded-sm overflow-hidden" />
                <span className="text-sm font-brand text-foreground/60 font-bold">+216</span>
              </div>
              <Input 
                type="tel"
                placeholder="00 000 000"
                className="h-16 w-full pl-32 bg-primary/5 border-2 border-primary/10 rounded-2xl text-lg font-brand focus:border-primary transition-all text-foreground placeholder:text-foreground/10"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 8))}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest pl-2 italic">
              Password
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30">
                <Lock className="w-5 h-5" />
              </div>
              <Input 
                type="password"
                placeholder="••••••••"
                className="h-16 w-full pl-12 bg-primary/5 border-2 border-primary/10 rounded-2xl text-lg font-brand focus:border-primary transition-all text-foreground placeholder:text-foreground/10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-end pr-2">
              <Link href="#" className="text-[9px] font-brand font-bold text-foreground/40 uppercase hover:text-primary transition-colors flex items-center gap-1 italic">
                <HelpCircle className="w-3 h-3" />
                Forgot?
              </Link>
            </div>
          </div>

          <div className="pt-2">
            <button 
              type="submit"
              disabled={phoneNumber.length < 8 || !password || status !== "idle"}
              className="w-full h-16 bg-primary text-white rounded-2xl font-brand uppercase italic tracking-[0.2em] text-sm flex items-center justify-between px-8 active:scale-95 transition-all disabled:opacity-20 group shadow-lg"
            >
              <span>{status === "verifying" ? "Syncing..." : "Open Library"}</span>
              <ChevronRight className={cn("w-6 h-6 transition-transform", status === "idle" && "group-hover:translate-x-1")} />
            </button>
          </div>
        </form>

        {/* Bottom Section */}
        <div className="w-full max-w-sm flex flex-col items-center gap-6 mb-6">
          <div className="flex items-center gap-2 text-[9px] font-brand font-bold uppercase tracking-[0.2em] text-primary italic">
            <ShieldCheck className="w-4 h-4" />
            Secure Access Verified
          </div>
          
          <div className="flex items-center gap-8 w-full justify-center">
            <Link href="/regulations" className="text-[8px] font-brand font-bold text-foreground/20 uppercase tracking-[0.3em] italic hover:text-foreground/40 flex items-center gap-1">
              <FileText className="w-2.5 h-2.5" />
              Regulations
            </Link>
            <span className="w-1 h-1 bg-foreground/10 rounded-full" />
            <button type="button" className="text-[8px] font-brand font-bold text-foreground/20 uppercase tracking-[0.3em] italic hover:text-foreground/40">
              Privacy
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes bloom {
          0% { transform: scale(1); opacity: 1; filter: blur(0px); }
          100% { transform: scale(60); opacity: 0; filter: blur(20px); }
        }
        @keyframes bloom-delayed {
          0% { transform: scale(1); opacity: 0; }
          30% { opacity: 0.5; }
          100% { transform: scale(100); opacity: 0; }
        }
        @keyframes starburst {
          0% { transform: rotate(var(--angle)) translateX(0) scale(1); opacity: 1; }
          100% { transform: rotate(var(--angle)) translateX(var(--dist)) scale(0); opacity: 0; }
        }
        @keyframes final-flash {
          0%, 60% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-bloom {
          animation: bloom 1.6s cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
        }
        .animate-bloom-delayed {
          animation: bloom-delayed 1.6s cubic-bezier(0.645, 0.045, 0.355, 1) 0.2s forwards;
        }
        .animate-starburst {
          animation: starburst 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .animate-final-flash {
          animation: final-flash 1.6s forwards;
        }
        .animate-shimmer {
          animation: shimmer 1.2s infinite linear;
        }
      `}</style>
    </div>
  );
}
