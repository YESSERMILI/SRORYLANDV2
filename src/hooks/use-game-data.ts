
"use client";

import { useState, useEffect } from 'react';

export interface GameData {
  username: string;
  avatar: string;
  isNewUser: boolean;
  readingHistory: string[];
  bookmarks: string[];
}

const DEFAULT_DATA: GameData = {
  username: "Explorer",
  avatar: "https://picsum.photos/seed/1/200/200",
  isNewUser: true,
  readingHistory: [],
  bookmarks: [],
};

export function useGameData() {
  const [data, setData] = useState<GameData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('storyland_data_v1');
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Failed to load data", e);
    }
    setIsLoaded(true);
  }, []);

  const save = (newData: GameData) => {
    setData(newData);
    if (typeof window !== 'undefined') {
      localStorage.setItem('storyland_data_v1', JSON.stringify(newData));
    }
  };

  const updateData = (newData: Partial<GameData>) => {
    save({ ...data, ...newData });
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('storyland_data_v1');
      window.location.href = "/";
    }
  };

  return { data, updateData, logout, isLoaded };
}
