"use client";

import { useEffect, useState } from "react";
import { Activity, Zap, Trophy, Users, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const FEED_MESSAGES = [
  { user: "Neon_01", action: "reached Platinum", icon: Trophy, color: "text-primary" },
  { user: "CypherNode", action: "won 1v1 Duel", icon: Zap, color: "text-secondary" },
  { user: "Void_Ghost", action: "completed Raid", icon: Activity, color: "text-orange-500" },
  { user: "Matrix_9", action: "got Legend Skin", icon: Star, color: "text-yellow-400" },
];

export function NeuralFeed() {
  const [messages, setMessages] = useState(FEED_MESSAGES.slice(0, 3));

  useEffect(() => {
    const interval = setInterval(() => {
      const nextMsg = FEED_MESSAGES[Math.floor(Math.random() * FEED_MESSAGES.length)];
      setMessages(prev => [nextMsg, ...prev.slice(0, 2)]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {messages.map((msg, i) => (
        <div 
          key={i} 
          className={cn(
            "flex items-center gap-4 p-5 rounded-3xl bg-black/5 border border-black/5 transition-all animate-in slide-in-from-right duration-500",
            i === 0 ? "opacity-100 scale-100" : "opacity-30 scale-95"
          )}
        >
          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center shrink-0">
            <msg.icon className={cn("w-5 h-5", msg.color)} />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-[11px] font-black italic text-black truncate">{msg.user}</span>
            <span className="text-[9px] font-bold text-black/40 uppercase tracking-tight">{msg.action}</span>
          </div>
        </div>
      ))}
    </div>
  );
}