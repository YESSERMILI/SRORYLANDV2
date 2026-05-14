
"use client";

import { useState, useEffect } from 'react';

export type UserRank = 'Bronze III' | 'Bronze II' | 'Bronze I' | 'Silver III' | 'Silver II' | 'Silver I' | 'Gold III' | 'Gold II' | 'Gold I' | 'Platinum' | 'Diamond' | 'Master' | 'Legend';

export interface GameData {
  username: string;
  avatar: string;
  level: number;
  xp: number;
  coins: number;
  tickets: number;
  energy: number;
  rank: UserRank;
  streak: number;
  isNewUser: boolean;
}

const DEFAULT_DATA: GameData = {
  username: "Player 1",
  avatar: "https://picsum.photos/seed/12/200/200",
  level: 1,
  xp: 0,
  coins: 500,
  tickets: 5,
  energy: 10,
  rank: 'Bronze III',
  streak: 1,
  isNewUser: true,
};

export function useGameData() {
  const [data, setData] = useState<GameData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('iq_arena_data');
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Failed to load game data from localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  const updateData = (newData: Partial<GameData>) => {
    setData(prev => {
      const updated = { ...prev, ...newData };
      if (typeof window !== 'undefined') {
        localStorage.setItem('iq_arena_data', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const addXP = (amount: number) => {
    setData(prev => {
      let newXP = prev.xp + amount;
      let newLevel = prev.level;
      const xpThreshold = prev.level * 1000;
      
      if (newXP >= xpThreshold) {
        newXP -= xpThreshold;
        newLevel += 1;
      }
      
      const updated = { ...prev, xp: newXP, level: newLevel };
      localStorage.setItem('iq_arena_data', JSON.stringify(updated));
      return updated;
    });
  };

  const addCoins = (amount: number) => updateData({ coins: data.coins + amount });
  const useEnergy = (amount: number) => updateData({ energy: Math.max(0, data.energy - amount) });

  return { 
    data, 
    updateData, 
    addXP, 
    addCoins, 
    useEnergy, 
    isLoaded 
  };
}
