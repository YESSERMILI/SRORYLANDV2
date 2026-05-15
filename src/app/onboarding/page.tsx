
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Phone, Check, PackageOpen, Sparkles, Ticket, Coins, Zap } from "lucide-react";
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
      coins: 3500,  // Economy B: Soft Currency Starter
      tickets: 10,  // Economy C: Hard Currency Starter
      xp: 0,        // Economy A: Progression Starter
      level: 1,
    });
    router.push("/home");
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-6 overflow-y-auto no-scrollbar max-w-2xl mx-auto w-full py-20">
        
        {/* Step 1: Account Setup */}
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-center gap-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="space-y-8 text-center">
               <div className="inline-flex p-8 rounded-[3rem] bg-primary/10 border border-primary/20 mb-4 relative">
                  <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full" />
                  <User className="w-16 h-16 text-primary relative z-10 drop-shadow-[0_0_20px_rgba(0,242,255,0.8)]" />
               </div>
              <h1 className="text-7xl lg:text-9xl font-black uppercase tracking-tighter leading-none italic">
                Account <span className="text-primary block">Setup</span>
              </h1>
              <p className="text-white/30 text-[10px] lg:text-xs font-black uppercase tracking-[0.5em] italic px-4">Initialize your operator profile in the grid.</p>
            </div>
            
            <div className="space-y-8 max-w-md mx-auto w-full">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.6em] text-primary ml-1 italic opacity-80">Rival Username</label>
                <div className="relative group">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/40 group-focus-within:text-primary transition-colors w-6 h-6" />
                  <Input 
                    className="pl-16 h-20 bg-white/[0.03] border-white/10 text-xl font-black rounded-[2rem] focus:border-primary/50 focus:bg-white/[0.05] transition-all italic placeholder:text-white/10"
                    placeholder="Enter Name..."
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.6em] text-primary ml-1 italic opacity-80">Mobile Link</label>
                <div className="relative group">
                  <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/40 group-focus-within:text-primary transition-colors w-6 h-6" />
                  <Input 
                    className="pl-16 h-20 bg-white/[0.03] border-white/10 text-xl font-black rounded-[2rem] focus:border-primary/50 focus:bg-white/[0.05] transition-all italic placeholder:text-white/10"
                    placeholder="+213..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                  />
                </div>
              </div>
              
              <GameButton 
                className="w-full h-24 mt-6 rounded-[2.5rem] text-xl italic" 
                onClick={handleNext} 
                disabled={!username || !phone}
                glow
              >
                Proceed to Extraction
              </GameButton>
            </div>
          </div>
        )}

        {/* Step 2: Avatar Identification */}
        {step === 2 && (
          <div className="flex-1 flex flex-col gap-12 animate-in fade-in slide-in-from-right-12 duration-1000">
            <div className="text-center space-y-4">
               <h1 className="text-7xl lg:text-9xl font-black uppercase tracking-tighter leading-none italic">Choose <span className="text-secondary block">Avatar</span></h1>
              <p className="text-white/30 text-[10px] lg:text-xs font-black uppercase tracking-[0.5em] italic">Select your visual identifier for the arena.</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-4">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-[3/4] rounded-[3rem] border-[6px] transition-all overflow-hidden relative group cursor-pointer shadow-2xl",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary shadow-[0_0_60px_rgba(0,242,255,0.4)] scale-[1.05]' 
                      : 'border-white/5 grayscale opacity-40 hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <Image src={avatar.imageUrl} alt={avatar.description} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end p-6">
                    <span className="text-[10px] font-black uppercase tracking-widest leading-none drop-shadow-2xl italic">{avatar.description}</span>
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-6 right-6 bg-primary rounded-full p-3 shadow-2xl animate-in zoom-in duration-300">
                      <Check className="w-6 h-6 text-black stroke-[4px]" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pb-10 space-y-6 max-w-md mx-auto w-full">
              <GameButton className="w-full h-24 rounded-[2.5rem] text-xl italic" variant="secondary" onClick={handleNext}>
                Confirm Identity
              </GameButton>
              <button 
                onClick={() => setStep(1)} 
                className="w-full text-[10px] font-black uppercase tracking-[0.5em] text-white/20 hover:text-white transition-colors py-2 italic"
              >
                BACK TO SETUP
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Starter Pack Economy Credits */}
        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-16 animate-in zoom-in-95 duration-1000">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-[180px] animate-pulse rounded-full" />
              <div className="relative z-10 w-80 h-80 lg:w-96 lg:h-96 flex items-center justify-center bg-black/40 backdrop-blur-3xl rounded-[6rem] border-4 border-white/5 shadow-[0_0_120px_rgba(0,0,0,0.9)]">
                <PackageOpen className="w-48 h-48 lg:w-64 lg:h-64 text-yellow-400 drop-shadow-[0_0_40px_rgba(250,204,21,0.8)] animate-bounce" />
                <Sparkles className="absolute -top-12 -right-12 w-28 h-28 text-secondary animate-pulse" />
              </div>
            </div>

            <div className="text-center space-y-8">
              <h1 className="text-7xl lg:text-9xl font-black uppercase tracking-tighter italic leading-none drop-shadow-2xl">
                Starter <span className="text-yellow-400 block">Pack</span>
              </h1>
              <p className="text-white/30 text-xs font-black uppercase tracking-[0.5em] italic max-w-[450px] mx-auto leading-relaxed">System initialization secured. Welcome rewards credited to your vault.</p>
              
              <div className="grid grid-cols-3 gap-8 mt-12">
                <div className="flex flex-col items-center gap-5">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 glass-panel rounded-[2.5rem] flex items-center justify-center border-yellow-400/30 shadow-[0_0_30px_rgba(250,204,21,0.1)]">
                    <Coins className="w-12 h-12 text-yellow-400" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl lg:text-4xl font-black text-white italic leading-none">3,500</span>
                    <span className="text-[10px] uppercase font-black text-white/30 tracking-[0.2em] mt-2">Credits</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-5">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 glass-panel rounded-[2.5rem] flex items-center justify-center border-primary/30 shadow-[0_0_30px_rgba(0,242,255,0.1)]">
                    <Ticket className="w-12 h-12 text-primary" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl lg:text-4xl font-black text-white italic leading-none">10</span>
                    <span className="text-[10px] uppercase font-black text-white/30 tracking-[0.2em] mt-2">Tickets</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-5">
                  <div className="w-24 h-24 lg:w-32 lg:h-32 glass-panel rounded-[2.5rem] flex items-center justify-center border-secondary/30 shadow-[0_0_30px_rgba(139,92,246,0.1)]">
                    <Zap className="w-12 h-12 text-secondary" />
                  </div>
                   <div className="flex flex-col items-center">
                    <span className="text-2xl lg:text-4xl font-black text-white italic leading-none">MAX</span>
                    <span className="text-[10px] uppercase font-black text-white/30 tracking-[0.2em] mt-2">Energy</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full mt-12 max-w-md mx-auto">
              <GameButton className="w-full h-28 text-3xl italic rounded-[3rem]" variant="gold" onClick={handleComplete}>
                ENTER THE GRID
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}
