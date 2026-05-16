"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { PackageOpen, Ticket, Coins, Check, User } from "lucide-react";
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
    <SceneContainer className="bg-background flex items-center justify-center min-h-screen">
      <div className="w-full max-w-lg p-10 flex flex-col items-center text-center gap-10">
        
        {step === 1 && (
          <div className="w-full space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-4">
              <div className="w-20 h-20 bento-card bg-primary/10 border-primary/40 flex items-center justify-center mx-auto mb-6 glow-primary">
                <User className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-5xl text-impact text-white leading-none">WELCOME COMMANDER</h1>
              <p className="text-technical text-white/20 uppercase tracking-[0.3em]">IDENTIFICATION_STEP</p>
            </div>
            
            <div className="space-y-6 w-full">
              <Input 
                className="h-16 bg-black/60 border-white/10 rounded-none text-2xl text-impact px-8 text-white placeholder:text-white/10 focus:border-primary transition-all text-center"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input 
                className="h-16 bg-black/60 border-white/10 rounded-none text-2xl text-impact px-8 text-white placeholder:text-white/10 focus:border-primary transition-all text-center"
                placeholder="PHONE_ID..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
              />
              <div className="pt-6">
                <GameButton 
                  variant="primary"
                  className="w-full h-16 text-sm" 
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
          <div className="w-full space-y-10 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="space-y-4">
              <h1 className="text-5xl text-impact text-white leading-none">SELECT STYLE</h1>
              <p className="text-technical text-white/20 uppercase tracking-[0.3em]">AVATAR_LINKING</p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square bento-card transition-all cursor-pointer p-1",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary glow-primary bg-primary/10 scale-105 z-10' 
                      : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden bento-card border-white/10">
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
              <GameButton variant="primary" className="w-full h-16 text-sm" onClick={handleNext} glow>
                SAVE CHOICE
              </GameButton>
              <button onClick={() => setStep(1)} className="text-technical text-white/20 hover:text-white transition-colors py-2 italic">BACK_TO_ID</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-10 animate-in zoom-in duration-700">
            <div className="relative inline-block">
              <div className="w-32 h-32 bento-card bg-primary/10 border-primary/40 flex items-center justify-center relative z-10 mx-auto glow-primary">
                <PackageOpen className="w-16 h-16 text-primary" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl text-impact text-white leading-none">READY TO PLAY</h1>
              <p className="text-technical text-white/20 uppercase tracking-[0.3em]">STARTING_ASSETS_LOCKED</p>
              
              <div className="grid grid-cols-2 gap-6 mt-12">
                <div className="p-8 bento-card bg-black/60 border-white/10 space-y-4 hover:border-primary transition-colors">
                  <Coins className="w-10 h-10 text-yellow-500 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-3xl text-impact text-white">2.5K</h4>
                    <p className="text-technical text-white/30 italic">CREDITS</p>
                  </div>
                </div>
                <div className="p-8 bento-card bg-black/60 border-white/10 space-y-4 hover:border-primary transition-colors">
                  <Ticket className="w-10 h-10 text-secondary mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-3xl text-impact text-white">05</h4>
                    <p className="text-technical text-white/30 italic">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="primary" className="w-full h-20 mt-8 text-lg" onClick={handleComplete} glow>
              START MISSION
            </GameButton>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
