import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Zap, Brain } from 'lucide-react';
import { Task, Location } from '../types';

interface AddTaskDialogProps {
  onAdd: (task: Omit<Task, 'id' | 'completed' | 'subTasks' | 'createdAt'>) => void;
}

export function AddTaskDialog({ onAdd }: AddTaskDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [energy, setEnergy] = useState(3);
  const [difficulty, setDifficulty] = useState(3);
  const [location, setLocation] = useState<Location>('any');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    onAdd({
      title,
      energyRequired: energy,
      difficulty,
      location,
      deadline: deadline || undefined,
    });
    setTitle('');
    setEnergy(3);
    setDifficulty(3);
    setLocation('any');
    setDeadline('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="rounded-2xl w-14 h-14 shadow-[0_0_25px_rgba(109,139,90,0.4)] dark:shadow-[0_0_30px_rgba(109,139,90,0.3)] bg-sage-500 hover:bg-sage-600 text-white border-none flex items-center justify-center transition-all hover:shadow-[0_0_40px_rgba(109,139,90,0.6)] dark:hover:shadow-[0_0_45px_rgba(109,139,90,0.5)]"
          >
            <Plus className="w-8 h-8" />
          </motion.button>
        }
      />
      <DialogContent className="w-[95vw] sm:max-w-[425px] bg-white/40 dark:bg-black/40 backdrop-blur-3xl border border-white/20 dark:border-white/10 shadow-2xl rounded-3xl p-6 sm:p-8">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif italic text-sage-900 dark:text-sage-100">Add a new task</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sage-600 dark:text-sage-400 font-bold text-xs uppercase tracking-widest">What needs doing?</Label>
            <Input 
              id="title" 
              placeholder="e.g. Wash the dishes (eventually)" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-sage-50/50 dark:bg-white/5 border-sage-100 dark:border-white/10 focus:border-sage-300 dark:focus:border-sage-700 focus:ring-sage-300 dark:focus:ring-sage-700 rounded-xl h-12 dark:text-sage-100"
              required
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-sage-600 dark:text-sage-400 font-bold text-xs uppercase tracking-widest">
                <Zap className="w-4 h-4 text-yellow-500" />
                Energy Required ({energy})
              </Label>
            </div>
            <div className="relative pt-2">
              <input 
                type="range" 
                min="1" 
                max="5" 
                step="1" 
                value={energy} 
                onChange={(e) => setEnergy(parseInt(e.target.value))}
                className="w-full h-2 bg-sage-100 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-sage-500"
              />
              <div className="flex justify-between mt-2 px-1">
                {[1, 2, 3, 4, 5].map((val) => (
                  <span key={val} className={`text-[10px] font-bold transition-colors ${energy === val ? 'text-sage-600 dark:text-sage-300' : 'text-sage-300 dark:text-sage-700'}`}>
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-sage-600 dark:text-sage-400 font-bold text-xs uppercase tracking-widest">
                <Brain className="w-4 h-4 text-purple-400" />
                Difficulty ({difficulty})
              </Label>
            </div>
            <div className="relative pt-2">
              <input 
                type="range" 
                min="1" 
                max="5" 
                step="1" 
                value={difficulty} 
                onChange={(e) => setDifficulty(parseInt(e.target.value))}
                className="w-full h-2 bg-sage-100 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
              <div className="flex justify-between mt-2 px-1">
                {[1, 2, 3, 4, 5].map((val) => (
                  <span key={val} className={`text-[10px] font-bold transition-colors ${difficulty === val ? 'text-purple-500 dark:text-purple-300' : 'text-sage-300 dark:text-sage-700'}`}>
                    {val}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sage-600 dark:text-sage-400 font-bold text-xs uppercase tracking-widest">Location</Label>
              <Select value={location} onValueChange={(v: Location) => setLocation(v)}>
                <SelectTrigger className="bg-sage-50/50 dark:bg-white/5 border-sage-100 dark:border-white/10 rounded-xl h-12 dark:text-sage-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-sage-900 border-sage-100 dark:border-sage-800 rounded-xl">
                  <SelectItem value="any">Anywhere</SelectItem>
                  <SelectItem value="home">At Home</SelectItem>
                  <SelectItem value="library">Library</SelectItem>
                  <SelectItem value="campus">On Campus</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sage-600 dark:text-sage-400 font-bold text-xs uppercase tracking-widest">Deadline</Label>
              <Input 
                type="date" 
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="bg-sage-50/50 dark:bg-white/5 border-sage-100 dark:border-white/10 rounded-xl h-12 dark:text-sage-100"
              />
            </div>
          </div>

          <Button type="submit" className="w-full h-14 bg-sage-500 hover:bg-sage-600 text-white rounded-2xl shadow-lg shadow-sage-100 font-bold text-lg">
            Add to lazy-list
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
