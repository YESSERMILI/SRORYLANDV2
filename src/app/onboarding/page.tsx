"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Phone, Check, PackageOpen, Sparkles, Ticket, Coins, Zap } from "lucide-react";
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
      coins: 2000,
      tickets: 5,
      xp: 0,
      level: 1,
    });
    router.push("/home");
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-6 overflow-y-auto no-scrollbar max-w-xl mx-auto w-full py-16">
        
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-center gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-6 text-center">
               <div className="inline-flex p-6 rounded-full bg-primary/10 border border-primary/20 mb-4">
                  <User className="w-12 h-12 text-primary" />
               </div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
                Welcome <span className="text-primary block">Friend</span>
              </h1>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Set up your profile to start playing.</p>
            </div>
            
            <div className="space-y-6 max-w-sm mx-auto w-full">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Username</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 w-5 h-5" />
                  <Input 
                    className="pl-14 h-16 bg-white/[0.03] border-white/10 text-lg font-bold rounded-2xl focus:border-primary/50"
                    placeholder="e.g. QuizMaster"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 w-5 h-5" />
                  <Input 
                    className="pl-14 h-16 bg-white/[0.03] border-white/10 text-lg font-bold rounded-2xl focus:border-primary/50"
                    placeholder="+213..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                  />
                </div>
              </div>
              
              <GameButton 
                className="w-full h-16 mt-4 rounded-2xl" 
                onClick={handleNext} 
                disabled={!username || !phone}
                glow
              >
                Continue
              </GameButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 flex flex-col gap-10 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="text-center space-y-3">
               <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">Pick an <span className="text-secondary block">Avatar</span></h1>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Choose a look for your profile.</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square rounded-3xl border-4 transition-all overflow-hidden relative cursor-pointer",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary shadow-xl scale-[1.02]' 
                      : 'border-white/5 opacity-40 hover:opacity-100'
                  )}
                >
                  <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-3 right-3 bg-primary rounded-full p-1.5 shadow-lg">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pb-10 flex flex-col gap-4 max-w-sm mx-auto w-full">
              <GameButton className="w-full h-16 rounded-2xl" variant="secondary" onClick={handleNext}>
                I like this one
              </GameButton>
              <button 
                onClick={() => setStep(1)} 
                className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors py-2"
              >
                Go Back
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-12 animate-in zoom-in-95 duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] animate-pulse rounded-full" />
              <div className="relative z-10 w-64 h-64 flex items-center justify-center bg-black/40 rounded-full border-2 border-white/5">
                <PackageOpen className="w-32 h-32 text-yellow-400 drop-shadow-xl animate-bounce" />
              </div>
            </div>

            <div className="text-center space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
                Starter <span className="text-yellow-400 block">Gift</span>
              </h1>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest leading-relaxed max-w-xs mx-auto">Welcome to the community! We've added some rewards to your account.</p>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-20 h-20 glass-panel rounded-2xl flex items-center justify-center border-yellow-500/20">
                    <Coins className="w-10 h-10 text-yellow-400" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl font-bold">2,000</span>
                    <span className="text-[10px] uppercase font-bold text-white/30">Coins</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-20 h-20 glass-panel rounded-2xl flex items-center justify-center border-primary/20">
                    <Ticket className="w-10 h-10 text-primary" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl font-bold">5</span>
                    <span className="text-[10px] uppercase font-bold text-white/30">Tickets</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full mt-10 max-w-xs mx-auto">
              <GameButton className="w-full h-18 text-xl rounded-2xl" variant="gold" onClick={handleComplete}>
                Start Playing
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}