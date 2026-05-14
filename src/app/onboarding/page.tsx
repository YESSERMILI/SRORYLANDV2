"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Phone, Check, PackageOpen, Sparkles, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const AVATARS = PlaceHolderImages.filter(img => img.id.includes('avatar'));

export default function OnboardingPage() {
  const router = useRouter();
  const { updateData } = useGameData();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]?.imageUrl || "");

  useEffect(() => {
    if (!selectedAvatar && AVATARS.length > 0) {
      setSelectedAvatar(AVATARS[0].imageUrl);
    }
  }, [selectedAvatar]);

  const handleNext = () => setStep(step + 1);

  const handleComplete = () => {
    updateData({
      username,
      avatar: selectedAvatar,
      isNewUser: false,
      coins: 500,
      xp: 0,
      level: 1,
    });
    router.push("/home");
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-6 overflow-y-auto no-scrollbar max-w-sm mx-auto w-full">
        
        {/* Step 1: Basic Identity */}
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-center gap-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="space-y-6 text-center">
               <div className="inline-flex p-4 rounded-3xl bg-primary/10 border border-primary/30 mb-2 relative">
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                  <User className="w-10 h-10 text-primary relative z-10" />
               </div>
              <h1 className="text-5xl font-black font-headline uppercase tracking-tighter leading-none italic">
                Create <span className="text-primary block">Profile</span>
              </h1>
              <p className="text-muted-foreground text-sm font-medium leading-relaxed px-4">Initialize your combat record. This is how others will see you in the Arena.</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1 opacity-80">Callsign</label>
                <div className="relative group">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/40 group-focus-within:text-primary transition-colors w-5 h-5" />
                  <Input 
                    className="pl-14 h-16 bg-white/[0.03] border-white/10 text-lg font-headline font-bold rounded-2xl focus:border-primary/50 focus:bg-white/[0.05] transition-all"
                    placeholder="E.g. GhostWalker"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1 opacity-80">Comms Link</label>
                <div className="relative group">
                  <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/40 group-focus-within:text-primary transition-colors w-5 h-5" />
                  <Input 
                    className="pl-14 h-16 bg-white/[0.03] border-white/10 text-lg font-headline font-bold rounded-2xl focus:border-primary/50 focus:bg-white/[0.05] transition-all"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                  />
                </div>
              </div>
              
              <GameButton 
                className="w-full h-16 mt-4" 
                onClick={handleNext} 
                disabled={!username || !phone}
                glow
              >
                Proceed to Gear Up
              </GameButton>
            </div>
          </div>
        )}

        {/* Step 2: Hero Selection */}
        {step === 2 && (
          <div className="flex-1 flex flex-col gap-8 animate-in fade-in slide-in-from-right-12 duration-700 pt-10">
            <div className="text-center space-y-3">
              <h1 className="text-4xl font-black font-headline uppercase tracking-tighter italic">Select <span className="text-secondary">Avatar</span></h1>
              <p className="text-muted-foreground text-sm font-medium">Your visual projection in the competitive grid.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-5 pb-4">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-[3/4] rounded-[2rem] border-2 transition-all overflow-hidden relative group cursor-pointer",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary shadow-[0_0_30px_rgba(139,92,246,0.5)] scale-[1.05]' 
                      : 'border-white/10 grayscale opacity-40 hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <Image src={avatar.imageUrl} alt={avatar.description} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex items-end p-5">
                    <span className="text-[10px] font-headline font-black uppercase tracking-widest leading-none drop-shadow-lg">{avatar.description}</span>
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-4 right-4 bg-primary rounded-full p-2 shadow-xl animate-in zoom-in duration-300">
                      <Check className="w-5 h-5 text-white stroke-[4px]" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pb-6 space-y-4">
              <GameButton className="w-full h-16" variant="secondary" onClick={handleNext}>
                Finalize Identity
              </GameButton>
              <button 
                onClick={() => setStep(1)} 
                className="w-full text-[10px] font-black uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors py-2"
              >
                Go Back
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Loot Secured */}
        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-12 animate-in zoom-in-95 duration-1000">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[120px] animate-pulse rounded-full" />
              <div className="relative z-10 w-64 h-64 flex items-center justify-center bg-white/[0.03] rounded-[3rem] border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
                <PackageOpen className="w-32 h-32 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)] animate-bounce" />
                <Sparkles className="absolute -top-6 -right-6 w-16 h-16 text-secondary animate-pulse" />
              </div>
            </div>

            <div className="text-center space-y-6">
              <h1 className="text-6xl font-black font-headline uppercase tracking-tighter italic leading-none">
                Loot <span className="text-yellow-400 block">Secured</span>
              </h1>
              <p className="text-muted-foreground text-sm font-medium max-w-[260px] mx-auto leading-relaxed">System initialization complete. Your starter rewards have been credited.</p>
              
              <div className="grid grid-cols-3 gap-5 mt-10">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center border-yellow-400/30">
                    <span className="text-yellow-400 font-black text-lg">500</span>
                  </div>
                  <span className="text-[9px] uppercase font-black text-muted-foreground tracking-[0.2em]">Credits</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center border-primary/30">
                    <span className="text-primary font-black text-lg">5</span>
                  </div>
                  <span className="text-[9px] uppercase font-black text-muted-foreground tracking-[0.2em]">Tickets</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center border-secondary/30">
                    <ShieldCheck className="w-7 h-7 text-secondary" />
                  </div>
                  <span className="text-[9px] uppercase font-black text-muted-foreground tracking-[0.2em]">Status</span>
                </div>
              </div>
            </div>

            <div className="w-full mt-10">
              <GameButton className="w-full h-20 text-xl italic" variant="gold" onClick={handleComplete}>
                Enter The Arena
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}