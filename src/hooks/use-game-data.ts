
"use client";

import { useState, useEffect } from 'react';

export type UserRank = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Master' | 'Legend';

export interface GameData {
  username: string;
  avatar: string;
  level: number;
  xp: number;
  coins: number;    // Soft Currency
  tickets: number;  // Hard Currency
  energy: number;   // Max 10
  rank: UserRank;
  streak: number;
  isNewUser: boolean;
  isPremium: boolean;
  inventory: {
    boxes: number;
  };
  stats: {
    battles: number;
    duels: number;
    accuracy: number;
    winRate: number;
  }
}

const DEFAULT_DATA: GameData = {
  username: "Recruit",
  avatar: "https://picsum.photos/seed/12/200/200",
  level: 1,
  xp: 0,
  coins: 2500,
  tickets: 5,
  energy: 10,
  rank: 'Bronze',
  streak: 0,
  isNewUser: true,
  isPremium: false,
  inventory: {
    boxes: 1
  },
  stats: {
    battles: 0,
    duels: 0,
    accuracy: 85,
    winRate: 0
  }
};

export function useGameData() {
  const [data, setData] = useState<GameData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('iq_arena_v1_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with DEFAULT_DATA to handle schema updates
        setData({
          ...DEFAULT_DATA,
          ...parsed,
          inventory: {
            ...DEFAULT_DATA.inventory,
            ...(parsed.inventory || {})
          },
          stats: {
            ...DEFAULT_DATA.stats,
            ...(parsed.stats || {})
          }
        });
      }
    } catch (e) {
      console.warn("Failed to load game data", e);
    }
    setIsLoaded(true);
  }, []);

  const save = (newData: GameData) => {
    setData(newData);
    if (typeof window !== 'undefined') {
      localStorage.setItem('iq_arena_v1_data', JSON.stringify(newData));
    }
  };

  const updateData = (newData: Partial<GameData>) => {
    const updated = { ...data, ...newData };
    save(updated);
  };

  const addRewards = (rewards: { xp?: number, coins?: number, tickets?: number, boxes?: number }) => {
    let newXP = data.xp + (rewards.xp || 0);
    let newLevel = data.level;
    const xpThreshold = data.level * 1000;
    
    if (newXP >= xpThreshold) {
      newXP -= xpThreshold;
      newLevel += 1;
    }

    const updated: GameData = {
      ...data,
      xp: newXP,
      level: newLevel,
      coins: data.coins + (rewards.coins || 0),
      tickets: data.tickets + (rewards.tickets || 0),
      inventory: {
        ...data.inventory,
        boxes: (data.inventory?.boxes || 0) + (rewards.boxes || 0)
      }
    };
    save(updated);
  };

  const useEnergy = (amount: number) => {
    if (data.energy >= amount) {
      updateData({ energy: data.energy - amount });
      return true;
    }
    return false;
  };

  const openBox = () => {
    if ((data.inventory?.boxes || 0) > 0) {
      const rewards = {
        coins: Math.floor(Math.random() * 500) + 100,
        xp: Math.floor(Math.random() * 200) + 50,
      };
      addRewards({ ...rewards, boxes: -1 });
      return rewards;
    }
    return null;
  };

  return { 
    data, 
    updateData, 
    addRewards, 
    useEnergy, 
    openBox,
    isLoaded 
  };
}
