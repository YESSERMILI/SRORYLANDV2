"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Check, ArrowRight, Sparkles, ChevronLeft } from "lucide-react";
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
    <SceneContainer className="flex items-center justify-center">
      <div className="w-full max-w-md px-6 flex flex-col items-center justify-center min-h-[100dvh]">
        
        {step === 1 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 text-center">
            <div className="space-y-6">
              <div className="w-20 h-20 rounded-3xl bg-black/40 border border-white/10 flex items-center justify-center mx-auto shadow-2xl">
                <User className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-2">
                <h1 className="text-6xl text-impact text-white italic tracking-tighter">IDENTITY</h1>
                <p className="text-technical text-primary/40 tracking-[0.4em] uppercase">Register_Neural_Node</p>
              </div>
            </div>
            
            <div className="space-y-6 w-full">
              <Input 
                className="h-20 bg-black/60 border-2 border-white/10 rounded-2xl text-2xl text-impact px-8 text-white focus:border-primary transition-all text-center placeholder:opacity-20"
                placeholder="USERNAME..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
              />
              <button 
                className="w-full h-20 bg-primary text-black rounded-2xl font-black uppercase italic text-xl tracking-widest flex items-center justify-between px-10 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 shadow-[0_0_40px_rgba(230,255,0,0.2)]"
                onClick={handleNext} 
                disabled={!username.trim()}
              >
                <span>CONFIRM_LINK</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full space-y-12 animate-in fade-in slide-in-from-right-8 duration-700 text-center">
             <div className="space-y-6">
              <h1 className="text-6xl text-impact text-white italic">AVATAR</h1>
              <p className="text-technical text-primary/40 tracking-[0.4em] uppercase">Select_User_Proxy</p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 w-full max-w-xs mx-auto">
              {AVATARS.slice(0, 4).map((avatar) => (
                <button 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square rounded-[2rem] p-1.5 transition-all duration-500 relative border-2",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary bg-primary/10 scale-105 shadow-[0_0_30px_rgba(230,255,0,0.2)]' 
                      : 'border-white/5 opacity-40 hover:opacity-100 hover:border-white/20'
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

            <div className="flex flex-col gap-4 w-full">
              <button 
                className="w-full h-20 bg-primary text-black rounded-2xl font-black uppercase italic text-xl tracking-widest hover:scale-[1.02] transition-all shadow-[0_0_40px_rgba(230,255,0,0.2)]"
                onClick={handleNext}
              >
                INITIALIZE_CORE
              </button>
              <button 
                onClick={handleBack} 
                className="flex items-center justify-center gap-2 text-technical text-white/40 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Go_Back
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="w-full space-y-12 animate-in fade-in zoom-in-95 duration-1000 text-center">
            <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center mx-auto shadow-[0_0_60px_rgba(230,255,0,0.4)] animate-float">
              <Sparkles className="w-12 h-12 text-black" />
            </div>

            <div className="space-y-4">
              <h1 className="text-7xl text-impact text-white italic">SYNCED</h1>
              <p className="text-technical text-primary/40 tracking-[0.4em] uppercase">Provisioning_Supplies</p>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
               <div className="bg-black/40 p-8 rounded-3xl border border-white/5 flex flex-col items-center gap-2">
                  <span className="text-[10px] font-mono text-primary/60 uppercase">Credits</span>
                  <span className="text-3xl font-black italic text-white tracking-tighter">1,000</span>
               </div>
               <div className="bg-black/40 p-8 rounded-3xl border border-white/5 flex flex-col items-center gap-2">
                  <span className="text-[10px] font-mono text-primary/60 uppercase">Passes</span>
                  <span className="text-3xl font-black italic text-white tracking-tighter">5</span>
               </div>
            </div>

            <button 
              className="w-full h-20 bg-primary text-black rounded-2xl font-black uppercase italic text-2xl tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_50px_rgba(230,255,0,0.4)]"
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
