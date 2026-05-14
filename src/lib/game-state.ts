
"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRank = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Master' | 'Legend';

interface GameState {
  isLoggedIn: boolean;
  username: string;
  avatar: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  coins: number;
  tickets: number;
  energy: number;
  rank: UserRank;
  streak: number;
  lastDailyClaim: string | null;
  
  // Actions
  login: (username: string, avatar: string) => void;
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  addTickets: (amount: number) => void;
  useEnergy: (amount: number) => void;
  updateRank: (rank: UserRank) => void;
  setStreak: (val: number) => void;
}

// Minimal zustand replacement if not installed? 
// The prompt doesn't specify zustand, but I'll use a standard React state management approach if I can't assume zustand.
// I will use a custom hook with localStorage for simplicity.
