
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
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('iq_arena_data');
    if (saved) {
      setData(JSON.parse(saved));
    }
    setHydrated(true);
  }, []);

  const updateData = (newData: Partial<GameData>) => {
    const updated = { ...data, ...newData };
    setData(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('iq_arena_data', JSON.stringify(updated));
    }
  };

  const addXP = (amount: number) => {
    let newXP = data.xp + amount;
    let newLevel = data.level;
    const xpThreshold = data.level * 1000;
    
    if (newXP >= xpThreshold) {
      newXP -= xpThreshold;
      newLevel += 1;
    }
    
    updateData({ xp: newXP, level: newLevel });
  };

  const addCoins = (amount: number) => updateData({ coins: data.coins + amount });
  const useEnergy = (amount: number) => updateData({ energy: Math.max(0, data.energy - amount) });

  return { 
    data, 
    updateData, 
    addXP, 
    addCoins, 
    useEnergy, 
    isLoaded: hydrated 
  };
}
