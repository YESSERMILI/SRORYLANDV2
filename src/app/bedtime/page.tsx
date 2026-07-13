"use client";

import { useGameData } from "@/hooks/use-game-data";
import { 
  Moon, 
  Sparkles, 
  Clock, 
  ChevronRight,
  User,
  Stars,
  BookOpen
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { NavBar } from "@/components/game/NavBar";

export default function BedtimeStoriesPage() {
  const { isLoaded } = useGameData();

  // Curated short stories for babies and toddlers
  const LULLABY_STORIES = [
    { 
      id: "lullaby-1", 
      title: "The Sleepy Bear", 
      author: "Nursery Tales", 
      img: "story-forest", 
      time: "2m",
      tag: "Tiny Tale"
    },
    { 
      id: "lullaby-2", 
      title: "Luna's Night Flight", 
      author: "Dream Series", 
      img: "cat-magic", 
      time: "3m",
      tag: "Rhyming"
    },
    { 
      id: "lullaby-3", 
      title: "Starry Sheep", 
      author: "Soft Echoes", 
      img: "story-emerald", 
      time: "2m",
      tag: "Calming"
    },
    { 
      id: "lullaby-4", 
      title: "Ocean's Song", 
      author: "Nature Whispers", 
      img: "story-oasis", 
      time: "4m",
      tag: "Gentle"
    },
  ];

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-[#050505] text-primary-foreground flex flex-col items-center select-none overflow-x-hidden pb-32 relative">
      
      {/* ANIMATED STAR BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-white rounded-full opacity-0 animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3}px`,
              height: `${Math.random() * 3}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <header className="w-full max-w-4xl px-6 pt-12 pb-8 flex items-center justify-between relative z-10">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-3xl font-brand italic text-white tracking-tighter leading-none">
              Nightly Tales
            </h1>
            <Moon className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <p className="text-[10px] font-brand font-bold text-primary/60 uppercase tracking-[0.2em] italic">
            Cozy stories for baby's sleep
          </p>
        </div>
        <Link href="/profile" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shadow-lg">
          <User className="w-6 h-6" />
        </Link>
      </header>

      <main className="w-full max-w-4xl px-6 space-y-12 relative z-10">
        
        {/* FEATURED BEDTIME STORY */}
        <section className="w-full aspect-[16/10] rounded-[3rem] bg-primary/5 border border-primary/10 relative overflow-hidden group shadow-2xl">
          <Image 
            src="https://picsum.photos/seed/night-story/800/600" 
            alt="Bedtime Featured" 
            fill 
            className="object-cover opacity-40 transition-transform duration-1000 group-hover:scale-110" 
            data-ai-hint="sleeping bear"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
          <div className="absolute inset-0 p-8 flex flex-col items-start justify-end gap-3">
            <span className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-full text-[9px] font-brand font-bold uppercase tracking-widest text-primary italic">
              Tonight's Lullaby
            </span>
            <h3 className="text-4xl font-brand italic text-white tracking-tighter leading-none">The Moon's Secret</h3>
            <p className="text-sm text-white/40 font-body italic max-w-xs leading-snug">A 2-minute rhythmic tale to drift away to.</p>
            <Link 
              href="/story/lullaby-1/read"
              className="mt-4 h-14 px-8 bg-primary text-white rounded-2xl font-brand italic font-bold shadow-[0_0_30px_rgba(var(--primary),0.2)] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <BookOpen className="w-5 h-5" /> Start Reading
            </Link>
          </div>
        </section>

        {/* TINY TALES COLLECTION */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xl font-brand italic text-white tracking-tighter leading-none flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> Short & Sweet
            </h2>
            <div className="flex items-center gap-1.5 text-primary/40">
               <Clock className="w-3.5 h-3.5" />
               <span className="text-[10px] font-brand font-bold uppercase tracking-widest italic">Parent Read</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {LULLABY_STORIES.map((story) => {
              const imageData = PlaceHolderImages.find(i => i.id === story.img);
              return (
                <Link 
                  key={story.id} 
                  href={`/story/${story.id}/read`}
                  className="w-full h-28 bg-white/5 rounded-[2rem] border border-primary/10 p-2.5 flex items-center gap-5 group hover:bg-white/10 transition-all shadow-sm"
                >
                  <div className="w-24 h-full relative rounded-2xl overflow-hidden shrink-0">
                    {imageData && (
                      <Image 
                        src={imageData.imageUrl} 
                        alt={story.title} 
                        fill 
                        className="object-cover opacity-60" 
                        data-ai-hint={imageData.imageHint}
                      />
                    )}
                  </div>
                  <div className="flex-1 flex flex-col justify-center gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-brand font-bold text-primary uppercase tracking-widest italic">{story.tag}</span>
                    </div>
                    <h4 className="font-brand italic text-white tracking-tight leading-none text-xl">{story.title}</h4>
                    <p className="text-[9px] font-brand font-bold text-white/30 uppercase tracking-widest italic">{story.author}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 pr-4">
                     <span className="text-[10px] font-brand font-bold text-primary/60">{story.time}</span>
                     <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <ChevronRight className="w-5 h-5" />
                     </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* COZY TIPS */}
        <section className="p-8 rounded-[2.5rem] bg-primary/5 border border-primary/10 text-center space-y-4">
           <div className="flex justify-center gap-2 text-primary/20">
              <Stars className="w-5 h-5" />
           </div>
           <p className="text-sm font-body italic text-white/40 leading-relaxed px-4">
             "Read slowly and lower your voice as the story nears its end to help your little one drift into dreams."
           </p>
           <span className="text-[8px] font-brand font-bold text-primary/20 uppercase tracking-[0.4em] italic">— THE LIBRARIAN</span>
        </section>

      </main>

      <NavBar />

      <style jsx global>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        .animate-twinkle {
          animation: twinkle linear infinite;
        }
      `}</style>
    </div>
  );
}
