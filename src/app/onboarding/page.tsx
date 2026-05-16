"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { Terminal, PackageOpen, Ticket, Coins, Check } from "lucide-react";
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
    <SceneContainer className="bg-black flex items-center justify-center">
      <div className="w-full max-w-xl p-8 flex flex-col items-center text-center animate-in fade-in duration-1000">
        
        {step === 1 && (
          <div className="w-full space-y-12 animate-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-6">
              <div className="inline-flex p-6 rounded-[2rem] bg-secondary text-black mb-4">
                <Terminal className="w-10 h-10" />
              </div>
              <h1 className="text-6xl text-impact text-white">
                HI THERE!<br />WELCOME
              </h1>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">SETUP YOUR IDENTITY</p>
            </div>
            
            <div className="space-y-4 w-full">
              <Input 
                className="h-20 bg-zinc-900 border-none rounded-[2.5rem] text-xl text-impact px-10 text-white placeholder:text-white/10"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input 
                className="h-20 bg-zinc-900 border-none rounded-[2.5rem] text-xl text-impact px-10 text-white placeholder:text-white/10"
                placeholder="PHONE NUMBER..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
              />
              <GameButton 
                variant="secondary"
                className="w-full h-20 mt-6" 
                onClick={handleNext} 
                disabled={!username || !phone}
              >
                CONTINUE
              </GameButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-12 animate-in slide-in-from-right-8 duration-700">
            <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white">CHOOSE<br /><span className="text-primary">AVATAR</span></h1>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">SELECT YOUR STYLE</p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square rounded-[2.5rem] transition-all overflow-hidden relative cursor-pointer border-4 p-1.5",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-secondary scale-105' 
                      : 'border-transparent opacity-40 hover:opacity-100 grayscale hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative rounded-[2rem] overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-4 right-4 bg-secondary text-black p-2 rounded-full">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 w-full">
              <GameButton variant="primary" className="w-full h-20" onClick={handleNext}>
                SAVE IDENTITY
              </GameButton>
              <button onClick={() => setStep(1)} className="text-[10px] font-black uppercase text-white/20 hover:text-white transition-colors py-2 italic tracking-widest">GO BACK</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-12 animate-in zoom-in-95 duration-700">
            <div className="relative inline-block">
              <div className="absolute -inset-20 bg-secondary/20 blur-[100px] rounded-full animate-pulse" />
              <div className="w-56 h-56 rounded-[3rem] bg-secondary flex items-center justify-center relative z-10">
                <PackageOpen className="w-24 h-24 text-black" />
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white">
                LOCKED<br />& <span className="text-secondary">LOADED!</span>
              </h1>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">YOUR REWARDS ARE READY</p>
              
              <div className="grid grid-cols-2 gap-6 mt-12">
                <div className="p-8 rounded-[2.5rem] bg-zinc-900 border border-white/5 space-y-4">
                  <Coins className="w-10 h-10 text-yellow-400 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-3xl text-impact text-white">2.5K</h4>
                    <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest">CREDITS</p>
                  </div>
                </div>
                <div className="p-8 rounded-[2.5rem] bg-zinc-900 border border-white/5 space-y-4">
                  <Ticket className="w-10 h-10 text-secondary mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-3xl text-impact text-white">05</h4>
                    <p className="text-[8px] font-bold text-white/20 uppercase tracking-widest">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="secondary" className="w-full h-20 mt-12" onClick={handleComplete}>
              START JOURNEY
            </GameButton>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}