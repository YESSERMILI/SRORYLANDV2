"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Shield, Check, ArrowRight, Sparkles } from "lucide-react";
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
    <SceneContainer className="flex items-center justify-center p-6 min-h-screen">
      <div className="w-full max-w-2xl flex flex-col items-center gap-12 text-center">
        
        {step === 1 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-6">
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto">
                <User className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-6xl text-impact text-white">IDENTITY</h1>
              <p className="text-technical text-primary/60 tracking-[0.4em]">Register_Neural_Node</p>
            </div>
            
            <div className="space-y-6 w-full max-w-md mx-auto">
              <Input 
                className="h-20 bg-black/40 border-2 border-white/10 rounded-2xl text-3xl text-impact px-8 text-white focus:border-primary transition-all text-center"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
              />
              <button 
                className="w-full h-20 bg-primary text-black rounded-2xl font-black uppercase italic text-xl tracking-widest flex items-center justify-between px-10 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-20"
                onClick={handleNext} 
                disabled={!username}
              >
                <span>CONFIRM_LINK</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
             <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white">AVATAR</h1>
              <p className="text-technical text-primary/60 tracking-[0.4em]">Select_User_Proxy</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-lg mx-auto">
              {AVATARS.map((avatar) => (
                <button 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square rounded-[2rem] p-1.5 transition-all duration-500 relative border-2",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary bg-primary/10 scale-105 shadow-[0_0_30px_rgba(230,255,0,0.2)]' 
                      : 'border-white/5 grayscale opacity-40 hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden rounded-[1.7rem]">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-black shadow-xl z-20">
                      <Check className="w-4 h-4 font-black" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-4 w-full max-w-md mx-auto">
              <button 
                className="w-full h-20 bg-primary text-black rounded-2xl font-black uppercase italic text-xl tracking-widest hover:scale-[1.02] transition-all"
                onClick={handleNext}
              >
                INITIALIZE_CORE
              </button>
              <button onClick={() => setStep(1)} className="text-technical hover:text-white transition-colors">Go_Back</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-12 animate-in fade-in zoom-in-95 duration-1000">
            <div className="w-24 h-24 rounded-3xl bg-secondary flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(0,240,255,0.3)] animate-float">
              <Sparkles className="w-12 h-12 text-black" />
            </div>

            <div className="space-y-4">
              <h1 className="text-7xl text-impact text-white">SYNCED</h1>
              <p className="text-technical text-primary/60 tracking-[0.4em]">Provisioning_Resources</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md mx-auto">
               <div className="hud-glass p-8 rounded-3xl border border-white/10 flex flex-col items-center gap-4">
                  <span className="text-technical">Initial_Credits</span>
                  <span className="text-3xl font-black italic text-white tracking-tighter">999,999,999</span>
               </div>
               <div className="hud-glass p-8 rounded-3xl border border-white/10 flex flex-col items-center gap-4">
                  <span className="text-technical">Neural_Passes</span>
                  <span className="text-3xl font-black italic text-white">99</span>
               </div>
            </div>

            <button 
              className="w-full max-w-md h-20 bg-primary text-black rounded-2xl font-black uppercase italic text-2xl tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(230,255,0,0.3)]"
              onClick={handleComplete}
            >
              ENTER_COMMAND
            </button>
          </div>
        )}
      </div>
    </SceneContainer>
  );
}