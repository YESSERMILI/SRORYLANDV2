
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, ShieldCheck, Terminal, PackageOpen, Ticket, Coins, Cpu } from "lucide-react";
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

  useEffect(() => {
    if (!selectedAvatar && AVATARS.length > 0) {
      setSelectedAvatar(AVATARS[0].imageUrl);
    }
  }, [selectedAvatar]);

  const handleNext = () => setStep(step + 1);

  const handleComplete = () => {
    updateData({
      username,
      avatar: selectedAvatar,
      isNewUser: false,
      coins: 2000,
      tickets: 5,
      xp: 0,
      level: 1,
    });
    router.push("/home");
  };

  return (
    <SceneContainer className="bg-black">
      <div className="flex-1 flex flex-col p-6 overflow-y-auto no-scrollbar max-w-xl mx-auto w-full py-12 lg:py-24">
        
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-center gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-4 text-center">
              <div className="inline-flex p-5 modular-border bg-primary/5 border-primary/20 mb-4">
                <Terminal className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
                ACCESS <span className="text-primary">TERMINAL</span>
              </h1>
              <p className="text-white/20 text-[8px] font-black uppercase tracking-[0.5em] italic">Establish_Secure_Session</p>
            </div>
            
            <div className="space-y-6 max-w-sm mx-auto w-full">
              <div className="space-y-2">
                <label className="text-[8px] font-black uppercase tracking-[0.3em] text-primary/60 ml-1">Identity::Username</label>
                <Input 
                  className="h-14 bg-slate-950 modular-border border-white/5 text-base font-black italic rounded-none focus:border-primary glow-text-primary uppercase"
                  placeholder="INPUT_ID..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[8px] font-black uppercase tracking-[0.3em] text-primary/60 ml-1">Network::Mobile_Node</label>
                <Input 
                  className="h-14 bg-slate-950 modular-border border-white/5 text-base font-black italic rounded-none focus:border-primary glow-text-primary uppercase"
                  placeholder="+213_XXX_..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                />
              </div>
              
              <GameButton 
                className="w-full h-16 mt-6 text-[10px]" 
                onClick={handleNext} 
                disabled={!username || !phone}
                glow
              >
                AUTHORIZE_SESSION
              </GameButton>
            </div>
          </div>
        )}

        {step === 2 && ( step === 2 && (
          <div className="flex-1 flex flex-col gap-10 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="text-center space-y-4">
               <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">VISUAL <span className="text-primary">DATA</span></h1>
              <p className="text-white/20 text-[8px] font-black uppercase tracking-[0.5em] italic">Select_Node_Proxy</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-square modular-border transition-all overflow-hidden relative cursor-pointer p-1",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary' 
                      : 'border-white/5 opacity-40 grayscale hover:opacity-100'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden">
                    <Image src={avatar.imageUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-2 right-2 bg-primary p-1 shadow-lg modular-border">
                      <ShieldCheck className="w-3 h-3 text-black" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pb-6 flex flex-col gap-4 max-w-sm mx-auto w-full">
              <GameButton className="w-full h-16 text-[10px]" onClick={handleNext} glow>
                LOCK_PARAMETERS
              </GameButton>
              <button 
                onClick={() => setStep(1)} 
                className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors py-2 italic"
              >
                ABORT_SEQUENCE
              </button>
            </div>
          </div>
        ))}

        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-12 animate-in zoom-in-95 duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
              <div className="relative z-10 w-48 h-48 flex items-center justify-center bg-slate-950 modular-border border-primary/40">
                <PackageOpen className="w-20 h-20 text-primary drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <h1 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">
                ENCRYPTED <span className="text-primary">GIFT</span>
              </h1>
              <p className="text-white/20 text-[8px] font-black uppercase tracking-[0.3em] leading-relaxed max-w-xs mx-auto italic">Decryption_Complete :: Transferring_Assets</p>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex flex-col items-center gap-3 p-6 bg-slate-950 modular-border border-white/5 group hover:border-primary transition-all">
                  <Coins className="w-8 h-8 text-yellow-500" />
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-2xl font-black italic uppercase text-white">2,000</span>
                    <span className="text-[7px] uppercase font-bold text-white/20 tracking-[0.2em] mt-1">Credits</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-3 p-6 bg-slate-950 modular-border border-white/5 group hover:border-primary transition-all">
                  <Ticket className="w-8 h-8 text-primary" />
                  <div className="flex flex-col items-center leading-none">
                    <span className="text-2xl font-black italic uppercase text-white">05</span>
                    <span className="text-[7px] uppercase font-bold text-white/20 tracking-[0.2em] mt-1">Passes</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full mt-8 max-w-xs mx-auto">
              <GameButton className="w-full h-16 text-[11px]" onClick={handleComplete} glow>
                INITIALIZE_SESSION
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
