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
    <SceneContainer className="bg-black flex items-center justify-center">
      <div className="w-full max-w-xl p-8 flex flex-col items-center text-center animate-in fade-in duration-1000">
        
        {step === 1 && (
          <div className="w-full space-y-12 animate-in slide-in-from-bottom-12 duration-700">
            <div className="space-y-6">
              <div className="inline-flex p-10 rounded-[3rem] bg-secondary text-black mb-4 shadow-[0_0_60px_rgba(163,255,0,0.4)]">
                <User className="w-16 h-16" />
              </div>
              <h1 className="text-6xl text-impact text-white">
                WELCOME<br />PLAYER
              </h1>
              <p className="text-[12px] font-black uppercase tracking-[0.6em] text-white/30 italic">USER IDENTIFICATION</p>
            </div>
            
            <div className="space-y-6 w-full">
              <Input 
                className="h-24 bg-zinc-900 border-white/5 rounded-[2.5rem] text-3xl text-impact px-12 text-white placeholder:text-white/10 focus:border-secondary transition-all text-center shadow-xl"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input 
                className="h-24 bg-zinc-900 border-white/5 rounded-[2.5rem] text-3xl text-impact px-12 text-white placeholder:text-white/10 focus:border-secondary transition-all text-center shadow-xl"
                placeholder="PHONE..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
              />
              <GameButton 
                variant="secondary"
                className="w-full h-24 mt-12 text-xl" 
                onClick={handleNext} 
                disabled={!username || !phone}
                glow
              >
                CONTINUE
              </GameButton>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-12 animate-in slide-in-from-right-12 duration-700">
            <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white">SELECT<br /><span className="text-secondary">STYLE</span></h1>
              <p className="text-[12px] font-black uppercase tracking-[0.6em] text-white/30 italic">AVATAR PROTOCOL</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 w-full px-4">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square rounded-[3.5rem] transition-all overflow-hidden relative cursor-pointer border-4 p-2 shadow-2xl",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-secondary scale-110 glow-secondary' 
                      : 'border-transparent opacity-30 hover:opacity-100 grayscale hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative rounded-[3rem] overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-8 right-8 bg-secondary text-black p-3 rounded-full shadow-2xl border-4 border-black">
                      <Check className="w-6 h-6 font-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-6 w-full mt-12">
              <GameButton variant="primary" className="w-full h-24 text-xl" onClick={handleNext} glow>
                SAVE CHOICE
              </GameButton>
              <button onClick={() => setStep(1)} className="text-[12px] font-black uppercase text-white/20 hover:text-white transition-colors py-4 italic tracking-[0.4em]">GO BACK</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-12 animate-in zoom-in-95 duration-700">
            <div className="relative inline-block">
              <div className="absolute -inset-32 bg-secondary/20 blur-[120px] rounded-full animate-pulse" />
              <div className="w-64 h-64 rounded-[4.5rem] bg-secondary flex items-center justify-center relative z-10 shadow-[0_0_100px_rgba(163,255,0,0.5)]">
                <PackageOpen className="w-32 h-32 text-black" />
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white leading-none">
                ALL SET!<br /><span className="text-secondary">WELCOME</span>
              </h1>
              <p className="text-[12px] font-black uppercase tracking-[0.5em] text-white/30 italic">BONUS ASSETS SECURED</p>
              
              <div className="grid grid-cols-2 gap-8 mt-16">
                <div className="p-12 rounded-[3.5rem] bg-zinc-900 border border-white/5 space-y-4 shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Coins className="w-14 h-14 text-yellow-400 mx-auto relative z-10" />
                  <div className="space-y-1 relative z-10">
                    <h4 className="text-5xl text-impact text-white">2.5K</h4>
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">CREDITS</p>
                  </div>
                </div>
                <div className="p-12 rounded-[3.5rem] bg-zinc-900 border border-white/5 space-y-4 shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Ticket className="w-14 h-14 text-secondary mx-auto relative z-10" />
                  <div className="space-y-1 relative z-10">
                    <h4 className="text-5xl text-impact text-white">05</h4>
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">PASSES</p>
                  </div>
                </div>
              </div>
            </div>

            <GameButton variant="secondary" className="w-full h-24 mt-16 text-xl" onClick={handleComplete} glow>
              START JOURNEY
            </GameButton>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}