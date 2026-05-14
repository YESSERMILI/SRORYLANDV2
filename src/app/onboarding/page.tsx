"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Phone, Check, PackageOpen } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const AVATARS = PlaceHolderImages.filter(img => img.id.includes('avatar'));

export default function OnboardingPage() {
  const router = useRouter();
  const { data, updateData } = useGameData();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [username, setUsername] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]?.imageUrl || "");

  // Ensure an avatar is selected if the list was initially empty but later populated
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
      <div className="flex-1 flex flex-col p-6 overflow-y-auto no-scrollbar">
        
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-4">
              <h1 className="text-4xl font-black font-headline uppercase tracking-tight">Access <span className="text-primary">Arena</span></h1>
              <p className="text-muted-foreground">Enter your credentials to begin your journey across the competitive grids.</p>
            </div>
            
            <div className="space-y-4">
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                <Input 
                  className="pl-12 h-14 bg-white/5 border-white/10 text-lg font-headline rounded-xl"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                />
              </div>
              <GameButton className="w-full h-14" onClick={handleNext} disabled={!phone}>
                Verify Identity
              </GameButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 flex flex-col justify-center gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-4">
              <h1 className="text-4xl font-black font-headline uppercase tracking-tight">Security <span className="text-secondary">Ping</span></h1>
              <p className="text-muted-foreground">A transmission has been sent. Enter the decoded sequence below.</p>
            </div>
            
            <div className="space-y-4 text-center">
              <div className="flex justify-between gap-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex-1 h-16 glass rounded-xl flex items-center justify-center text-3xl font-black text-white border-primary/30">
                    {otp[i] || "•"}
                  </div>
                ))}
              </div>
              <Input 
                className="opacity-0 absolute"
                autoFocus
                maxLength={4}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value);
                  if (e.target.value.length === 4) {
                    setTimeout(handleNext, 300);
                  }
                }}
              />
              <p className="text-xs text-primary font-bold uppercase tracking-widest cursor-pointer hover:underline">Resend Signal</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="pt-8 text-center space-y-2">
              <h1 className="text-3xl font-black font-headline uppercase tracking-tight">Select Hero</h1>
              <p className="text-muted-foreground text-sm">Choose your visual identity in the Arena.</p>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-4 px-2 no-scrollbar">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={`min-w-[160px] aspect-[3/4] rounded-2xl border-2 transition-all overflow-hidden relative group cursor-pointer ${
                    selectedAvatar === avatar.imageUrl ? 'border-primary shadow-[0_0_20px_rgba(139,92,246,0.6)] scale-105' : 'border-white/10 grayscale'
                  }`}
                >
                  <Image src={avatar.imageUrl} alt={avatar.description} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                    <span className="text-xs font-headline font-bold uppercase">{avatar.description}</span>
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-2 right-2 bg-primary rounded-full p-1">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                <Input 
                  className="pl-12 h-14 bg-white/5 border-white/10 text-lg font-headline rounded-xl"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <GameButton className="w-full h-14" onClick={handleNext} disabled={!username}>
                Claim Identity
              </GameButton>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-8 animate-in zoom-in duration-700">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse rounded-full" />
              <div className="relative z-10 w-48 h-48 flex items-center justify-center animate-bounce">
                <PackageOpen className="w-32 h-32 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <h1 className="text-4xl font-black font-headline uppercase tracking-tighter">Loot Drop!</h1>
              <p className="text-muted-foreground max-w-[250px] mx-auto">Welcome to the Arena. You've earned your first rewards.</p>
              
              <div className="flex justify-center gap-6 mt-8">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 glass rounded-full flex items-center justify-center mb-2 border-yellow-400/50">
                    <span className="text-yellow-400 font-bold">500</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Coins</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 glass rounded-full flex items-center justify-center mb-2 border-primary/50">
                    <span className="text-primary font-bold">5</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Tickets</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 glass rounded-full flex items-center justify-center mb-2 border-secondary/50">
                    <span className="text-secondary font-bold">Lvl 1</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Rank</span>
                </div>
              </div>
            </div>

            <GameButton className="w-full mt-12 h-14" variant="gold" onClick={handleComplete}>
              Enter The Hub
            </GameButton>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
