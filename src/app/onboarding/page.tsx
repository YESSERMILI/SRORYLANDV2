"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { PackageOpen, Ticket, Coins, Check, User, Shield } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const AVATARS = PlaceHolderImages.filter(img => img.id.includes('avatar'));

export default function OnboardingPage() {
  const router = useRouter();
  const { updateData } = useGameData();
  const [step, setStep] = useState(1);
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
    <SceneContainer className="bg-black flex items-center justify-center min-h-screen p-6">
      <div className="w-full max-w-3xl flex flex-col items-center text-center gap-20 relative z-10">
        
        {step === 1 && (
          <div className="w-full space-y-20 animate-in fade-in slide-in-from-bottom-20 duration-1000">
            <div className="space-y-8">
              <div className="w-32 h-32 bento-card bg-primary flex items-center justify-center mx-auto glow-primary border-none">
                <User className="w-16 h-16 text-black" />
              </div>
              <h1 className="text-8xl lg:text-[11rem] text-impact text-white">WELCOME</h1>
              <p className="text-technical text-primary">INITIAL_USER_SETUP</p>
            </div>
            
            <div className="space-y-8 w-full max-w-lg mx-auto">
              <Input 
                className="h-28 bg-white/5 border-white/10 rounded-none text-5xl text-impact px-12 text-white placeholder:text-white/10 focus:border-primary transition-all text-center border-4"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <GameButton 
                variant="primary"
                className="w-full h-28 text-3xl" 
                onClick={handleNext} 
                disabled={!username}
                glow
              >
                CONFIRM ID
              </GameButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-16 animate-in slide-in-from-right-20 duration-1000">
            <div className="space-y-8">
              <h1 className="text-8xl lg:text-[11rem] text-impact text-white">IDENTITY</h1>
              <p className="text-technical text-secondary">SELECT_NEURAL_AVATAR</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-2xl mx-auto">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square bento-card transition-all duration-500 cursor-pointer p-2",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary glow-primary bg-primary/20 scale-105 border-4' 
                      : 'opacity-20 grayscale hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute -top-6 -right-6 bg-primary text-black p-3 shadow-2xl z-20">
                      <Check className="w-8 h-8 font-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-8 w-full max-w-lg mx-auto">
              <GameButton variant="primary" className="w-full h-28 text-3xl" onClick={handleNext} glow>
                SAVE AVATAR
              </GameButton>
              <button onClick={() => setStep(1)} className="text-technical text-white/30 hover:text-white transition-colors italic tracking-[0.5em]">GO_BACK</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-20 animate-in zoom-in-95 duration-1000">
            <div className="w-48 h-48 bento-card bg-secondary flex items-center justify-center mx-auto glow-secondary border-none animate-float">
              <PackageOpen className="w-24 h-24 text-black" />
            </div>

            <div className="space-y-10">
              <h1 className="text-8xl lg:text-[11rem] text-impact text-white">ALL SET</h1>
              <p className="text-technical text-primary">RESERVING_ASSETS</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                <div className="p-12 bento-card bg-white/5 border-white/10 space-y-8 flex flex-col items-center">
                  <Coins className="w-16 h-16 text-yellow-500" />
                  <div>
                    <h4 className="text-6xl text-impact text-white">UNLIMITED</h4>
                    <p className="text-technical text-white/30 italic">CREDITS_NODE</p>
                  </div>
                </div>
                <div className="p-12 bento-card bg-white/5 border-white/10 space-y-8 flex flex-col items-center">
                  <Ticket className="w-16 h-16 text-secondary" />
                  <div>
                    <h4 className="text-6xl text-impact text-white">99</h4>
                    <p className="text-technical text-white/30 italic">ARENA_PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="primary" className="w-full h-32 text-4xl max-w-lg mx-auto" onClick={handleComplete} glow>
              START MISSION
            </GameButton>
          </div>
        )}
      </div>
    </SceneContainer>
  );
}