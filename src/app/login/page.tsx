
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { Sparkles, Check, ArrowRight, UserCircle2 } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const AVATARS = [
  { id: "sigil-1", name: "The Falcon", url: "https://picsum.photos/seed/falcon/200/200" },
  { id: "sigil-2", name: "The Gazelle", url: "https://picsum.photos/seed/gazelle/200/200" },
  { id: "sigil-3", name: "The Lion", url: "https://picsum.photos/seed/lion/200/200" },
  { id: "sigil-4", name: "The Fennec", url: "https://picsum.photos/seed/fennec/200/200" },
];

export default function LoginPage() {
  const router = useRouter();
  const { updateData } = useGameData();
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].url);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleComplete = () => {
    updateData({
      username,
      avatar: selectedAvatar,
      isNewUser: false,
    });
    router.push("/library");
  };

  return (
    <SceneContainer className="flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-sm flex flex-col items-center gap-12">
        
        {/* PROGRESS INDICATOR */}
        <div className="flex gap-2">
          {[1, 2].map((s) => (
            <div 
              key={s} 
              className={cn(
                "h-1.5 w-8 rounded-full transition-all duration-300",
                step === s ? "bg-primary w-12" : "bg-primary/10"
              )} 
            />
          ))}
        </div>

        {step === 1 ? (
          <div className="w-full space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-[2.5rem] bg-primary/5 border-2 border-primary/10 flex items-center justify-center mx-auto">
                <UserCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-3xl font-brand uppercase italic text-foreground leading-tight">
                Who shall <br/> embark?
              </h1>
              <p className="text-sm font-medium text-foreground/40 font-body">
                Choose a name for your passport.
              </p>
            </div>

            <div className="space-y-4">
              <Input 
                className="h-16 bg-primary/5 border-2 border-primary/10 rounded-2xl text-xl font-brand px-6 text-foreground focus:border-primary transition-all text-center placeholder:text-foreground/20"
                placeholder="YOUR MAGICAL NAME"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
              />
              <button 
                className="w-full h-16 bg-primary text-white rounded-2xl font-brand uppercase italic tracking-widest flex items-center justify-center gap-3 disabled:opacity-20 transition-all active:scale-95"
                onClick={handleNext}
                disabled={!username.trim()}
              >
                Continue <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-[2.5rem] bg-primary/5 border-2 border-primary/10 flex items-center justify-center mx-auto overflow-hidden">
                <img src={selectedAvatar} alt="Sigil" className="w-full h-full object-cover" />
              </div>
              <h1 className="text-3xl font-brand uppercase italic text-foreground leading-tight">
                Pick your <br/> sigil
              </h1>
              <p className="text-sm font-medium text-foreground/40 font-body">
                This icon will be your guide.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {AVATARS.map((avatar) => (
                <button 
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar.url)}
                  className={cn(
                    "aspect-square rounded-[2rem] p-1 transition-all duration-300 relative border-2",
                    selectedAvatar === avatar.url 
                      ? 'border-primary bg-primary/5' 
                      : 'border-primary/5 opacity-40 grayscale hover:opacity-100'
                  )}
                >
                  <div className="w-full h-full relative overflow-hidden rounded-[1.7rem]">
                    <Image src={avatar.url} alt={avatar.name} fill className="object-cover" />
                  </div>
                  {selectedAvatar === avatar.url && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white z-20">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <button 
                className="w-full h-16 bg-primary text-white rounded-2xl font-brand uppercase italic tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95"
                onClick={handleComplete}
              >
                Seal the Passport <Sparkles className="w-5 h-5" />
              </button>
              <button 
                onClick={handleBack}
                className="w-full text-xs font-brand uppercase tracking-widest text-foreground/30 hover:text-primary transition-colors py-2"
              >
                Change Name
              </button>
            </div>
          </div>
        )}
      </div>
    </SceneContainer>
  );
}
