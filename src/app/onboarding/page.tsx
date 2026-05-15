"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Phone, Check, PackageOpen, Ticket, Coins } from "lucide-react";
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
      <div className="flex-1 flex flex-col p-6 overflow-y-auto no-scrollbar max-w-xl mx-auto w-full py-12">
        
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-center gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-4 text-center">
              <div className="inline-flex p-4 rounded-3xl bg-primary/10 border border-primary/20 mb-2">
                <User className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white">
                WELCOME <span className="text-primary block">FRIEND</span>
              </h1>
              <p className="text-white/40 text-[9px] font-bold uppercase tracking-[0.3em]">Identify yourself to proceed.</p>
            </div>
            
            <div className="space-y-4 max-w-sm mx-auto w-full">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase tracking-widest text-primary ml-1">Username</label>
                <Input 
                  className="h-14 bg-slate-900 border-white/5 text-base font-bold rounded-xl focus:border-primary/50"
                  placeholder="e.g. Master_X"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase tracking-widest text-primary ml-1">Mobile Number</label>
                <Input 
                  className="h-14 bg-slate-900 border-white/5 text-base font-bold rounded-xl focus:border-primary/50"
                  placeholder="+213..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                />
              </div>
              
              <GameButton 
                className="w-full h-14 mt-4 rounded-xl text-[11px]" 
                onClick={handleNext} 
                disabled={!username || !phone}
              >
                Continue
              </GameButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="text-center space-y-2">
               <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white">SELECT <span className="text-primary block">AVATAR</span></h1>
              <p className="text-white/40 text-[9px] font-bold uppercase tracking-[0.3em]">Choose your visual ID.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square rounded-2xl border-2 transition-all overflow-hidden relative cursor-pointer",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
                      : 'border-white/5 opacity-40 grayscale hover:opacity-100'
                  )}
                >
                  <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-2 right-2 bg-primary rounded-full p-1 shadow-lg">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pb-6 flex flex-col gap-3 max-w-sm mx-auto w-full">
              <GameButton className="w-full h-14 rounded-xl text-[11px]" onClick={handleNext}>
                Ready to Proceed
              </GameButton>
              <button 
                onClick={() => setStep(1)} 
                className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors py-2 italic"
              >
                Back
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-10 animate-in zoom-in-95 duration-500">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="relative z-10 w-48 h-48 flex items-center justify-center bg-slate-900 rounded-[2rem] border border-white/10">
                <PackageOpen className="w-24 h-24 text-primary drop-shadow-lg" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white">
                STARTER <span className="text-primary block">GIFT</span>
              </h1>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest leading-relaxed max-w-xs mx-auto">We've added some credits to your account to get you started.</p>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex flex-col items-center gap-2 p-4 bg-slate-900 rounded-2xl border border-white/5">
                  <Coins className="w-8 h-8 text-primary" />
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-xl font-black italic uppercase">2,000</span>
                    <span className="text-[8px] uppercase font-bold text-white/30 tracking-widest">Coins</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2 p-4 bg-slate-900 rounded-2xl border border-white/5">
                  <Ticket className="w-8 h-8 text-white/60" />
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-xl font-black italic uppercase">5</span>
                    <span className="text-[8px] uppercase font-bold text-white/30 tracking-widest">Tickets</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full mt-6 max-w-xs mx-auto">
              <GameButton className="w-full h-16 text-sm rounded-xl" onClick={handleComplete}>
                Start Playing
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}