"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, Shield, BookOpen, Heart, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RegulationsPage() {
  const router = useRouter();

  const sections = [
    {
      title: "Our Mission",
      content: "StoryLand is a safe place for every child to discover magic through stories. We promise to keep this library clean, happy, and full of wonder for everyone.",
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      title: "Privacy First",
      content: "We only ask for your phone number to keep your progress safe. We never share your data with strangers or other companies.",
      icon: <Eye className="w-5 h-5" />
    },
    {
      title: "Be Kind",
      content: "Respect every reader. In StoryLand, we use kind words and help each other grow. Any bullying or bad language is not allowed.",
      icon: <Heart className="w-5 h-5" />
    },
    {
      title: "Safety Rules",
      content: "Always ask a parent before joining a new challenge. We work hard to ensure every story is suitable for your age.",
      icon: <Shield className="w-5 h-5" />
    }
  ];

  return (
    <div className="h-[100dvh] w-full flex flex-col items-center bg-background p-8 overflow-hidden">
      
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-8">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary hover:bg-primary/10 transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-brand uppercase italic text-foreground tracking-tighter">
          Regulations
        </h1>
        <div className="w-10" /> {/* Spacer for centering */}
      </div>

      {/* Content Area - Scrollable internally */}
      <div className="flex-1 w-full max-w-sm overflow-y-auto pr-2 no-scrollbar space-y-6">
        {sections.map((section, index) => (
          <div 
            key={index}
            className="p-6 rounded-[1.5rem] bg-primary/5 border border-primary/10 space-y-3"
          >
            <div className="flex items-center gap-3 text-primary">
              {section.icon}
              <h2 className="text-sm font-brand font-bold uppercase tracking-widest italic">
                {section.title}
              </h2>
            </div>
            <p className="text-xs font-body text-foreground/60 leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}

        <div className="py-8 text-center space-y-2">
          <p className="text-[10px] font-brand font-bold text-primary/40 uppercase tracking-widest italic">
            Last Updated: March 2024
          </p>
          <p className="text-[10px] font-brand font-bold text-foreground/20 uppercase tracking-widest italic">
            © StoryLand Project
          </p>
        </div>
      </div>
    </div>
  );
}
