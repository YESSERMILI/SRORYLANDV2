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
  const [phone, setPhone] = useState("");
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
      <div className="w-full max-w-2xl flex flex-col items-center text-center gap-16 relative">
        <div className="absolute inset-0 bg-primary/5 blur-[180px] pointer-events-none" />
        
        {step === 1 && (
          <div className="w-full space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000 z-10">
            <div className="space-y-6">
              <div className="w-24 h-24 bento-card bg-primary flex items-center justify-center mx-auto glow-primary border-none mb-8">
                <User className="w-12 h-12 text-black" />
              </div>
              <h1 className="text-7xl lg:text-9xl text-impact text-white leading-none">WELCOME</h1>
              <p className="text-technical text-primary">INITIAL_SETUP</p>
            </div>
            
            <div className="space-y-6 w-full max-w-md mx-auto">
              <Input 
                className="h-24 bg-white/5 border-white/10 rounded-none text-4xl text-impact px-12 text-white placeholder:text-white/10 focus:border-primary transition-all text-center border-2"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input 
                className="h-24 bg-white/5 border-white/10 rounded-none text-4xl text-impact px-12 text-white placeholder:text-white/10 focus:border-primary transition-all text-center border-2"
                placeholder="MOBILE_LINK..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
              />
              <div className="pt-10">
                <GameButton 
                  variant="primary"
                  className="w-full h-24 text-2xl" 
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
          <div className="w-full space-y-12 animate-in slide-in-from-right-12 duration-1000 z-10">
            <div className="space-y-6">
              <h1 className="text-7xl lg:text-9xl text-impact text-white leading-none">IDENTITY</h1>
              <p className="text-technical text-secondary">AVATAR_LINK</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 w-full max-w-md mx-auto">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square bento-card transition-all duration-500 cursor-pointer p-1.5",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary glow-primary bg-primary/20 scale-105 border-2' 
                      : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute -top-4 -right-4 bg-primary text-black p-2 shadow-2xl z-20">
                      <Check className="w-6 h-6 font-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-6 w-full max-w-md mx-auto pt-10">
              <GameButton variant="primary" className="w-full h-24 text-2xl" onClick={handleNext} glow>
                SAVE STYLE
              </GameButton>
              <button onClick={() => setStep(1)} className="text-technical text-white/40 hover:text-white transition-colors py-4 italic tracking-[0.4em]">BACK</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-16 animate-in zoom-in-95 duration-1000 z-10">
            <div className="w-40 h-40 bento-card bg-secondary flex items-center justify-center mx-auto glow-secondary border-none animate-float">
              <PackageOpen className="w-20 h-20 text-black" />
            </div>

            <div className="space-y-8">
              <h1 className="text-7xl lg:text-9xl text-impact text-white leading-none">ALL SET</h1>
              <p className="text-technical text-primary">RESERVE_ASSETS</p>
              
              <div className="grid grid-cols-2 gap-8 mt-12 max-w-md mx-auto">
                <div className="p-10 bento-card bg-white/5 border-white/10 space-y-6">
                  <Coins className="w-12 h-12 text-yellow-500 mx-auto" />
                  <div>
                    <h4 className="text-4xl text-impact text-white">UNLIMITED</h4>
                    <p className="text-technical text-white/30 italic">CREDITS</p>
                  </div>
                </div>
                <div className="p-10 bento-card bg-white/5 border-white/10 space-y-6">
                  <Ticket className="w-12 h-12 text-secondary mx-auto" />
                  <div>
                    <h4 className="text-4xl text-impact text-white">99</h4>
                    <p className="text-technical text-white/30 italic">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="primary" className="w-full h-28 mt-12 text-3xl max-w-md mx-auto" onClick={handleComplete} glow>
              START MISSION
            </GameButton>
          </div>
        )}
      </div>
    </SceneContainer>
  );
}