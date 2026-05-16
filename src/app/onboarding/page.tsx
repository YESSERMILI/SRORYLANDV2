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
      <div className="w-full max-w-md p-8 flex flex-col items-center text-center">
        
        {step === 1 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-700">
            <div className="space-y-4">
              <div className="w-20 h-20 bento-card bg-primary/10 border-primary/40 flex items-center justify-center mx-auto mb-6">
                <User className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-5xl text-impact text-white leading-none">WELCOME PLAYER</h1>
              <p className="text-[10px] font-black uppercase tracking-[0.6em] text-white/20 italic">IDENTIFICATION</p>
            </div>
            
            <div className="space-y-4 w-full">
              <Input 
                className="h-16 bg-black/40 border-white/5 rounded-none text-2xl text-impact px-6 text-white placeholder:text-white/10 focus:border-primary transition-all text-center"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input 
                className="h-16 bg-black/40 border-white/5 rounded-none text-2xl text-impact px-6 text-white placeholder:text-white/10 focus:border-primary transition-all text-center"
                placeholder="PHONE..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
              />
              <div className="pt-8">
                <GameButton 
                  variant="secondary"
                  className="w-full h-16 text-md" 
                  onClick={handleNext} 
                  disabled={!username || !phone}
                >
                  CONTINUE
                </GameButton>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-right-12 duration-700">
            <div className="space-y-4">
              <h1 className="text-5xl text-impact text-white leading-none">SELECT STYLE</h1>
              <p className="text-[10px] font-black uppercase tracking-[0.6em] text-white/20 italic">STYLE_SYNC</p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square bento-card transition-all cursor-pointer p-1.5",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-secondary glow-secondary' 
                      : 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-2 right-2 bg-secondary text-black p-1">
                      <Check className="w-4 h-4 font-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 w-full pt-8">
              <GameButton variant="primary" className="w-full h-16 text-md" onClick={handleNext}>
                SAVE CHOICE
              </GameButton>
              <button onClick={() => setStep(1)} className="text-[10px] font-black uppercase text-white/20 hover:text-white transition-colors py-2 italic">GO BACK</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-12 animate-in zoom-in duration-700">
            <div className="relative inline-block">
              <div className="w-32 h-32 bento-card bg-secondary/10 border-secondary/40 flex items-center justify-center relative z-10 mx-auto">
                <PackageOpen className="w-16 h-16 text-secondary" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl text-impact text-white leading-none">READY TO START</h1>
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 italic">ASSETS_LOCKED</p>
              
              <div className="grid grid-cols-2 gap-4 mt-12">
                <div className="p-8 bento-card bg-black/40 border-white/5 space-y-4">
                  <Coins className="w-8 h-8 text-yellow-500 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-3xl text-impact text-white">2.5K</h4>
                    <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">CREDITS</p>
                  </div>
                </div>
                <div className="p-8 bento-card bg-black/40 border-white/5 space-y-4">
                  <Ticket className="w-8 h-8 text-primary mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-3xl text-impact text-white">05</h4>
                    <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="secondary" className="w-full h-16 mt-12 text-md" onClick={handleComplete}>
              START JOURNEY
            </GameButton>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}