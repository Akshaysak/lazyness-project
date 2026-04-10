import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { DetailedEnergyDialog } from './DetailedEnergyDialog';
import { Maximize2 } from 'lucide-react';

interface EnergyChartProps {
  energyLevels: number[];
  onUpdate: (levels: number[]) => void;
}

export function EnergyChart({ energyLevels, onUpdate }: EnergyChartProps) {
  const [isDetailedOpen, setIsDetailedOpen] = useState(false);
  const data = energyLevels.map((level, hour) => ({
    hour: `${hour}:00`,
    level,
  }));

  const currentHour = new Date().getHours();

  return (
    <>
      <Card 
        className="glass-card border-none overflow-hidden cursor-pointer group/chart select-none"
        onDoubleClick={() => setIsDetailedOpen(true)}
        title="Double click for detailed view"
      >
        <CardHeader className="p-6 pb-0">
          <CardTitle className="text-lg font-serif italic flex items-center justify-between dark:text-sage-100">
            <div className="flex items-center gap-2">
              Energy Cycle
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDetailedOpen(true);
                }}
                className="p-1.5 rounded-lg bg-sage-100 dark:bg-white/10 hover:bg-sage-200 dark:hover:bg-white/20 transition-colors"
                title="Expand view"
              >
                <Maximize2 className="w-3 h-3 text-sage-600 dark:text-sage-400" />
              </button>
            </div>
            <span className="text-xs font-sans font-bold text-sage-500 dark:text-sage-400 uppercase tracking-wider">
              Now: {energyLevels[currentHour]}%
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 h-[180px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b9d77" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#8b9d77" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-sage-200 dark:text-sage-800" strokeOpacity={0.5} />
            <XAxis 
              dataKey="hour" 
              hide 
            />
            <YAxis hide domain={[0, 100]} />
            <Tooltip 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white/80 dark:bg-black/80 backdrop-blur-md p-3 border border-sage-100 dark:border-sage-800 rounded-2xl shadow-xl text-xs font-bold text-sage-800 dark:text-sage-200">
                      {payload[0].payload.hour} • {payload[0].value}% Energy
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
              fill="url(#colorEnergy)" 
              strokeWidth={3}
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>

    <DetailedEnergyDialog 
      isOpen={isDetailedOpen}
      onClose={() => setIsDetailedOpen(false)}
      energyLevels={energyLevels}
    />
  </>
);
}
