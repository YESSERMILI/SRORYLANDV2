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
      <div className="w-full max-w-xl p-10 flex flex-col items-center text-center gap-12">
        
        {step === 1 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="space-y-6">
              <div className="w-24 h-24 bento-card bg-primary flex items-center justify-center mx-auto mb-8 glow-primary border-none">
                <User className="w-12 h-12 text-black" />
              </div>
              <h1 className="text-6xl lg:text-7xl text-impact text-white leading-none">WELCOME COMMANDER</h1>
              <p className="text-technical text-primary uppercase tracking-[0.4em]">REGISTRATION PHASE</p>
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
                placeholder="PHONE ID..."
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
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-right-12 duration-1000">
            <div className="space-y-6">
              <h1 className="text-6xl lg:text-7xl text-impact text-white leading-none">SELECT STYLE</h1>
              <p className="text-technical text-secondary uppercase tracking-[0.4em]">AVATAR_LINKING</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square bento-card transition-all cursor-pointer p-1",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary glow-primary bg-primary/20 scale-105 z-10' 
                      : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0 border-white/5'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden bento-card border-none">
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

            <div className="flex flex-col gap-6 w-full pt-8">
              <GameButton variant="primary" className="w-full h-20 text-xl" onClick={handleNext} glow>
                SAVE CHOICE
              </GameButton>
              <button onClick={() => setStep(1)} className="text-technical text-white/40 hover:text-white transition-colors py-2 italic tracking-[0.3em]">BACK TO ID</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-12 animate-in zoom-in duration-1000">
            <div className="relative inline-block">
              <div className="w-40 h-40 bento-card bg-secondary flex items-center justify-center relative z-10 mx-auto glow-secondary border-none">
                <PackageOpen className="w-20 h-20 text-white" />
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl lg:text-8xl text-impact text-white leading-none">READY TO PLAY</h1>
              <p className="text-technical text-primary uppercase tracking-[0.4em]">STARTING_ASSETS_LOCKED</p>
              
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div className="p-10 bento-card bg-white/5 border-white/5 space-y-6 hover:border-primary transition-colors group">
                  <Coins className="w-14 h-14 text-yellow-500 mx-auto transition-transform group-hover:scale-110" />
                  <div className="space-y-2">
                    <h4 className="text-4xl text-impact text-white leading-none">2.5K</h4>
                    <p className="text-technical text-white/20 italic">CREDITS</p>
                  </div>
                </div>
                <div className="p-10 bento-card bg-white/5 border-white/5 space-y-6 hover:border-secondary transition-colors group">
                  <Ticket className="w-14 h-14 text-secondary mx-auto transition-transform group-hover:scale-110" />
                  <div className="space-y-2">
                    <h4 className="text-4xl text-impact text-white leading-none">05</h4>
                    <p className="text-technical text-white/20 italic">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="primary" className="w-full h-24 mt-12 text-2xl" onClick={handleComplete} glow>
              START MISSION
            </GameButton>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
