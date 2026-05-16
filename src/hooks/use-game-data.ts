
"use client";

import { useState, useEffect } from 'react';

export type UserRank = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Master' | 'Legend';

export interface TournamentEntry {
  tournamentId: number;
  bestScore: number;
  completed: boolean;
}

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
  isPro: boolean;
  passLevel: number;
  passXp: number;
  clan: string | null;
  tournaments: TournamentEntry[];
  inventory: {
    boxes: number;
    vouchers: number;
  };
  stats: {
    battles: number;
    duels: number;
    accuracy: number;
    winRate: number;
  }
}

const DEFAULT_DATA: GameData = {
  username: "Player",
  avatar: "https://picsum.photos/seed/12/200/200",
  level: 1,
  xp: 0,
  coins: 999999999, // UNLIMITED COINS FOR TESTING
  tickets: 99,
  energy: 10,
  rank: 'Bronze',
  streak: 0,
  isNewUser: true,
  isPro: false,
  passLevel: 1,
  passXp: 150,
  clan: "Alpha Team",
  tournaments: [],
  inventory: {
    boxes: 5,
    vouchers: 0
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
      const saved = localStorage.getItem('iq_platform_v2_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        setData({
          ...DEFAULT_DATA,
          ...parsed,
          inventory: { ...DEFAULT_DATA.inventory, ...parsed.inventory },
          stats: { ...DEFAULT_DATA.stats, ...parsed.stats },
          tournaments: parsed.tournaments || []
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
      localStorage.setItem('iq_platform_v2_data', JSON.stringify(newData));
    }
  };

  const updateData = (newData: Partial<GameData>) => {
    const updated = { ...data, ...newData };
    save(updated);
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('iq_platform_v2_data');
      window.location.href = "/";
    }
  };

  const upgradeToPro = () => {
    updateData({ isPro: true, energy: 99 });
  };

  const addRewards = (rewards: { xp?: number, coins?: number, tickets?: number, boxes?: number, passXp?: number }) => {
    let newXP = data.xp + (rewards.xp || 0);
    let newLevel = data.level;
    const xpThreshold = data.level * 1000;
    
    if (newXP >= xpThreshold) {
      newXP -= xpThreshold;
      newLevel += 1;
    }

    let newPassXp = data.passXp + (rewards.passXp || 0);
    let newPassLevel = data.passLevel;
    if (newPassXp >= 1000) {
      newPassXp -= 1000;
      newPassLevel += 1;
    }

    const updated: GameData = {
      ...data,
      xp: newXP,
      level: newLevel,
      passLevel: newPassLevel,
      passXp: newPassXp,
      coins: data.coins + (rewards.coins || 0),
      tickets: data.tickets + (rewards.tickets || 0),
      inventory: {
        ...data.inventory,
        boxes: (data.inventory?.boxes || 0) + (rewards.boxes || 0)
      }
    };
    save(updated);
  };

  const useCoins = (amount: number) => {
    if (data.coins >= amount) {
      updateData({ coins: data.coins - amount });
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

  const recordTournamentScore = (tournamentId: number, score: number) => {
    const existing = data.tournaments.find(t => t.tournamentId === tournamentId);
    let newTournaments;
    
    if (existing) {
      newTournaments = data.tournaments.map(t => 
        t.tournamentId === tournamentId 
          ? { ...t, bestScore: Math.max(t.bestScore, score), completed: true } 
          : t
      );
    } else {
      newTournaments = [...data.tournaments, { tournamentId, bestScore: score, completed: true }];
    }
    
    updateData({ tournaments: newTournaments });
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
        passXp: Math.floor(Math.random() * 100) + 50,
      };
      addRewards({ ...rewards, boxes: -1 });
      return rewards;
    }
    return null;
  };

  return { data, updateData, logout, upgradeToPro, addRewards, useEnergy, useTickets, useCoins, recordTournamentScore, openBox, isLoaded };
}
