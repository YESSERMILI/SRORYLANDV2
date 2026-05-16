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
    <SceneContainer className="bg-black flex items-center justify-center min-h-screen p-8">
      <div className="w-full max-w-4xl flex flex-col items-center text-center gap-16 relative z-10">
        
        {step === 1 && (
          <div className="w-full space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="space-y-6">
              <div className="w-24 h-24 bento-card bg-primary flex items-center justify-center mx-auto glow-primary border-none">
                <User className="w-12 h-12 text-black" />
              </div>
              <h1 className="text-7xl lg:text-[10rem] text-impact text-white leading-[0.85]">IDENTITY</h1>
              <p className="text-technical text-primary tracking-[0.4em]">Initial User Registration</p>
            </div>
            
            <div className="space-y-8 w-full max-w-lg mx-auto">
              <Input 
                className="h-24 bg-white/5 border-white/10 rounded-none text-5xl text-impact px-10 text-white placeholder:text-white/5 focus:border-primary transition-all text-center border-4"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <GameButton 
                variant="primary"
                className="w-full h-24 text-2xl" 
                onClick={handleNext} 
                disabled={!username}
                glow
              >
                CONFIRM IDENTITY
              </GameButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-12 animate-in slide-in-from-right-12 duration-1000">
            <div className="space-y-6">
              <h1 className="text-7xl lg:text-[10rem] text-impact text-white leading-[0.85]">AVATAR</h1>
              <p className="text-technical text-secondary tracking-[0.4em]">Select Neural Interface</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-3xl mx-auto">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square bento-card transition-all duration-500 cursor-pointer p-1.5 border-4",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary glow-primary bg-primary/10 scale-105' 
                      : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0 border-white/5'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-4 right-4 bg-primary text-black p-2 shadow-2xl z-20">
                      <Check className="w-6 h-6 font-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-6 w-full max-w-lg mx-auto mt-12">
              <GameButton variant="primary" className="w-full h-24 text-2xl" onClick={handleNext} glow>
                SAVE AVATAR
              </GameButton>
              <button onClick={() => setStep(1)} className="text-technical text-white/30 hover:text-white transition-colors italic tracking-[0.5em] uppercase">Return</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-16 animate-in zoom-in-95 duration-1000">
            <div className="w-32 h-32 bento-card bg-secondary flex items-center justify-center mx-auto glow-secondary border-none animate-float">
              <PackageOpen className="w-16 h-16 text-black" />
            </div>

            <div className="space-y-10">
              <h1 className="text-7xl lg:text-[10rem] text-impact text-white leading-[0.85]">READY</h1>
              <p className="text-technical text-primary tracking-[0.4em]">Provisioning Resources</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <div className="p-10 bento-card bg-white/5 border-white/10 space-y-6 flex flex-col items-center border-4">
                  <Coins className="w-12 h-12 text-yellow-500" />
                  <div>
                    <h4 className="text-5xl text-impact text-white">UNLIMITED</h4>
                    <p className="text-technical text-white/30 uppercase tracking-[0.2em] italic">Credits Node</p>
                  </div>
                </div>
                <div className="p-10 bento-card bg-white/5 border-white/10 space-y-6 flex flex-col items-center border-4">
                  <Ticket className="w-12 h-12 text-secondary" />
                  <div>
                    <h4 className="text-5xl text-impact text-white">99</h4>
                    <p className="text-technical text-white/30 uppercase tracking-[0.2em] italic">Arena Passes</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="primary" className="w-full h-24 text-3xl max-w-lg mx-auto" onClick={handleComplete} glow>
              START MISSION
            </GameButton>
          </div>
        )}
      </div>
    </SceneContainer>
  );
}