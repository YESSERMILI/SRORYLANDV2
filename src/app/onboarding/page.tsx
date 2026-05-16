"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { ShieldCheck, Terminal, PackageOpen, Ticket, Coins } from "lucide-react";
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
      coins: 999999999, // Testing Mode
      tickets: 99,
      xp: 0,
      level: 1,
    });
    router.push("/home");
  };

  return (
    <SceneContainer className="bg-black flex items-center justify-center">
      <div className="flex-1 flex flex-col p-8 overflow-y-auto no-scrollbar max-w-lg mx-auto w-full py-12 lg:py-24 items-center justify-center animate-in fade-in duration-1000">
        
        {step === 1 && (
          <div className="w-full flex flex-col items-center justify-center gap-12 animate-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-6 text-center">
              <div className="inline-flex p-5 modular-border bg-secondary/10 border-secondary/30 mb-2">
                <Terminal className="w-10 h-10 text-secondary" />
              </div>
              <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter text-white leading-none">
                WELCOME TO <span className="text-secondary">QUIZ MIND</span>
              </h1>
              <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.5em] italic">ENTER YOUR PROFILE DETAILS</p>
            </div>
            
            <div className="space-y-8 max-w-sm mx-auto w-full">
              <div className="space-y-3">
                <label className="text-[9px] font-black uppercase tracking-[0.4em] text-secondary/60 ml-1 italic">NICKNAME</label>
                <Input 
                  className="h-16 bg-slate-950 modular-border border-white/10 text-base font-black italic rounded-none focus:border-secondary text-white uppercase placeholder:text-white/10 px-6"
                  placeholder="USERNAME..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <label className="text-[9px] font-black uppercase tracking-[0.4em] text-secondary/60 ml-1 italic">PHONE NUMBER</label>
                <Input 
                  className="h-16 bg-slate-950 modular-border border-white/10 text-base font-black italic rounded-none focus:border-secondary text-white uppercase placeholder:text-white/10 px-6"
                  placeholder="+213..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                />
              </div>
              
              <GameButton 
                className="w-full h-18 mt-6" 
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
          <div className="w-full flex flex-col items-center gap-12 animate-in slide-in-from-right-8 duration-700">
            <div className="text-center space-y-6">
               <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter text-white leading-none">CHOOSE <span className="text-secondary">AVATAR</span></h1>
              <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.5em] italic">PICK YOUR STYLE</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square modular-border transition-all overflow-hidden relative cursor-pointer p-1",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-secondary bg-secondary/20 scale-[1.02]' 
                      : 'border-white/10 opacity-30 grayscale hover:opacity-100 hover:scale-[1.02]'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-2 right-2 bg-secondary p-1.5 shadow-2xl">
                      <ShieldCheck className="w-4 h-4 text-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 max-w-sm mx-auto w-full">
              <GameButton className="w-full h-18" onClick={handleNext} glow>
                SAVE AVATAR
              </GameButton>
              <button 
                onClick={() => setStep(1)} 
                className="text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors py-3 italic"
              >
                GO BACK
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full flex flex-col items-center justify-center gap-12 animate-in zoom-in-95 duration-700">
            <div className="relative">
              <div className="absolute -inset-20 bg-secondary/10 blur-[100px] rounded-full animate-pulse" />
              <div className="relative z-10 w-48 h-48 flex items-center justify-center bg-slate-950 modular-border border-secondary/30">
                <PackageOpen className="w-20 h-20 text-secondary drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]" />
              </div>
            </div>

            <div className="text-center space-y-6">
              <h1 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter text-white leading-none">
                YOU GOT <span className="text-secondary">GIFTS!</span>
              </h1>
              <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.5em] italic">FREE REWARDS UNLOCKED</p>
              
              <div className="grid grid-cols-2 gap-4 mt-10">
                <div className="flex flex-col items-center gap-4 p-8 bg-slate-950 modular-border border-white/10">
                  <Coins className="w-8 h-8 text-yellow-500" />
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-2xl font-black italic uppercase text-white">2,000</span>
                    <span className="text-[8px] uppercase font-bold text-white/30 tracking-[0.3em] mt-2">Credits</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-4 p-8 bg-slate-950 modular-border border-white/10">
                  <Ticket className="w-8 h-8 text-secondary" />
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-2xl font-black italic uppercase text-white">05</span>
                    <span className="text-[8px] uppercase font-bold text-white/30 tracking-[0.3em] mt-2">Passes</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full mt-10 max-w-xs mx-auto">
              <GameButton className="w-full h-18" onClick={handleComplete} glow>
                START GAME
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
