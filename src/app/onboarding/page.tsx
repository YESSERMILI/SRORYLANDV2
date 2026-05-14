"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { GameButton } from "@/components/game/GameButton";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { User, Phone, Check, PackageOpen, Sparkles, ShieldCheck, Ticket, Coins, Zap } from "lucide-react";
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
      coins: 2500,  // Starter pack
      tickets: 5,   // Starter pack
      xp: 0,
      level: 1,
    });
    router.push("/home");
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-6 overflow-y-auto no-scrollbar max-w-2xl mx-auto w-full py-20">
        
        {/* Step 1: Basic Identity */}
        {step === 1 && (
          <div className="flex-1 flex flex-col justify-center gap-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="space-y-8 text-center">
               <div className="inline-flex p-6 rounded-[2.5rem] bg-primary/10 border border-primary/30 mb-2 relative">
                  <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full" />
                  <User className="w-14 h-14 text-primary relative z-10 drop-shadow-[0_0_15px_rgba(167,139,250,1)]" />
               </div>
              <h1 className="text-6xl lg:text-8xl font-black font-headline uppercase tracking-tighter leading-none italic">
                Initialize <span className="text-primary block">Dossier</span>
              </h1>
              <p className="text-white/40 text-sm lg:text-lg font-bold uppercase tracking-[0.4em] italic px-4">Create your identity in the IQ Combat grid.</p>
            </div>
            
            <div className="space-y-8 max-w-md mx-auto w-full">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] text-primary ml-1 italic opacity-80">Rival Callsign</label>
                <div className="relative group">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/40 group-focus-within:text-primary transition-colors w-6 h-6" />
                  <Input 
                    className="pl-16 h-20 bg-white/[0.03] border-white/10 text-xl font-headline font-black rounded-[1.75rem] focus:border-primary/50 focus:bg-white/[0.05] transition-all italic placeholder:text-white/10"
                    placeholder="Enter Callsign..."
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.5em] text-primary ml-1 italic opacity-80">Operator Link</label>
                <div className="relative group">
                  <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-primary/40 group-focus-within:text-primary transition-colors w-6 h-6" />
                  <Input 
                    className="pl-16 h-20 bg-white/[0.03] border-white/10 text-xl font-headline font-black rounded-[1.75rem] focus:border-primary/50 focus:bg-white/[0.05] transition-all italic placeholder:text-white/10"
                    placeholder="+213..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                  />
                </div>
              </div>
              
              <GameButton 
                className="w-full h-20 mt-6 rounded-[2rem] text-lg italic" 
                onClick={handleNext} 
                disabled={!username || !phone}
                glow
              >
                Proceed to Extraction
              </GameButton>
            </div>
          </div>
        )}

        {/* Step 2: Hero Selection */}
        {step === 2 && (
          <div className="flex-1 flex flex-col gap-12 animate-in fade-in slide-in-from-right-12 duration-1000">
            <div className="text-center space-y-4">
               <h1 className="text-6xl lg:text-8xl font-black font-headline uppercase tracking-tighter leading-none italic">Projection <span className="text-secondary block">Model</span></h1>
              <p className="text-white/40 text-sm lg:text-lg font-bold uppercase tracking-[0.4em] italic">Select your visual identifier in the Arena.</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-4">
              {AVATARS.map((avatar) => (
                <div 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.imageUrl)}
                  className={cn(
                    "aspect-[3/4] rounded-[3rem] border-[4px] transition-all overflow-hidden relative group cursor-pointer shadow-2xl",
                    selectedAvatar === avatar.imageUrl 
                      ? 'border-primary shadow-[0_0_50px_rgba(139,92,246,0.5)] scale-[1.05]' 
                      : 'border-white/5 grayscale opacity-30 hover:opacity-100 hover:grayscale-0'
                  )}
                >
                  <Image src={avatar.imageUrl} alt={avatar.description} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex items-end p-6">
                    <span className="text-[10px] font-headline font-black uppercase tracking-widest leading-none drop-shadow-xl italic">{avatar.description}</span>
                  </div>
                  {selectedAvatar === avatar.imageUrl && (
                    <div className="absolute top-6 right-6 bg-primary rounded-full p-2.5 shadow-2xl animate-in zoom-in duration-300">
                      <Check className="w-6 h-6 text-white stroke-[5px]" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pb-10 space-y-6 max-w-md mx-auto w-full">
              <GameButton className="w-full h-20 rounded-[2rem] text-lg italic" variant="secondary" onClick={handleNext}>
                Finalize Identification
              </GameButton>
              <button 
                onClick={() => setStep(1)} 
                className="w-full text-[10px] font-black uppercase tracking-[0.5em] text-white/20 hover:text-white transition-colors py-2 italic"
              >
                BACK TO LINK
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Extraction Secured */}
        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-16 animate-in zoom-in-95 duration-1000">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-[150px] animate-pulse rounded-full" />
              <div className="relative z-10 w-72 h-72 lg:w-96 lg:h-96 flex items-center justify-center bg-black/40 backdrop-blur-3xl rounded-[5rem] border-2 border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)]">
                <PackageOpen className="w-40 h-40 lg:w-56 lg:h-56 text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.8)] animate-bounce" />
                <Sparkles className="absolute -top-10 -right-10 w-24 h-24 text-secondary animate-pulse" />
              </div>
            </div>

            <div className="text-center space-y-8">
              <h1 className="text-7xl lg:text-9xl font-black font-headline uppercase tracking-tighter italic leading-none drop-shadow-2xl">
                Loot <span className="text-yellow-400 block">Extracted</span>
              </h1>
              <p className="text-white/40 text-sm lg:text-lg font-bold uppercase tracking-[0.4em] italic max-w-[400px] mx-auto leading-relaxed">System initialization secured. Welcome rewards credited to your vault.</p>
              
              <div className="grid grid-cols-3 gap-8 mt-12">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-20 h-20 lg:w-28 lg:h-28 glass rounded-[2rem] flex items-center justify-center border-yellow-400/30 shadow-yellow-400/5">
                    <Coins className="w-10 h-10 text-yellow-400" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-lg lg:text-2xl font-black text-white italic leading-none">2,500</span>
                    <span className="text-[9px] uppercase font-black text-white/30 tracking-widest mt-1">Credits</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <div className="w-20 h-20 lg:w-28 lg:h-28 glass rounded-[2rem] flex items-center justify-center border-primary/30 shadow-primary/5">
                    <Ticket className="w-10 h-10 text-primary" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-lg lg:text-2xl font-black text-white italic leading-none">5</span>
                    <span className="text-[9px] uppercase font-black text-white/30 tracking-widest mt-1">Tickets</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <div className="w-20 h-20 lg:w-28 lg:h-28 glass rounded-[2rem] flex items-center justify-center border-secondary/30 shadow-secondary/5">
                    <Zap className="w-10 h-10 text-secondary" />
                  </div>
                   <div className="flex flex-col items-center">
                    <span className="text-lg lg:text-2xl font-black text-white italic leading-none">FULL</span>
                    <span className="text-[9px] uppercase font-black text-white/30 tracking-widest mt-1">Energy</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full mt-12 max-w-md mx-auto">
              <GameButton className="w-full h-24 text-2xl italic rounded-[2.5rem]" variant="gold" onClick={handleComplete}>
                ENTER THE GRID
              </GameButton>
            </div>
          </div>
        )}

      </div>
    </SceneContainer>
  );
}