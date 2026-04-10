import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Settings, Trash2, RotateCcw, Sparkles, Zap, Palette, Check, ChevronRight, ChevronDown } from 'lucide-react';
import { UserProfile, Theme } from '../types';
import { DEFAULT_ENERGY } from '../hooks/useProfile';
import { motion, AnimatePresence } from 'motion/react';

const THEMES: { id: Theme; name: string; color: string }[] = [
  { id: 'sage', name: 'Sage', color: 'bg-[#6d8b5a]' },
  { id: 'midnight', name: 'Midnight', color: 'bg-[#3b59ff]' },
  { id: 'sunset', name: 'Sunset', color: 'bg-[#ff6b2b]' },
  { id: 'ocean', name: 'Ocean', color: 'bg-[#14b8a6]' },
  { id: 'lavender', name: 'Lavender', color: 'bg-[#8b5cf6]' },
];

interface SettingsDialogProps {
  profile: UserProfile;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  onClearTasks: () => void;
}

export function SettingsDialog({ profile, onUpdateProfile, onClearTasks }: SettingsDialogProps) {
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  const handleResetStreak = () => {
    onUpdateProfile({ streak: 0 });
  };

  const handleResetEnergy = () => {
    onUpdateProfile({ energyLevels: DEFAULT_ENERGY });
  };

  const handleClearAllTasks = () => {
    onClearTasks();
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-sage-50 dark:hover:bg-white/10">
            <Settings className="w-5 h-5 text-sage-600 dark:text-sage-400" />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[425px] bg-white/40 dark:bg-black/40 backdrop-blur-3xl border border-white/20 dark:border-white/10 shadow-2xl rounded-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif italic text-sage-900 dark:text-sage-100">Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-8 pt-4">
          {/* Theme Settings */}
          <div className="space-y-2">
            <button
              onClick={() => setIsThemeOpen(!isThemeOpen)}
              className="w-full flex items-center justify-between p-4 bg-sage-50/50 dark:bg-white/5 rounded-2xl border border-sage-100 dark:border-white/10 hover:bg-sage-100/50 dark:hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-sage-500/10 flex items-center justify-center">
                  <Palette className="w-4 h-4 text-sage-600 dark:text-sage-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-sage-900 dark:text-sage-100">Theme</p>
                  <p className="text-[10px] text-sage-500 uppercase tracking-wider font-bold">
                    Current: {THEMES.find(t => t.id === profile.theme)?.name || 'Sage'}
                  </p>
                </div>
              </div>
              {isThemeOpen ? (
                <ChevronDown className="w-4 h-4 text-sage-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-sage-400 group-hover:translate-x-0.5 transition-transform" />
              )}
            </button>

            <AnimatePresence>
              {isThemeOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 space-y-6 bg-sage-50/30 dark:bg-white/5 rounded-2xl border border-dashed border-sage-200 dark:border-white/10 mt-2">
                    <div className="grid grid-cols-5 gap-3">
                      {THEMES.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => onUpdateProfile({ theme: t.id })}
                          className={`group relative flex flex-col items-center gap-2 transition-all`}
                        >
                          <div className={`w-10 h-10 rounded-full ${t.color} shadow-sm border-2 ${profile.theme === t.id ? 'border-sage-500 scale-110' : 'border-transparent hover:scale-105'}`}>
                            {profile.theme === t.id && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Check className="w-5 h-5 text-white drop-shadow-md" />
                              </div>
                            )}
                          </div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${profile.theme === t.id ? 'text-sage-900 dark:text-sage-100' : 'text-sage-400'}`}>
                            {t.name}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3 pt-2 border-t border-sage-200/50 dark:border-white/5">
                      <div className="flex items-center justify-between">
                        <Label className="text-[10px] font-bold text-sage-500 uppercase tracking-wider">Glow Intensity</Label>
                        <span className="text-[10px] font-mono text-sage-400">{Math.round((profile.glowIntensity || 0.5) * 100)}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="1" 
                        step="0.01" 
                        value={profile.glowIntensity || 0.5} 
                        onChange={(e) => onUpdateProfile({ glowIntensity: parseFloat(e.target.value) })}
                        className="w-full h-1.5 bg-sage-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-sage-500"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Settings */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-sage-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              Profile
            </h3>
            <div className="space-y-2">
              <Label className="text-sage-700 dark:text-sage-300 font-bold text-xs uppercase tracking-wider">Current Streak</Label>
              <div className="flex gap-2">
                <Input 
                  type="number" 
                  value={profile.streak}
                  onChange={(e) => onUpdateProfile({ streak: parseInt(e.target.value) || 0 })}
                  className="bg-white/50 dark:bg-white/5 border-sage-100 dark:border-white/10 rounded-xl h-12 dark:text-sage-100"
                />
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={handleResetStreak}
                  className="h-12 w-12 rounded-xl border-sage-100 dark:border-white/10 text-sage-400 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Energy Settings */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-sage-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <Zap className="w-3 h-3" />
              Energy Cycle
            </h3>
            
            <Button 
              variant="outline" 
              className="w-full h-12 rounded-xl gap-2 border-sage-100 dark:border-white/10 text-sage-600 dark:text-sage-400 hover:bg-sage-50 dark:hover:bg-white/5"
              onClick={handleResetEnergy}
            >
              <RotateCcw className="w-4 h-4" />
              Reset Energy to Default
            </Button>
          </div>

          {/* Data Management */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-sage-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <Trash2 className="w-3 h-3" />
              Data Management
            </h3>
            <Button 
              variant="destructive" 
              className="w-full h-12 rounded-xl gap-2 shadow-lg shadow-red-100"
              onClick={handleClearAllTasks}
            >
              <Trash2 className="w-4 h-4" />
              Clear All Tasks
            </Button>
          </div>

          <div className="pt-4 border-t border-sage-100 dark:border-white/10">
            <p className="text-[10px] text-sage-400 text-center italic">
              "Rest is not idleness, and to lie sometimes on the grass under trees on a summer's day, listening to the murmur of the water, or watching the clouds float across the sky, is by no means a waste of time."
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
