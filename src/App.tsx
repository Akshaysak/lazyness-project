import { useState, useMemo, useEffect } from 'react';
import { useTasks } from './hooks/useTasks';
import { useProfile } from './hooks/useProfile';
import { getRecommendedTask } from './lib/lazy-engine';
import { MeshBackground } from './components/MeshBackground';
import { TaskCard } from './components/TaskCard';
import { EnergyChart } from './components/EnergyChart';
import { LazyStrategyCard } from './components/LazyStrategyCard';
import { AddTaskDialog } from './components/AddTaskDialog';
import { SettingsDialog } from './components/SettingsDialog';
import { LoginPage } from './components/LoginPage';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import { Button } from './components/ui/button';
import { Coffee, Sparkles, Trophy, Zap, Moon, Sun, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { APP_NAME, APP_TAGLINE, QUOTES } from './constants';

export default function App() {
  const { 
    tasks, 
    pendingTasks, 
    completedTasks, 
    addTask, 
    toggleTask, 
    deleteTask, 
    updateTask,
    clearTasks
  } = useTasks();

  const { 
    profile, 
    isLoggedIn,
    login,
    logout,
    incrementStreak, 
    updateEnergyLevels,
    updateProfile
  } = useProfile();

  const [activeTab, setActiveTab] = useState('focus');

  const recommendedTask = useMemo(() => 
    getRecommendedTask(tasks, profile), 
    [tasks, profile]
  );

  const completionRate = tasks.length > 0 
    ? (completedTasks.length / tasks.length) * 100 
    : 0;

  const randomQuote = useMemo(() => 
    QUOTES[Math.floor(Math.random() * QUOTES.length)], 
    []
  );

  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') || 
             localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    if (profile.theme) {
      document.documentElement.setAttribute('data-theme', profile.theme);
    }
  }, [profile.theme]);

  const handleToggleTask = (id: string) => {
    toggleTask(id, () => {
      incrementStreak();
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.9 },
        colors: ['#ef4444', '#f59e0b', '#3b82f6', '#8b9d77', '#3a5a40'],
        disableForReducedMotion: true
      });
    });
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={login} />;
  }

  return (
    <div className="min-h-screen text-lazy-text font-sans selection:bg-sage-200 relative transition-colors duration-500">
      <MeshBackground isDark={isDark} theme={profile.theme} intensity={profile.glowIntensity} />
      
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-white/20 dark:border-white/5 bg-white/30 dark:bg-black/40 backdrop-blur-2xl transition-colors duration-500">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sage-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sage-200/50 dark:shadow-black/60 rotate-3">
              <Zap className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold tracking-tight leading-none text-sage-900 dark:text-sage-50">{APP_NAME}</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-sage-600 dark:text-sage-400 font-bold mt-1">{APP_TAGLINE}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDark(!isDark)}
              className="rounded-full w-10 h-10 text-sage-600 dark:text-sage-300 hover:bg-sage-100 dark:hover:bg-white/10"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            <div className="hidden sm:flex items-center gap-1.5 bg-sage-50 dark:bg-white/5 px-4 py-1.5 rounded-full border border-sage-100 dark:border-white/10 shadow-sm">
              <Trophy className="w-4 h-4 text-sage-600 dark:text-sage-400" />
              <span className="text-sm font-bold text-sage-800 dark:text-sage-100">{profile.streak} day streak</span>
            </div>
            
            <SettingsDialog 
              profile={profile} 
              onUpdateProfile={updateProfile} 
              onClearTasks={clearTasks} 
            />

            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              className="rounded-full w-10 h-10 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl space-y-10 pb-32">
        {/* Hero Section */}
        <section className="text-center space-y-2">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-serif italic text-sage-900 dark:text-sage-50"
          >
            "{randomQuote}"
          </motion.h2>
          <p className="text-sage-600 dark:text-sage-400 font-medium">What's the absolute minimum we can do today?</p>
        </section>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-8">
            {/* Top Widgets Row for Laptop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LazyStrategyCard 
                recommendedTask={recommendedTask} 
                onUpdateTask={updateTask}
              />
              
              <Card className="glass-card border-none overflow-hidden h-full bg-gradient-to-br from-white/40 to-sage-50/20 dark:from-black/40 dark:to-sage-900/20">
                <CardHeader className="p-6 pb-2">
                  <CardTitle className="text-lg font-serif italic dark:text-sage-100">Lazy Stats</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-sage-600 dark:text-sage-400">Daily Goal</span>
                      <span className="text-sage-900 dark:text-sage-100 font-bold">{completedTasks.length}/{tasks.length}</span>
                    </div>
                    <Progress value={completionRate} className="h-2 bg-sage-100 dark:bg-white/5" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-sage-50/50 dark:bg-white/5 p-4 rounded-2xl border border-sage-100 dark:border-white/10">
                      <div className="text-2xl font-bold text-sage-900 dark:text-sage-100">{profile.streak}</div>
                      <div className="text-[10px] uppercase tracking-wider text-sage-500 dark:text-sage-400 font-bold">Streak</div>
                    </div>
                    <div className="bg-sage-50/50 dark:bg-white/5 p-4 rounded-2xl border border-sage-100 dark:border-white/10">
                      <div className="text-2xl font-bold text-sage-900 dark:text-sage-100">{completedTasks.length}</div>
                      <div className="text-[10px] uppercase tracking-wider text-sage-500 dark:text-sage-400 font-bold">Wins</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Focus Mode / Recommendation */}
            <AnimatePresence mode="wait">
              {recommendedTask ? (
                <motion.div
                  key="recommendation"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                >
                  <Card className="border-none shadow-2xl bg-gradient-to-br from-sage-500/80 to-sage-600/80 backdrop-blur-2xl text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                      <Sparkles className="w-32 h-32" />
                    </div>
                    <CardHeader className="p-6 pb-2">
                      <div className="flex items-center gap-2 text-sage-100 font-bold text-xs uppercase tracking-widest mb-1">
                        <Sparkles className="w-4 h-4" />
                        Optimal Lazy Move
                      </div>
                      <CardTitle className="text-3xl font-serif italic">Your next small win...</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-1 border border-white/20">
                        <TaskCard 
                          task={recommendedTask} 
                          onToggle={(id) => toggleTask(id, incrementStreak)} 
                          onDelete={deleteTask}
                          onUpdateTask={updateTask}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <Card className="glass-card border-dashed border-2 border-sage-200 flex flex-col items-center justify-center py-12 text-center">
                  <Coffee className="w-12 h-12 text-sage-300 mb-4" />
                  <h3 className="text-xl font-serif text-sage-800 italic">Nap time?</h3>
                  <p className="text-sm text-sage-500 max-w-[200px] mt-2">You've cleared your lazy-list. Time to hang out like a sloth.</p>
                </Card>
              )}
            </AnimatePresence>

            {/* Task Management Tabs */}
            <Tabs defaultValue="focus" className="w-full" onValueChange={setActiveTab}>
              <div className="flex items-center justify-between mb-6">
                <TabsList className="bg-sage-100/50 p-1 rounded-xl">
                  <TabsTrigger value="focus" className="rounded-lg px-6 data-active:bg-white data-active:shadow-sm">
                    Focus
                  </TabsTrigger>
                  <TabsTrigger value="all" className="rounded-lg px-6 data-active:bg-white data-active:shadow-sm">
                    All
                  </TabsTrigger>
                </TabsList>
                <Badge variant="outline" className="border-sage-200 text-sage-600 bg-white/50">
                  {pendingTasks.length} pending
                </Badge>
              </div>

              <TabsContent value="focus" className="space-y-4">
                <div className="grid gap-4">
                  <AnimatePresence mode="popLayout">
                    {pendingTasks.slice(0, 5).map(task => (
                      <TaskCard 
                        key={task.id} 
                        task={task} 
                        onToggle={handleToggleTask} 
                        onDelete={deleteTask}
                        onUpdateTask={updateTask}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </TabsContent>

              <TabsContent value="all" className="space-y-4">
                <div className="space-y-8">
                  {/* Pending Section */}
                  <section>
                    <h3 className="text-xs font-bold text-sage-400 dark:text-sage-300 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-sage-400 dark:bg-sage-300" />
                      Pending
                    </h3>
                    <div className="grid gap-4">
                      <AnimatePresence mode="popLayout">
                        {pendingTasks.map(task => (
                          <TaskCard 
                            key={task.id} 
                            task={task} 
                            onToggle={handleToggleTask} 
                            onDelete={deleteTask}
                            onUpdateTask={updateTask}
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  </section>
                  
                  {/* Completed Section */}
                  {completedTasks.length > 0 && (
                    <section>
                      <h3 className="text-xs font-bold text-sage-400 dark:text-sage-300 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-sage-400 dark:bg-sage-300" />
                        Done & Dusted
                      </h3>
                      <div className="grid gap-4 opacity-60">
                        <AnimatePresence mode="popLayout">
                          {completedTasks.map(task => (
                            <TaskCard 
                              key={task.id} 
                              task={task} 
                              onToggle={handleToggleTask} 
                              onDelete={deleteTask}
                              onUpdateTask={updateTask}
                            />
                          ))}
                        </AnimatePresence>
                      </div>
                    </section>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-6">
            <EnergyChart 
              energyLevels={profile.energyLevels} 
              onUpdate={updateEnergyLevels} 
            />
            
            <div className="pt-2">
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-2xl border border-yellow-100 dark:border-yellow-900/30 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                <p className="text-xs text-yellow-800 dark:text-yellow-200 leading-relaxed italic">
                  "You're doing great. Remember, even a slow sloth gets to the top of the tree eventually."
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50">
        <AddTaskDialog onAdd={addTask} />
      </div>
    </div>
  );
}
