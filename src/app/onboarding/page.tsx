"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { Terminal, PackageOpen, Ticket, Coins, Check, User } from "lucide-react";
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
              <div className="inline-flex p-8 rounded-[3rem] bg-secondary text-black mb-4 shadow-[0_0_40px_rgba(163,255,0,0.3)]">
                <User className="w-12 h-12" />
              </div>
              <h1 className="text-6xl text-impact text-white">
                WELCOME PLAYER
              </h1>
              <p className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">TELL US WHO YOU ARE</p>
            </div>
            
            <div className="space-y-4 w-full">
              <Input 
                className="h-20 bg-zinc-900 border-white/5 rounded-[2.5rem] text-2xl text-impact px-10 text-white placeholder:text-white/10 focus:border-secondary transition-all"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input 
                className="h-20 bg-zinc-900 border-white/5 rounded-[2.5rem] text-2xl text-impact px-10 text-white placeholder:text-white/10 focus:border-secondary transition-all"
                placeholder="PHONE NUMBER..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
              />
              <GameButton 
                variant="secondary"
                className="w-full h-24 mt-8" 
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
              <p className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">SELECT YOUR STYLE</p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square rounded-[3rem] transition-all overflow-hidden relative cursor-pointer border-4 p-2",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-secondary scale-105 shadow-[0_0_40px_rgba(163,255,0,0.4)]' 
                      : 'border-transparent opacity-40 hover:opacity-100 grayscale hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative rounded-[2.2rem] overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-6 right-6 bg-secondary text-black p-2 rounded-full shadow-xl">
                      <Check className="w-5 h-5 font-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 w-full mt-6">
              <GameButton variant="primary" className="w-full h-24" onClick={handleNext}>
                SAVE CHOICE
              </GameButton>
              <button onClick={() => setStep(1)} className="text-[11px] font-black uppercase text-white/20 hover:text-white transition-colors py-4 italic tracking-widest">GO BACK</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-12 animate-in zoom-in-95 duration-700">
            <div className="relative inline-block">
              <div className="absolute -inset-24 bg-secondary/20 blur-[100px] rounded-full animate-pulse" />
              <div className="w-64 h-64 rounded-[4rem] bg-secondary flex items-center justify-center relative z-10 shadow-2xl">
                <PackageOpen className="w-28 h-28 text-black" />
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white leading-none">
                ALL SET!<br /><span className="text-secondary">WELCOME</span>
              </h1>
              <p className="text-[11px] font-black uppercase tracking-[0.4em] text-white/30">WE HAVE SOME GIFTS FOR YOU</p>
              
              <div className="grid grid-cols-2 gap-6 mt-12">
                <div className="p-10 rounded-[3rem] bg-zinc-900 border border-white/5 space-y-4 shadow-xl">
                  <Coins className="w-12 h-12 text-yellow-400 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-4xl text-impact text-white">2.5K</h4>
                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">CREDITS</p>
                  </div>
                </div>
                <div className="p-10 rounded-[3rem] bg-zinc-900 border border-white/5 space-y-4 shadow-xl">
                  <Ticket className="w-12 h-12 text-secondary mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-4xl text-impact text-white">05</h4>
                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="secondary" className="w-full h-24 mt-12" onClick={handleComplete} glow>
              START JOURNEY
            </GameButton>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
