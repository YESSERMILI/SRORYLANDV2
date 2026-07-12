
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { ChevronRight, Lock, ShieldCheck, HelpCircle, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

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
      // Increased delay to make the "Welcome Back" text feel like it's charging longer
      const timer = setTimeout(() => {
        setStatus("opening");
      }, 2000); 
      return () => clearTimeout(timer);
    }
    if (status === "opening") {
      // Matches the 1.5s animation duration in CSS
      const timer = setTimeout(() => {
        router.push("/home");
      }, 1500); 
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
          <div className="mt-8 h-1 w-24 bg-primary/20 rounded-full overflow-hidden">
             <div className="h-full bg-primary animate-shimmer" style={{ width: '40%' }} />
          </div>
        </div>
      )}

      {/* MAGICAL BOOK OPENING STAGE */}
      {status === "opening" && (
        <div className="absolute inset-0 z-[200] perspective-[2000px] flex overflow-hidden pointer-events-none">
          {/* Left Page Stack */}
          <div className="w-1/2 h-full bg-primary relative origin-left animate-book-left shadow-2xl z-20 flex items-center justify-end">
             <div className="absolute inset-y-0 right-0 w-4 bg-white/20 border-r border-black/10" />
             <div className="absolute inset-y-4 right-2 w-1 bg-white/10 rounded-full" />
             <div className="absolute inset-y-12 right-4 w-0.5 bg-white/5 rounded-full" />
          </div>
          {/* Right Page Stack */}
          <div className="w-1/2 h-full bg-primary relative origin-right animate-book-right shadow-2xl z-10 flex items-center justify-start">
             <div className="absolute inset-y-0 left-0 w-4 bg-white/20 border-l border-black/10" />
             <div className="absolute inset-y-4 left-2 w-1 bg-white/10 rounded-full" />
             <div className="absolute inset-y-12 left-4 w-0.5 bg-white/5 rounded-full" />
          </div>
        </div>
      )}

      {/* Top Section: Branding */}
      <div className={cn(
        "w-full flex flex-col items-center gap-6 mt-6 transition-all duration-500",
        status !== "idle" && "opacity-0 scale-95"
      )}>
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
      <form onSubmit={handleLogin} className={cn(
        "w-full max-w-sm flex flex-col gap-5 transition-all duration-500",
        status !== "idle" && "opacity-0 translate-y-4"
      )}>
        <div className="space-y-2">
          <label className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest pl-2 italic">
            Phone Number
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pr-3 border-r border-primary/20">
              <svg width="24" height="16" viewBox="0 0 30 20" className="rounded-sm shadow-sm">
                <rect width="30" height="20" fill="#E20E17"/>
                <circle cx="15" cy="10" r="6" fill="#FFF"/>
                <path d="M15 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm2 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" fill="#E20E17"/>
                <circle cx="15.5" cy="10" r="3" fill="#E20E17"/>
                <circle cx="16.5" cy="10" r="3" fill="#FFF"/>
                <path d="M14 9.5l.3.8h.8l-.7.5.3.8-.7-.6-.7.6.3-.8-.7-.5h.8z" fill="#E20E17"/>
              </svg>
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
      <div className={cn(
        "w-full max-w-sm flex flex-col items-center gap-6 mb-6 transition-all duration-500",
        status !== "idle" && "opacity-0"
      )}>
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

      <style jsx global>{`
        @keyframes book-left {
          0% { transform: rotateY(0deg); opacity: 1; }
          30% { opacity: 1; }
          100% { transform: rotateY(-110deg); opacity: 0; }
        }
        @keyframes book-right {
          0% { transform: rotateY(0deg); opacity: 1; }
          30% { opacity: 1; }
          100% { transform: rotateY(110deg); opacity: 0; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .animate-book-left {
          animation: book-left 1.5s cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
        }
        .animate-book-right {
          animation: book-right 1.5s cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
        .perspective-2000 {
          perspective: 2000px;
        }
      `}</style>
    </div>
  );
}
