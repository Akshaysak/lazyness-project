import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Brain, Sparkles, Wand2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateEnergySavingStrategy } from '../services/gemini';
import { Task } from '../types';

interface LazyStrategyCardProps {
  recommendedTask: Task | null;
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
}

export function LazyStrategyCard({ recommendedTask, onUpdateTask }: LazyStrategyCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleGetStrategy = async () => {
    if (!recommendedTask) return;
    setIsLoading(true);
    const result = await generateEnergySavingStrategy(recommendedTask.title);
    onUpdateTask(recommendedTask.id, { lazyStrategy: result });
    setIsLoading(false);
  };

  return (
    <Card className="glass-card border-none overflow-hidden bg-gradient-to-br from-white/40 to-sage-50/20 dark:from-black/40 dark:to-sage-900/20">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="text-lg font-serif italic flex items-center gap-2 dark:text-sage-100">
          <Brain className="w-5 h-5 text-sage-600 dark:text-sage-400" />
          Lazy Strategy Consultant
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 pt-0 space-y-4">
        <AnimatePresence mode="wait">
          {recommendedTask ? (
            <motion.div
              key={recommendedTask.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="text-sm text-sage-600 dark:text-sage-400">
                Current Focus: <span className="font-bold text-sage-900 dark:text-sage-100">"{recommendedTask.title}"</span>
              </div>
              
              {recommendedTask.lazyStrategy ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-2xl border border-yellow-100 dark:border-yellow-900/50 relative overflow-hidden"
                >
                  <Sparkles className="absolute -top-2 -right-2 w-12 h-12 text-yellow-200 dark:text-yellow-700 opacity-50" />
                  <p className="text-sm text-yellow-900 dark:text-yellow-200 italic leading-relaxed relative z-10">
                    "{recommendedTask.lazyStrategy}"
                  </p>
                </motion.div>
              ) : (
                <Button
                  onClick={handleGetStrategy}
                  disabled={isLoading}
                  className="w-full bg-sage-600 hover:bg-sage-700 dark:bg-sage-500 dark:hover:bg-sage-600 text-white rounded-xl h-12 gap-2 shadow-lg shadow-sage-200 dark:shadow-black/50"
                >
                  {isLoading ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                      <Wand2 className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4" />
                      Generate Lazy Strategy
                    </>
                  )}
                </Button>
              )}
            </motion.div>
          ) : (
            <div className="text-center py-4 text-sage-400 text-sm italic">
              Add a task to get a lazy strategy
            </div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
