"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { ChevronRight, Lock, ShieldCheck, HelpCircle, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 8 && password.length > 0) {
      setIsSubmitting(true);
      setTimeout(() => {
        router.push("/home");
      }, 1000);
    }
  };

  return (
    <div className="h-[100dvh] w-full flex flex-col items-center justify-between p-8 bg-background overflow-hidden select-none">
      
      {/* Top Section: Branding */}
      <div className="w-full flex flex-col items-center gap-6 mt-6">
        <div className="w-20 h-20 rounded-[2rem] bg-primary/5 border-2 border-primary/10 flex items-center justify-center text-primary">
          <Lock className="w-10 h-10" />
        </div>
        <div className="text-center w-full">
          <h1 className="text-4xl md:text-5xl font-brand uppercase italic text-foreground tracking-tighter leading-none whitespace-nowrap">
            WELCOME BACK
          </h1>
          <p className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.3em] italic mt-3">
            STORYLAND LIBRARY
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
              <svg width="24" height="16" viewBox="0 0 30 20" className="rounded-sm">
                <rect width="30" height="20" fill="#E20E17"/>
                <circle cx="15" cy="10" r="6" fill="#FFF"/>
                <circle cx="15.5" cy="10" r="4.5" fill="#E20E17"/>
                <circle cx="16.5" cy="10" r="4.5" fill="#FFF"/>
                <path d="M14.5 8.5l.3.9h.9l-.7.5.3.9-.8-.6-.8.6.3-.9-.7-.5h.9z" fill="#E20E17"/>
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
            <button type="button" className="text-[9px] font-brand font-bold text-foreground/40 uppercase hover:text-primary transition-colors flex items-center gap-1 italic">
              <HelpCircle className="w-3 h-3" />
              Forgot Password?
            </button>
          </div>
        </div>

        <div className="pt-2">
          <button 
            type="submit"
            disabled={phoneNumber.length < 8 || !password || isSubmitting}
            className="w-full h-16 bg-primary text-white rounded-2xl font-brand uppercase italic tracking-[0.2em] text-sm flex items-center justify-between px-8 active:scale-95 transition-all disabled:opacity-20 group"
          >
            <span>{isSubmitting ? "Syncing..." : "Login"}</span>
            <ChevronRight className={cn("w-6 h-6 transition-transform", !isSubmitting && "group-hover:translate-x-1")} />
          </button>
        </div>
      </form>

      {/* Bottom Section: Footer Links & Security */}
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
  );
}
