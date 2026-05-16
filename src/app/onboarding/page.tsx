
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
      <div className="flex-1 flex flex-col p-6 overflow-y-auto no-scrollbar max-w-lg mx-auto w-full py-12 lg:py-20 items-center justify-center">
        
        {step === 1 && (
          <div className="w-full flex flex-col items-center justify-center gap-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="space-y-4 text-center">
              <div className="inline-flex p-4 modular-border bg-secondary/5 border-secondary/20 mb-2">
                <Terminal className="w-8 h-8 text-secondary" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-black italic uppercase tracking-tighter text-white leading-none">
                WELCOME TO <span className="text-secondary">QUIZ MIND</span>
              </h1>
              <p className="text-white/20 text-[7px] font-black uppercase tracking-[0.6em] italic">PLEASE ENTER YOUR DETAILS</p>
            </div>
            
            <div className="space-y-6 max-w-sm mx-auto w-full">
              <div className="space-y-2">
                <label className="text-[7px] font-black uppercase tracking-[0.3em] text-secondary/60 ml-1 italic">NICKNAME</label>
                <Input 
                  className="h-14 bg-slate-950 modular-border border-white/5 text-sm font-black italic rounded-none focus:border-secondary text-white uppercase placeholder:text-white/10"
                  placeholder="ENTER NICKNAME..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[7px] font-black uppercase tracking-[0.3em] text-secondary/60 ml-1 italic">PHONE NUMBER</label>
                <Input 
                  className="h-14 bg-slate-950 modular-border border-white/5 text-sm font-black italic rounded-none focus:border-secondary text-white uppercase placeholder:text-white/10"
                  placeholder="+213..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                />
              </div>
              
              <GameButton 
                className="w-full h-16 mt-4" 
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
          <div className="w-full flex flex-col items-center gap-10 animate-in fade-in slide-in-from-right-6 duration-700">
            <div className="text-center space-y-4">
               <h1 className="text-3xl lg:text-4xl font-black italic uppercase tracking-tighter text-white leading-none">CHOOSE <span className="text-secondary">AVATAR</span></h1>
              <p className="text-white/20 text-[7px] font-black uppercase tracking-[0.6em] italic">PICK YOUR VISUAL STYLE</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto w-full">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square modular-border transition-all overflow-hidden relative cursor-pointer p-0.5",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-secondary bg-secondary/10' 
                      : 'border-white/5 opacity-40 grayscale hover:opacity-100'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-1 right-1 bg-secondary p-1 shadow-lg">
                      <ShieldCheck className="w-3 h-3 text-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 max-w-sm mx-auto w-full">
              <GameButton className="w-full h-16" onClick={handleNext} glow>
                SAVE AVATAR
              </GameButton>
              <button 
                onClick={() => setStep(1)} 
                className="text-[8px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors py-2 italic"
              >
                BACK TO DETAILS
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full flex flex-col items-center justify-center gap-10 animate-in zoom-in-95 duration-700">
            <div className="relative">
              <div className="absolute -inset-16 bg-secondary/10 blur-[80px] rounded-full" />
              <div className="relative z-10 w-40 h-40 flex items-center justify-center bg-slate-950 modular-border border-secondary/30">
                <PackageOpen className="w-16 h-16 text-secondary drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <h1 className="text-3xl lg:text-4xl font-black italic uppercase tracking-tighter text-white leading-none">
                YOU GOT <span className="text-secondary">REWARDS!</span>
              </h1>
              <p className="text-white/20 text-[7px] font-black uppercase tracking-[0.4em] italic">STARTING GIFT UNLOCKED</p>
              
              <div className="grid grid-cols-2 gap-3 mt-8">
                <div className="flex flex-col items-center gap-3 p-6 bg-slate-950 modular-border border-white/5">
                  <Coins className="w-6 h-6 text-yellow-500" />
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-xl font-black italic uppercase text-white">2,000</span>
                    <span className="text-[6px] uppercase font-bold text-white/20 tracking-widest mt-1">Credits</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-3 p-6 bg-slate-950 modular-border border-white/5">
                  <Ticket className="w-6 h-6 text-secondary" />
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-xl font-black italic uppercase text-white">05</span>
                    <span className="text-[6px] uppercase font-bold text-white/20 tracking-widest mt-1">Passes</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full mt-8 max-w-xs mx-auto">
              <GameButton className="w-full h-16" onClick={handleComplete} glow>
                START GAME
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
