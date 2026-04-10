import React, { useRef, useState } from 'react';
import { Button } from './ui/button';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Slider } from './ui/slider';
import { Zap, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DetailedEnergyDialogProps {
  isOpen: boolean;
  onClose: () => void;
  energyLevels: number[];
}

export function DetailedEnergyDialog({ isOpen, onClose, energyLevels }: DetailedEnergyDialogProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollValue, setScrollValue] = useState([0]);
  const [isDragging, setIsDragging] = useState(false);

  const data = energyLevels.map((level, hour) => ({
    hour: `${hour}:00`,
    level,
  }));

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Dialog Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-5xl h-[85vh] bg-white dark:bg-zinc-950 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border border-white/20 dark:border-white/10"
          >
            {/* Header */}
            <div className="p-6 sm:p-8 flex items-center justify-between border-b border-sage-100 dark:border-white/5 bg-white/50 dark:bg-black/50 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif italic dark:text-sage-100">Energy Cycle Analysis</h2>
                  <p className="text-sage-500 dark:text-sage-400 text-xs font-medium">Detailed 24-hour metabolic rhythm tracking</p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onClose}
                className="rounded-full w-10 h-10 hover:bg-sage-50 dark:hover:bg-white/10"
              >
                <Maximize2 className="w-5 h-5 text-sage-400 rotate-45" />
              </Button>
            </div>

            {/* Graph Area */}
            <div className="flex-1 relative flex flex-col p-4 sm:p-8 min-h-0 bg-gradient-to-b from-transparent to-sage-50/10 dark:to-white/5">
              <div 
                ref={scrollContainerRef}
                onScroll={() => {
                  if (scrollContainerRef.current && !isDragging) {
                    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
                    const maxScroll = scrollWidth - clientWidth;
                    if (maxScroll > 0) {
                      setScrollValue([(scrollLeft / maxScroll) * 100]);
                    }
                  }
                }}
                className="flex-1 w-full overflow-x-auto no-scrollbar relative rounded-[2rem] bg-white/50 dark:bg-black/50 border border-sage-100 dark:border-white/10 shadow-sm"
              >
                <div className="h-full" style={{ width: '2400px', minHeight: '400px' }}>
                  <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                    <AreaChart data={data} margin={{ top: 40, right: 80, left: 40, bottom: 40 }}>
                      <defs>
                        <linearGradient id="colorEnergyFullScreen" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b9d77" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#8b9d77" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid 
                        strokeDasharray="4 4" 
                        vertical={true} 
                        stroke="currentColor" 
                        className="text-sage-200 dark:text-sage-800" 
                        strokeOpacity={0.15} 
                      />
                      <XAxis 
                        dataKey="hour" 
                        stroke="currentColor"
                        className="text-sage-400 dark:text-sage-500 text-xs font-bold"
                        tick={{ dy: 15 }}
                        axisLine={false}
                        tickLine={false}
                        interval={0}
                      />
                      <YAxis 
                        domain={[0, 100]} 
                        stroke="currentColor"
                        className="text-sage-400 dark:text-sage-500 text-xs font-bold"
                        tick={{ dx: -15 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-white/95 dark:bg-black/95 backdrop-blur-2xl p-5 border border-sage-200 dark:border-sage-800 rounded-2xl shadow-2xl scale-110">
                                <p className="text-[10px] font-bold text-sage-500 uppercase tracking-[0.2em] mb-1">{payload[0].payload.hour}</p>
                                <div className="flex items-baseline gap-2">
                                  <span className="text-3xl font-serif italic text-sage-900 dark:text-sage-100">{payload[0].value}</span>
                                  <span className="text-[10px] font-bold text-sage-400">% Energy</span>
                                </div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="level" 
                        stroke="#8b9d77" 
                        fillOpacity={1} 
                        fill="url(#colorEnergyFullScreen)" 
                        strokeWidth={4}
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="mt-8 max-w-xl mx-auto w-full space-y-4">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold text-sage-400 uppercase tracking-[0.2em]">Timeline Navigation</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-sage-500 bg-sage-50 dark:bg-white/5 px-2 py-0.5 rounded-full">{Math.round(scrollValue[0])}%</span>
                </div>
                <Slider 
                  value={scrollValue}
                  onValueChange={(value) => {
                    setScrollValue(value);
                    if (scrollContainerRef.current) {
                      const { scrollWidth, clientWidth } = scrollContainerRef.current;
                      const maxScroll = scrollWidth - clientWidth;
                      scrollContainerRef.current.scrollLeft = (value[0] / 100) * maxScroll;
                    }
                  }}
                  onPointerDown={() => setIsDragging(true)}
                  onPointerUp={() => setIsDragging(false)}
                  max={100}
                  step={0.1}
                  className="accent-sage-500"
                />
                <div className="flex justify-center pt-2">
                  <Button 
                    onClick={onClose}
                    className="rounded-xl bg-sage-900 dark:bg-sage-100 text-white dark:text-sage-900 hover:opacity-90 px-10 h-12 font-bold text-sm shadow-lg"
                  >
                    Close Analysis
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
