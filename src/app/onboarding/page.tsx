"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { PackageOpen, Ticket, Coins, Check, User, ShieldCheck } from "lucide-react";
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

  const handleNext = () => setStep(step + 1);

  const handleComplete = () => {
    updateData({
      username,
      avatar: selectedAvatar,
      isNewUser: false,
      coins: 999999999,
      tickets: 99,
      xp: 0,
      level: 1,
    });
    router.push("/home");
  };

  return (
    <SceneContainer className="bg-background flex items-center justify-center min-h-screen p-6">
      <div className="w-full max-w-xl flex flex-col items-center text-center gap-12 relative">
        <div className="absolute inset-0 bg-primary/5 blur-[150px] pointer-events-none" />
        
        {step === 1 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-700 z-10">
            <div className="space-y-4">
              <div className="w-20 h-20 bento-card bg-primary flex items-center justify-center mx-auto mb-6 glow-primary border-none">
                <User className="w-10 h-10 text-black" />
              </div>
              <h1 className="text-6xl text-impact text-white leading-none italic">WELCOME</h1>
              <p className="text-technical text-primary uppercase tracking-[0.4em]">REGISTRATION</p>
            </div>
            
            <div className="space-y-4 w-full">
              <Input 
                className="h-20 bg-white/5 border-white/10 rounded-none text-3xl text-impact px-10 text-white placeholder:text-white/10 focus:border-primary transition-all text-center"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input 
                className="h-20 bg-white/5 border-white/10 rounded-none text-3xl text-impact px-10 text-white placeholder:text-white/10 focus:border-primary transition-all text-center"
                placeholder="PHONE..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
              />
              <div className="pt-8">
                <GameButton 
                  variant="primary"
                  className="w-full h-20 text-xl" 
                  onClick={handleNext} 
                  disabled={!username || !phone}
                  glow
                >
                  START SETUP
                </GameButton>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-10 animate-in fade-in slide-in-from-right-12 duration-700 z-10">
            <div className="space-y-4">
              <h1 className="text-6xl text-impact text-white leading-none italic">SELECT STYLE</h1>
              <p className="text-technical text-secondary uppercase tracking-[0.4em]">AVATAR_LINK</p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square bento-card transition-all cursor-pointer p-1",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary glow-primary bg-primary/20 scale-105' 
                      : 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute -top-3 -right-3 bg-primary text-black p-1.5 shadow-2xl">
                      <Check className="w-5 h-5 font-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 w-full pt-6">
              <GameButton variant="primary" className="w-full h-20 text-xl" onClick={handleNext} glow>
                SAVE CHOICE
              </GameButton>
              <button onClick={() => setStep(1)} className="text-technical text-white/40 hover:text-white transition-colors py-2 italic tracking-[0.3em] uppercase">BACK</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-12 animate-in zoom-in duration-700 z-10">
            <div className="w-32 h-32 bento-card bg-secondary flex items-center justify-center mx-auto glow-secondary border-none animate-float">
              <PackageOpen className="w-16 h-16 text-black" />
            </div>

            <div className="space-y-4">
              <h1 className="text-6xl text-impact text-white leading-none italic">READY</h1>
              <p className="text-technical text-primary uppercase tracking-[0.4em]">STARTING ASSETS</p>
              
              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="p-8 bento-card bg-white/5 border-white/5 space-y-4">
                  <Coins className="w-10 h-10 text-yellow-500 mx-auto" />
                  <div>
                    <h4 className="text-3xl text-impact text-white">999M</h4>
                    <p className="text-technical text-white/20 italic">CREDITS</p>
                  </div>
                </div>
                <div className="p-8 bento-card bg-white/5 border-white/5 space-y-4">
                  <Ticket className="w-10 h-10 text-secondary mx-auto" />
                  <div>
                    <h4 className="text-3xl text-impact text-white">99</h4>
                    <p className="text-technical text-white/20 italic">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="primary" className="w-full h-24 mt-8 text-2xl" onClick={handleComplete} glow>
              START MISSION
            </GameButton>
          </div>
        )}
      </div>
    </SceneContainer>
  );
}