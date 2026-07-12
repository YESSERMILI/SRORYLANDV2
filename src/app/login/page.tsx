
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { Input } from "@/components/ui/input";
import { ChevronRight, Phone, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 8) {
      setIsSubmitting(true);
      // Simulate a quick magical transition
      setTimeout(() => {
        router.push("/library");
      }, 800);
    }
  };

  return (
    <SceneContainer className="flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-sm flex flex-col items-center gap-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Magic Icon Section */}
        <div className="text-center space-y-6">
          <div className="w-24 h-24 rounded-[2.8rem] bg-primary/5 border-2 border-primary/10 flex items-center justify-center mx-auto text-primary relative">
            <Phone className="w-10 h-10" />
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-background border-2 border-primary/20 rounded-full flex items-center justify-center">
               <ShieldCheck className="w-4 h-4 text-primary" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-4xl font-brand uppercase italic text-foreground tracking-tighter leading-none">
              SECURE <br/><span className="text-primary">ENTRANCE</span>
            </h1>
            <p className="text-sm font-medium text-foreground/40 font-body px-4">
              Connect your mobile to access the library of Tunisian wonders.
            </p>
          </div>
        </div>

        {/* Tactical Phone Input */}
        <form onSubmit={handleLogin} className="w-full space-y-6">
          <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-3 pr-4 border-r-2 border-primary/10">
              {/* Tunisian Flag */}
              <svg width="24" height="16" viewBox="0 0 30 20" className="rounded-sm">
                <rect width="30" height="20" fill="#E20E17"/>
                <circle cx="15" cy="10" r="6" fill="#FFF"/>
                <circle cx="16.5" cy="10" r="4.8" fill="#E20E17"/>
                <polygon points="15,6.5 16.2,9.7 19.5,9.7 16.8,11.7 17.8,14.9 15,12.9 12.2,14.9 13.2,11.7 10.5,9.7 13.8,9.7" fill="#E20E17"/>
              </svg>
              <span className="text-lg font-brand text-foreground/60 italic">+216</span>
            </div>
            
            <Input 
              type="tel"
              placeholder="00 000 000"
              className="h-20 w-full pl-40 bg-primary/5 border-2 border-primary/10 rounded-2xl text-2xl font-brand focus:border-primary transition-all text-foreground placeholder:text-foreground/10"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 8))}
              required
              autoFocus
            />
          </div>

          <button 
            type="submit"
            disabled={phoneNumber.length < 8 || isSubmitting}
            className="w-full h-20 bg-primary text-white rounded-2xl font-brand uppercase italic tracking-widest text-lg flex items-center justify-between px-10 active:scale-95 transition-all disabled:opacity-20 shadow-none border-none group"
          >
            <span>{isSubmitting ? "SYNCING..." : "ENTER STORYLAND"}</span>
            <ChevronRight className={cn("w-7 h-7 transition-transform", !isSubmitting && "group-hover:translate-x-2")} />
          </button>
        </form>

        <footer className="text-center pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full border border-primary/10">
            <span className="text-[9px] font-brand uppercase tracking-[0.2em] text-foreground/40 italic">
              Gateway_Protocol_Active
            </span>
          </div>
        </footer>
      </div>
    </SceneContainer>
  );
}
