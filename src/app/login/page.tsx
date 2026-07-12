
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Input } from "@/components/ui/input";
import { ChevronRight, ShieldCheck, Lock, Phone } from "lucide-react";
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
      }, 1200);
    }
  };

  return (
    <SceneContainer className="flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-sm flex flex-col items-center gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Creative Header */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-[2rem] bg-primary/5 border-2 border-primary/20 flex items-center justify-center mx-auto text-primary relative">
            <ShieldCheck className="w-10 h-10" />
          </div>
          
          <div className="space-y-1">
            <h1 className="text-4xl font-brand uppercase italic text-foreground tracking-tighter leading-tight">
              GATEWAY <br/><span className="text-primary">PROTOCOL</span>
            </h1>
            <p className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">
              Tunisia_Sector_Library
            </p>
          </div>
        </div>

        {/* Tactical Login Form */}
        <form onSubmit={handleLogin} className="w-full space-y-4">
          
          {/* Phone Input Group */}
          <div className="space-y-2">
            <label className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest pl-2 italic">
              Mobile_Identity
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pr-3 border-r border-primary/20">
                {/* Correct Tunisian Flag */}
                <svg width="24" height="16" viewBox="0 0 30 20" className="rounded-sm">
                  <rect width="30" height="20" fill="#E20E17"/>
                  <circle cx="15" cy="10" r="6" fill="#FFF"/>
                  <path d="M16.5 10a4.8 4.8 0 1 1-2.2-4.1 5.5 5.5 0 1 0 0 8.2 4.8 4.8 0 0 1 2.2-4.1z" fill="#E20E17"/>
                  <path d="M14.9 8.5l.3.9h1l-.8.6.3.9-.8-.6-.8.6.3-.9-.8-.6h1z" fill="#E20E17" transform="translate(-0.5, 0.5)"/>
                </svg>
                <span className="text-sm font-brand text-foreground/60 font-bold">+216</span>
              </div>
              <Input 
                type="tel"
                placeholder="00 000 000"
                className="h-16 w-full pl-32 bg-primary/5 border-2 border-primary/10 rounded-xl text-lg font-brand focus:border-primary transition-all text-foreground placeholder:text-foreground/10"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 8))}
                required
              />
            </div>
          </div>

          {/* Password Input Group */}
          <div className="space-y-2">
            <label className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest pl-2 italic">
              Access_Key
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30">
                <Lock className="w-5 h-5" />
              </div>
              <Input 
                type="password"
                placeholder="••••••••"
                className="h-16 w-full pl-12 bg-primary/5 border-2 border-primary/10 rounded-xl text-lg font-brand focus:border-primary transition-all text-foreground placeholder:text-foreground/10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-4">
            <button 
              type="submit"
              disabled={phoneNumber.length < 8 || !password || isSubmitting}
              className="w-full h-16 bg-primary text-white rounded-xl font-brand uppercase italic tracking-[0.2em] text-sm flex items-center justify-between px-8 active:scale-95 transition-all disabled:opacity-20 group"
            >
              <span>{isSubmitting ? "INITIATING..." : "VERIFY_IDENTITY"}</span>
              <ChevronRight className={cn("w-6 h-6 transition-transform", !isSubmitting && "group-hover:translate-x-1")} />
            </button>
          </div>
        </form>

        <footer className="text-center">
          <div className="inline-flex items-center gap-2 text-[8px] font-brand uppercase tracking-[0.3em] text-foreground/20 italic">
            <Phone className="w-3 h-3" />
            Secure_Link_Established
          </div>
        </footer>
      </div>
    </SceneContainer>
  );
}
