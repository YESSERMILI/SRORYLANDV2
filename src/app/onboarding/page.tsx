"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Check, ArrowRight, Sparkles } from "lucide-react";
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
  const handleBack = () => setStep(step - 1);

  const handleComplete = () => {
    updateData({
      username,
      avatar: selectedAvatar,
      isNewUser: false,
      coins: 1000,
      tickets: 5,
      xp: 0,
      level: 1,
    });
    router.push("/home");
  };

  return (
    <SceneContainer className="flex items-center justify-center p-6">
      <div className="w-full max-w-md flex flex-col items-center justify-center">
        
        {step === 1 && (
          <div className="w-full space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700 text-center">
            <div className="space-y-6">
              <div className="w-20 h-20 rounded-3xl bg-primary/5 border border-primary/20 flex items-center justify-center mx-auto shadow-2xl">
                <User className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-1">
                <h1 className="text-5xl md:text-6xl text-impact text-white">IDENTITY</h1>
                <p className="text-technical">CREATE_YOUR_OPERATOR</p>
              </div>
            </div>
            
            <div className="space-y-6 w-full">
              <Input 
                className="h-16 bg-white/[0.03] border-white/5 rounded-2xl text-2xl text-impact px-8 text-white focus:border-primary transition-all text-center placeholder:opacity-20 uppercase"
                placeholder="ENTER_HANDLE..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
              />
              <button 
                className="w-full h-16 bg-primary text-black rounded-2xl font-black uppercase italic text-lg tracking-widest flex items-center justify-between px-8 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-20 shadow-[0_0_40px_rgba(6,182,212,0.3)]"
                onClick={handleNext} 
                disabled={!username.trim()}
              >
                <span>CONTINUE</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-10 animate-in fade-in slide-in-from-right-8 duration-700 text-center">
             <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl text-impact text-white">AVATAR</h1>
              <p className="text-technical">SELECT_VISUAL_PROXY</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-[280px] mx-auto">
              {AVATARS.slice(0, 4).map((avatar) => (
                <button 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square rounded-[2rem] p-1 transition-all duration-300 relative border-2",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(6,182,212,0.2)]' 
                      : 'border-white/5 opacity-40 hover:opacity-100 hover:border-white/20'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden rounded-[1.7rem]">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-black z-20">
                      <Check className="w-3.5 h-3.5 font-bold" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-4 w-full">
              <button 
                className="w-full h-16 bg-primary text-black rounded-2xl font-black uppercase italic text-lg tracking-widest hover:scale-[1.02] transition-all shadow-[0_0_40px_rgba(6,182,212,0.3)]"
                onClick={handleNext}
              >
                CONFIRM_AVATAR
              </button>
              <button 
                onClick={handleBack} 
                className="text-technical text-white/20 hover:text-white transition-colors"
              >
                GO_BACK
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-10 animate-in fade-in zoom-in-95 duration-1000 text-center">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mx-auto shadow-[0_0_60px_rgba(6,182,212,0.5)]">
              <Sparkles className="w-10 h-10 text-black" />
            </div>

            <div className="space-y-2">
              <h1 className="text-6xl text-impact text-white leading-none tracking-tighter">BATTLE<br/><span className="text-primary">READY</span></h1>
              <p className="text-technical">PROVISIONING_COMPLETE</p>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
               <div className="hud-glass p-6 rounded-3xl flex flex-col items-center gap-1">
                  <span className="text-technical opacity-40">Credits</span>
                  <span className="text-2xl font-black italic text-white">1,000</span>
               </div>
               <div className="hud-glass p-6 rounded-3xl flex flex-col items-center gap-1">
                  <span className="text-technical opacity-40">Passes</span>
                  <span className="text-2xl font-black italic text-white">5</span>
               </div>
            </div>

            <button 
              className="w-full h-20 bg-primary text-black rounded-[2rem] font-black uppercase italic text-2xl tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_50px_rgba(6,182,212,0.4)]"
              onClick={handleComplete}
            >
              ENTER_ARENA
            </button>
          </div>
        )}
      </div>
    </SceneContainer>
  );
}
