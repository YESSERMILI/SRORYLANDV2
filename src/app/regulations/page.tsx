"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, Shield, BookOpen, Heart, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RegulationsPage() {
  const router = useRouter();

  const sections = [
    {
      title: "Our Mission",
      content: "StoryLand is a safe place to discover magic. We promise to keep it clean and happy for everyone.",
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      title: "Privacy First",
      content: "We only ask for your number to save progress. We never share your data with strangers.",
      icon: <Eye className="w-5 h-5" />
    },
    {
      title: "Be Kind",
      content: "Respect every reader. Use kind words. Any bullying or bad language is not allowed.",
      icon: <Heart className="w-5 h-5" />
    },
    {
      title: "Safety Rules",
      content: "Always ask a parent before joining. We ensure every story is suitable for your age.",
      icon: <Shield className="w-5 h-5" />
    }
  ];

  return (
    <div className="h-[100dvh] w-full flex flex-col items-center bg-background p-8 overflow-hidden select-none">
      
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
        <div className="w-10" />
      </div>

      {/* Content Area - No Scroll */}
      <div className="flex-1 w-full max-w-sm flex flex-col justify-between py-4">
        <div className="grid grid-cols-1 gap-4">
          {sections.map((section, index) => (
            <div 
              key={index}
              className="p-5 rounded-[1.5rem] bg-primary/5 border border-primary/10 space-y-2"
            >
              <div className="flex items-center gap-3 text-primary">
                {section.icon}
                <h2 className="text-xs font-brand font-bold uppercase tracking-widest italic">
                  {section.title}
                </h2>
              </div>
              <p className="text-[10px] font-body text-foreground/60 leading-tight">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center space-y-2 mt-auto">
          <p className="text-[9px] font-brand font-bold text-primary/40 uppercase tracking-widest italic">
            Last Updated: March 2024
          </p>
          <p className="text-[9px] font-brand font-bold text-foreground/20 uppercase tracking-widest italic">
            © StoryLand Project
          </p>
        </div>
      </div>
    </div>
  );
}
