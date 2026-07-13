
"use client";

import { useState, useEffect, useCallback } from 'react';

export interface GameData {
  username: string;
  avatar: string;
  isNewUser: boolean;
  isPro: boolean;
  coins: number;
  tickets: number;
  energy: number;
  xp: number;
  level: number;
  passLevel: number;
  passXp: number;
  streak: number;
  rank: string;
  clan: string;
  inventory: {
    boxes: number;
    items: string[];
  };
  stats: {
    battles: number;
    accuracy: number;
    wins: number;
  };
  tournaments: {
    tournamentId: number;
    bestScore: number;
  }[];
  readingHistory: string[];
  bookmarks: string[];
}

const DEFAULT_DATA: GameData = {
  username: "Explorer",
  avatar: "https://picsum.photos/seed/avatar1/400/400",
  isNewUser: true,
  isPro: false,
  coins: 1000,
  tickets: 5,
  energy: 10,
  xp: 0,
  level: 1,
  passLevel: 1,
  passXp: 0,
  streak: 0,
  rank: "Master",
  clan: "SILVER_ORDER",
  inventory: {
    boxes: 2,
    items: []
  },
  stats: {
    battles: 142,
    accuracy: 92,
    wins: 84
  },
  tournaments: [],
  readingHistory: [],
  bookmarks: [],
};

export function useGameData() {
  const [data, setData] = useState<GameData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('storyland_data_v2');
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Failed to load data", e);
    }
    setIsLoaded(true);
  }, []);

  const save = useCallback((newData: GameData) => {
    setData(newData);
    if (typeof window !== 'undefined') {
      localStorage.setItem('storyland_data_v2', JSON.stringify(newData));
    }
  }, []);

  const updateData = (updates: Partial<GameData>) => {
    save({ ...data, ...updates });
  };

  const useEnergy = (amount: number) => {
    if (data.energy >= amount || data.isPro) {
      if (!data.isPro) {
        updateData({ energy: data.energy - amount });
      }
      return true;
    }
    return false;
  };

  const useTickets = (amount: number) => {
    if (data.tickets >= amount) {
      updateData({ tickets: data.tickets - amount });
      return true;
    }
    return false;
  };

  const useCoins = (amount: number) => {
    if (data.coins >= amount) {
      updateData({ coins: data.coins - amount });
      return true;
    }
    return false;
  };

  const addRewards = ({ xp, coins, passXp }: { xp: number, coins: number, passXp: number }) => {
    let newXp = data.xp + xp;
    let newLevel = data.level;
    if (newXp >= 1000) {
      newLevel += Math.floor(newXp / 1000);
      newXp = newXp % 1000;
    }

    let newPassXp = data.passXp + passXp;
    let newPassLevel = data.passLevel;
    if (newPassXp >= 1000) {
      newPassLevel += Math.floor(newPassXp / 1000);
      newPassXp = newPassXp % 1000;
    }

    updateData({
      xp: newXp,
      level: newLevel,
      coins: data.coins + coins,
      passXp: newPassXp,
      passLevel: newPassLevel,
      stats: {
        ...data.stats,
        battles: data.stats.battles + 1
      }
    });
  };

  const openBox = () => {
    if (data.inventory.boxes > 0) {
      const rewardCoins = Math.floor(Math.random() * 500) + 100;
      const rewardXp = Math.floor(Math.random() * 200) + 50;
      updateData({
        inventory: {
          ...data.inventory,
          boxes: data.inventory.boxes - 1
        },
        coins: data.coins + rewardCoins,
        xp: data.xp + rewardXp
      });
      return { coins: rewardCoins, xp: rewardXp };
    }
    return null;
  };

  const upgradeToPro = () => {
    updateData({ isPro: true, energy: 99, tickets: data.tickets + 20 });
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('storyland_data_v2');
      window.location.href = "/";
    }
  };

  return { 
    data, 
    updateData, 
    useEnergy, 
    useTickets, 
    useCoins, 
    addRewards, 
    openBox, 
    upgradeToPro, 
    logout, 
    isLoaded 
  };
}
