
"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  Settings, 
  Type, 
  Moon, 
  Sun,
  Sparkles,
  Maximize2
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function StoryReadPage() {
  const router = useRouter();
  const params = useParams();
  const [fontSize, setFontSize] = useState(18);
  const [scrollProgress, setScrollProgress] = useState(0);

  const id = params.id as string;

  const storyContent = useMemo(() => {
    return `
      <p>The dawn broke over the silver jasmine fields like a spill of golden ink. In the heart of the Old Kingdom, where the air was thick with the scent of a thousand blooms, the silence was heavy with a secret.</p>
      
      <p>Elena walked the familiar path, her footsteps light against the damp earth. Every flower here seemed to bow as she passed, a silent homage to the blood that ran through her veins. She wasn't just a gardener; she was the keeper of the crown's most fragile truth.</p>
      
      <p>"The Queen didn't just vanish," she whispered to the wind. "She transformed."</p>
      
      <p>The silver jasmine wasn't just a flower. It was a memory. Each petal held a fragment of the Queen's final breath, a shimmering echo of a legacy that refused to be forgotten. Elena reached out, her fingers brushing against a particularly vibrant bloom. It pulsed with a soft, ethereal light, responding to her touch with a warmth that felt almost human.</p>
      
      <p>Suddenly, the ground beneath her feet trembled. Not a violent shake, but a rhythmic thrumming, like the heartbeat of the earth itself. The jasmine fields began to swirl, the silver petals rising in a gentle cyclone around her.</p>

      <p>"The transformation is nearly complete," a voice echoed, seemingly from everywhere and nowhere at once.</p>

      <p>Elena closed her eyes, letting the magic wash over her. She knew what she had to do. The throne wasn't just a chair of gold and velvet; it was a bond between the people and the land. And that bond was about to be re-forged in a way no one in the kingdom had ever imagined.</p>

      <p>As the light intensified, Elena felt her own spirit beginning to hum. The secret was out, and the adventure was only just beginning.</p>
    `;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex flex-col relative select-none">
      {/* STICKY READING HEADER */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-xl border-b border-primary/5 flex items-center justify-between px-6 z-50">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex flex-col items-center">
          <span className="text-[8px] font-brand font-bold text-primary uppercase tracking-[0.2em] italic">Archive Node</span>
          <h1 className="text-sm font-brand italic text-foreground tracking-tight">The Jasmine Queen</h1>
        </div>

        <button className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary">
          <Settings className="w-5 h-5" />
        </button>

        {/* PROGRESS LINE */}
        <div className="absolute bottom-0 left-0 h-1 bg-primary/10 w-full">
          <div 
            className="h-full bg-primary transition-all duration-300" 
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* READING CANVAS */}
      <main className="flex-1 max-w-2xl mx-auto px-8 pt-32 pb-24">
        <div 
          className="font-body text-foreground/80 leading-relaxed italic space-y-6"
          style={{ fontSize: `${fontSize}px` }}
          dangerouslySetInnerHTML={{ __html: storyContent }}
        />
        
        {/* END OF STORY DECOR */}
        <div className="flex flex-col items-center gap-4 mt-20 opacity-20">
          <div className="w-px h-16 bg-primary" />
          <Sparkles className="w-6 h-6 text-primary" />
          <span className="text-[9px] font-brand font-bold uppercase tracking-[0.4em]">End of Entry</span>
        </div>
      </main>

      {/* FLOATING ACTION TOOLBAR */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/90 backdrop-blur-2xl border border-primary/10 p-2 rounded-[2rem] shadow-2xl z-50">
        <button 
          onClick={() => setFontSize(prev => Math.max(14, prev - 2))}
          className="w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-primary/5 text-foreground/40"
        >
          <Type className="w-4 h-4" />
        </button>
        <button 
          onClick={() => setFontSize(prev => Math.min(28, prev + 2))}
          className="w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-primary/5 text-foreground/40"
        >
          <Type className="w-6 h-6" />
        </button>
        <div className="w-px h-6 bg-primary/10 mx-1" />
        <button className="w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-primary/5 text-foreground/40">
          <Moon className="w-5 h-5" />
        </button>
        <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20">
          <Maximize2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
