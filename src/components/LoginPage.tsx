import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Zap, Sparkles, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onLogin: (name: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [name, setName] = useState('');
  
  // Parallax effect for mouse movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const dx = useSpring(mouseX, springConfig);
  const dy = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth - 0.5) * 40);
    mouseY.set((clientY / innerHeight - 0.5) * 40);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name.trim());
    }
  };

  return (
    <div 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#fafaf9] dark:bg-[#0c0c0c] transition-colors duration-700"
      onMouseMove={handleMouseMove}
    >
      {/* Abstract Floating Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ x: dx, y: dy }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-sage-200/40 dark:bg-sage-900/20 blur-[120px]"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          style={{ x: useTransform(dx, (v) => v * -1.2), y: useTransform(dy, (v) => v * -1.2) }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-orange-200/30 dark:bg-orange-900/10 blur-[100px]"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -15, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          style={{ x: useTransform(dx, (v) => v * 0.8), y: useTransform(dy, (v) => v * 0.8) }}
          className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-blue-200/20 dark:bg-blue-900/10 blur-[80px]"
          animate={{
            scale: [1, 1.3, 1],
            y: [0, 30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Content Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md p-8 mx-4"
      >
        <div className="bg-white/60 dark:bg-black/40 backdrop-blur-3xl border border-white/40 dark:border-white/10 rounded-[3rem] p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-2xl text-center">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-20 h-20 bg-sage-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-sage-500/20"
          >
            <Zap className="w-10 h-10 text-white fill-white" />
          </motion.div>

          <h1 className="text-4xl font-serif font-bold text-sage-900 dark:text-white mb-3">LazyFlow</h1>
          <p className="text-sage-500 dark:text-sage-400 text-sm font-medium mb-10 tracking-wide uppercase">
            Master your metabolic rhythm
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 text-left">
              <label className="text-[10px] font-bold text-sage-400 uppercase tracking-widest ml-4">What should we call you?</label>
              <Input 
                type="text"
                placeholder="Enter your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-14 rounded-2xl bg-white/50 dark:bg-white/5 border-sage-100 dark:border-white/10 focus:ring-sage-500 focus:border-sage-500 text-lg px-6"
                required
              />
            </div>

            <Button 
              type="submit"
              className="w-full h-14 rounded-2xl bg-sage-900 dark:bg-sage-100 text-white dark:text-sage-900 hover:opacity-90 transition-all font-bold text-lg flex items-center justify-center gap-3 group shadow-xl shadow-sage-900/10 dark:shadow-white/5"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <div className="flex items-center justify-center gap-2 text-sage-400 text-[10px] font-bold uppercase tracking-widest pt-4">
              <Sparkles className="w-3 h-3" />
              Your data stays local
            </div>
          </form>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-10 text-sage-400 dark:text-sage-500 text-[11px] italic px-10 leading-relaxed"
        >
          "The secret of getting ahead is getting started. The secret of getting started is breaking your complex overwhelming tasks into small manageable tasks."
        </motion.p>
      </motion.div>
    </div>
  );
}
