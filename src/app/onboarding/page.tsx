"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Phone, Check, PackageOpen, Sparkles } from "lucide-react";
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
          <div className="flex-1 flex flex-col justify-center gap-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-4 text-center">
               <div className="inline-flex p-3 rounded-2xl bg-primary/10 border border-primary/20 mb-2">
                  <User className="w-8 h-8 text-primary" />
               </div>
              <h1 className="text-4xl font-black font-headline uppercase tracking-tight leading-tight">Create <span className="text-primary">Profile</span></h1>
              <p className="text-muted-foreground text-sm">Initialize your combat record. This is how others will see you in the Arena.</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-primary ml-1">Callsign</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50 w-5 h-5" />
                  <Input 
                    className="pl-12 h-14 bg-white/5 border-white/10 text-lg font-headline rounded-2xl focus:border-primary/50 transition-all"
                    placeholder="E.g. GhostWalker"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-primary ml-1">Comms Link</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50 w-5 h-5" />
                  <Input 
                    className="pl-12 h-14 bg-white/5 border-white/10 text-lg font-headline rounded-2xl focus:border-primary/50 transition-all"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                  />
                </div>
              </div>
              
              <GameButton 
                className="w-full h-14 mt-4" 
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
          <div className="flex-1 flex flex-col gap-8 animate-in fade-in slide-in-from-right-8 duration-500 pt-10">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-black font-headline uppercase tracking-tight">Select <span className="text-secondary">Avatar</span></h1>
              <p className="text-muted-foreground text-sm">Your visual projection in the competitive grid.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pb-4">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-[3/4] rounded-3xl border-2 transition-all overflow-hidden relative group cursor-pointer",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary shadow-[0_0_30px_rgba(139,92,246,0.4)] scale-[1.02]' 
                      : 'border-white/5 grayscale opacity-60 hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <Image src={avatar.imageUrl} alt={avatar.description} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-4">
                    <span className="text-[10px] font-headline font-black uppercase tracking-tighter line-clamp-1">{avatar.description}</span>
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-3 right-3 bg-primary rounded-full p-1.5 shadow-lg">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pb-6">
              <GameButton className="w-full h-14" variant="secondary" onClick={handleNext}>
                Finalize Identity
              </GameButton>
              <button onClick={() => setStep(1)} className="w-full text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-4 hover:text-white transition-colors">Go Back</button>
            </div>
          </div>
        )}

        {/* Step 3: Loot Drop */}
        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-10 animate-in zoom-in-95 duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-[100px] animate-pulse rounded-full" />
              <div className="relative z-10 w-56 h-56 flex items-center justify-center bg-white/5 rounded-full border border-white/10 shadow-2xl">
                <PackageOpen className="w-32 h-32 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)] animate-bounce" />
                <Sparkles className="absolute -top-4 -right-4 w-12 h-12 text-secondary animate-pulse" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <h1 className="text-5xl font-black font-headline uppercase tracking-tighter italic">Loot <span className="text-yellow-400">Secured</span></h1>
              <p className="text-muted-foreground text-sm max-w-[280px] mx-auto leading-relaxed">System initialization complete. Your starter rewards have been credited to your account.</p>
              
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center border-yellow-400/30">
                    <span className="text-yellow-400 font-black text-sm">500</span>
                  </div>
                  <span className="text-[8px] uppercase font-black text-muted-foreground tracking-widest">Credits</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center border-primary/30">
                    <span className="text-primary font-black text-sm">5</span>
                  </div>
                  <span className="text-[8px] uppercase font-black text-muted-foreground tracking-widest">Tickets</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center border-secondary/30">
                    <span className="text-secondary font-black text-[10px]">Rank 1</span>
                  </div>
                  <span className="text-[8px] uppercase font-black text-muted-foreground tracking-widest">Status</span>
                </div>
              </div>
            </div>

            <div className="w-full mt-8">
              <GameButton className="w-full h-16 text-lg" variant="gold" onClick={handleComplete}>
                Enter The Arena
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
