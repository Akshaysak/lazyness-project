import { useState, useEffect } from 'react';
import { Task, SubTask } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Zap, MapPin, Clock, ChevronDown, ChevronUp, Trash2, Sparkles, Brain, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { breakDownTask } from '../services/gemini';

import { generateEnergySavingStrategy } from '../services/gemini';

interface TaskCardProps {
  key?: string;
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
}

/**
 * TaskCard Component
 * 
 * Displays a single task with its energy requirements, location, and subtasks.
 * Includes AI-powered subtask breakdown functionality.
 */
export function TaskCard({ task, onToggle, onDelete, onUpdateTask }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isBreakingDown, setIsBreakingDown] = useState(false);

  // Calculate task progress based on subtasks or overall completion
  const completedSubtasks = task.subTasks.filter(s => s.completed).length;
  const progress = task.subTasks.length > 0 
    ? (completedSubtasks / task.subTasks.length) * 100 
    : (task.completed ? 100 : 0);

  /**
   * Uses AI to break a complex task into smaller, manageable subtasks.
   */
  const handleBreakDown = async () => {
    setIsBreakingDown(true);
    try {
      const result = await breakDownTask(task.title);
      const newSubtasks = result.subtasks.map((s: any, i: number) => ({
        id: `${task.id}-sub-${i}`,
        title: s.title,
        completed: false
      }));
      
      onUpdateTask(task.id, { 
        subTasks: newSubtasks, 
        lazyStrategy: result.strategy 
      });
      
      setIsExpanded(true);
    } catch (error) {
      console.error("Failed to break down task:", error);
    } finally {
      setIsBreakingDown(false);
    }
  };

  /**
   * Toggles the completion status of a specific subtask.
   */
  const toggleSubtask = (subId: string) => {
    const subtask = task.subTasks.find(s => s.id === subId);
    if (subtask && !subtask.completed) {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.85 },
        colors: ['#ef4444', '#f59e0b', '#3b82f6'],
        scalar: 0.7,
        zIndex: 100
      });
    }

    const newSubtasks = task.subTasks.map(s => 
      s.id === subId ? { ...s, completed: !s.completed } : s
    );
    onUpdateTask(task.id, { subTasks: newSubtasks });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
    >
      <Card className={`overflow-hidden transition-all duration-500 border-none glass-card ${task.completed ? 'opacity-50 grayscale' : 'hover:shadow-2xl hover:-translate-y-1'}`}>
        <CardHeader className="p-4 sm:p-5 pb-2">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-4 flex-1 w-full">
              <div className="relative shrink-0">
                <motion.button 
                  whileTap={{ scale: 0.8 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => onToggle(task.id)}
                  className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                    task.completed 
                      ? 'bg-sage-500 border-sage-500 text-white shadow-lg shadow-sage-200 dark:shadow-black/50' 
                      : 'border-sage-200 dark:border-sage-800 bg-white/50 dark:bg-black/50 hover:border-sage-400 dark:hover:border-sage-600'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {task.completed ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 45 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <Check className="w-5 h-5 stroke-[3]" />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.button>

                {/* Celebration Particles */}
                <AnimatePresence>
                  {task.completed && (
                    <>
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, x: 0, y: 0 }}
                          animate={{ 
                            scale: [0, 1, 0],
                            x: (i % 2 === 0 ? 1 : -1) * (Math.random() * 40 + 20),
                            y: (Math.random() * -60 - 20),
                            rotate: Math.random() * 360
                          }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-sage-400 pointer-events-none"
                        />
                      ))}
                    </>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex-1">
                <div className="relative inline-block">
                  <CardTitle className={`text-xl font-serif italic tracking-tight transition-colors duration-500 ${task.completed ? 'text-sage-400 dark:text-sage-600' : 'text-sage-900 dark:text-sage-100'}`}>
                    {task.title}
                  </CardTitle>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: task.completed ? '100%' : 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute top-1/2 left-0 h-[2px] bg-sage-300 pointer-events-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="secondary" className="bg-yellow-100/50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-none text-[10px] px-2 py-0.5 flex items-center gap-1 font-bold">
                    <Zap className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    {task.energyRequired} Energy
                  </Badge>
                  <Badge variant="secondary" className="bg-sage-100/50 dark:bg-sage-900/30 text-sage-700 dark:text-sage-400 border-none text-[10px] px-2 py-0.5 flex items-center gap-1 font-bold">
                    <MapPin className="w-3 h-3" />
                    {task.location}
                  </Badge>
                  {task.deadline && (
                    <Badge variant="secondary" className="bg-orange-100/50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-none text-[10px] px-2 py-0.5 flex items-center gap-1 font-bold">
                      <Clock className="w-3 h-3" />
                      {new Date(task.deadline).toLocaleDateString()}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 self-end sm:self-auto">
              <Button variant="ghost" size="icon" onClick={() => onDelete(task.id)} className="text-sage-300 dark:text-sage-600 hover:text-red-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full">
                <Trash2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setIsExpanded(!isExpanded)} className="text-sage-400 dark:text-sage-500 hover:bg-sage-50 dark:hover:bg-white/10 rounded-full">
                {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-5 pt-0">
          <div className="mt-3">
            <Progress value={progress} className="h-1.5 bg-sage-100 dark:bg-white/5" />
          </div>
          
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-6 space-y-4">
                  {task.subTasks.length > 0 ? (
                    <div className="grid gap-2">
                      {task.subTasks.map(sub => (
                        <motion.div 
                          key={sub.id} 
                          initial={{ x: -10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="flex items-center gap-3 text-sm bg-white/30 dark:bg-black/30 p-2 rounded-xl border border-white/50 dark:border-white/10"
                        >
                          <motion.button 
                            whileTap={{ scale: 0.8 }}
                            onClick={() => toggleSubtask(sub.id)}
                            className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${
                              sub.completed ? 'bg-sage-400 border-sage-400 text-white' : 'border-sage-200 dark:border-sage-800 bg-white/50 dark:bg-black/50'
                            }`}
                          >
                            <AnimatePresence mode="wait">
                              {sub.completed ? (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                >
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                </motion.div>
                              ) : null}
                            </AnimatePresence>
                          </motion.button>
                          <div className="relative">
                            <span className={`transition-colors duration-500 ${sub.completed ? 'text-sage-400 dark:text-sage-600' : 'text-sage-700 dark:text-sage-300 font-medium'}`}>
                              {sub.title}
                            </span>
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: sub.completed ? '100%' : 0 }}
                              transition={{ duration: 0.3 }}
                              className="absolute top-1/2 left-0 h-[1px] bg-sage-300 dark:bg-sage-700 pointer-events-none"
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-xs gap-2 rounded-full border-sage-200 dark:border-sage-800 text-sage-600 dark:text-sage-400 hover:bg-sage-50 dark:hover:bg-sage-900/50 hover:border-sage-300 dark:hover:border-sage-700 transition-all px-6 py-5" 
                        onClick={handleBreakDown}
                        disabled={isBreakingDown}
                      >
                        {isBreakingDown ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          >
                            <Sparkles className="w-4 h-4" />
                          </motion.div>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-purple-400" />
                            AI: Break into tiny steps
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}

