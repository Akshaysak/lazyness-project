import { useState, useEffect } from 'react';
import { UserProfile } from '../types';

export const DEFAULT_ENERGY = [
  30, 20, 10, 5, 5, 10, 30, 60, 80, 90, 85, 70, 
  60, 75, 80, 85, 70, 60, 50, 65, 70, 60, 40, 30
];

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('lazyflow_profile');
    return saved ? JSON.parse(saved) : {
      energyLevels: DEFAULT_ENERGY,
      procrastinationTags: [],
      streak: 0,
      theme: 'sage',
      glowIntensity: 0.5
    };
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('lazyflow_logged_in') === 'true';
  });

  // Check for streak reset on mount
  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (profile.lastCompletedDate) {
      const lastDate = new Date(profile.lastCompletedDate);
      lastDate.setHours(0, 0, 0, 0);
      
      const diffTime = Math.abs(today.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      // If more than 1 day has passed since last completion, streak is broken
      if (diffDays > 1) {
        setProfile(prev => ({ ...prev, streak: 0 }));
      }
    }
  }, []);

  // Persist profile to local storage
  useEffect(() => {
    localStorage.setItem('lazyflow_profile', JSON.stringify(profile));
  }, [profile]);

  const login = (name: string) => {
    setProfile(prev => ({ ...prev, name }));
    setIsLoggedIn(true);
    localStorage.setItem('lazyflow_logged_in', 'true');
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('lazyflow_logged_in');
  };

  const incrementStreak = () => {
    const now = new Date();
    const todayStr = now.toDateString();
    
    if (profile.lastCompletedDate === todayStr) {
      return; // Already incremented today
    }

    setProfile(prev => {
      let newStreak = prev.streak;
      
      if (!prev.lastCompletedDate) {
        newStreak = 1;
      } else {
        const lastDate = new Date(prev.lastCompletedDate);
        lastDate.setHours(0, 0, 0, 0);
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const diffTime = Math.abs(today.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          newStreak += 1;
        } else {
          newStreak = 1;
        }
      }

      return {
        ...prev,
        streak: newStreak,
        lastCompletedDate: todayStr
      };
    });
  };

  const updateEnergyLevels = (levels: number[]) => {
    setProfile(prev => ({ ...prev, energyLevels: levels }));
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  return {
    profile,
    isLoggedIn,
    login,
    logout,
    incrementStreak,
    updateEnergyLevels,
    updateProfile
  };
}
