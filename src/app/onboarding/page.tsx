"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { PackageOpen, Ticket, Coins, Check, User, Camera } from "lucide-react";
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
    <SceneContainer className="bg-background flex items-center justify-center">
      <div className="w-full max-w-lg p-12 flex flex-col items-center text-center gap-16">
        
        {step === 1 && (
          <div className="w-full space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-700">
            <div className="space-y-6">
              <div className="w-24 h-24 bento-card bg-primary/10 border-primary/40 flex items-center justify-center mx-auto mb-8 glow-primary">
                <User className="w-12 h-12 text-primary" />
              </div>
              <h1 className="text-6xl text-impact text-white leading-none">WELCOME COMMANDER</h1>
              <p className="text-technical text-white/20">IDENTIFICATION_PROTOCOL</p>
            </div>
            
            <div className="space-y-6 w-full">
              <Input 
                className="h-20 bg-black/60 border-white/10 rounded-none text-3xl text-impact px-8 text-white placeholder:text-white/10 focus:border-primary transition-all text-center"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input 
                className="h-20 bg-black/60 border-white/10 rounded-none text-3xl text-impact px-8 text-white placeholder:text-white/10 focus:border-primary transition-all text-center"
                placeholder="PHONE_ID..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
              />
              <div className="pt-10">
                <GameButton 
                  variant="primary"
                  className="w-full h-20 text-lg" 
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
          <div className="w-full space-y-16 animate-in fade-in slide-in-from-right-12 duration-700">
            <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white leading-none">SELECT STYLE</h1>
              <p className="text-technical text-white/20">AVATAR_SYNCING</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square bento-card transition-all cursor-pointer p-2",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary glow-primary bg-primary/10 scale-105 z-10' 
                      : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden modular-border border-white/10">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute -top-4 -right-4 bg-primary text-black p-2 shadow-2xl">
                      <Check className="w-6 h-6 font-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-6 w-full pt-10">
              <GameButton variant="primary" className="w-full h-20 text-lg" onClick={handleNext} glow>
                SAVE CHOICE
              </GameButton>
              <button onClick={() => setStep(1)} className="text-technical text-white/20 hover:text-white transition-colors py-2">BACK_TO_ID</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-16 animate-in zoom-in duration-700">
            <div className="relative inline-block">
              <div className="w-36 h-36 bento-card bg-primary/10 border-primary/40 flex items-center justify-center relative z-10 mx-auto glow-primary">
                <PackageOpen className="w-20 h-20 text-primary" />
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white leading-none">READY TO PLAY</h1>
              <p className="text-technical text-white/20">STARTING_ASSETS_LOCKED</p>
              
              <div className="grid grid-cols-2 gap-6 mt-16">
                <div className="p-10 bento-card bg-black/60 border-white/10 space-y-6 hover:border-primary transition-colors">
                  <Coins className="w-12 h-12 text-yellow-500 mx-auto" />
                  <div className="space-y-2">
                    <h4 className="text-4xl text-impact text-white">2.5K</h4>
                    <p className="text-technical text-white/30">CREDITS</p>
                  </div>
                </div>
                <div className="p-10 bento-card bg-black/60 border-white/10 space-y-6 hover:border-primary transition-colors">
                  <Ticket className="w-12 h-12 text-secondary mx-auto" />
                  <div className="space-y-2">
                    <h4 className="text-4xl text-impact text-white">05</h4>
                    <p className="text-technical text-white/30">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="primary" className="w-full h-24 mt-12 text-xl" onClick={handleComplete} glow>
              START MISSION
            </GameButton>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
