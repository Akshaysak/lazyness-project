import { motion } from 'motion/react';
import { Theme } from '../types';

export function MeshBackground({ isDark, theme = 'sage', intensity = 0.5 }: { isDark?: boolean; theme?: Theme; intensity?: number }) {
  const getThemeColors = () => {
    switch (theme) {
      case 'midnight':
        return {
          primary: isDark ? 'bg-blue-500' : 'bg-blue-200',
          accent1: isDark ? 'bg-indigo-900' : 'bg-indigo-100',
          accent2: isDark ? 'bg-blue-900' : 'bg-blue-100',
        };
      case 'sunset':
        return {
          primary: isDark ? 'bg-orange-500' : 'bg-orange-200',
          accent1: isDark ? 'bg-red-900' : 'bg-red-100',
          accent2: isDark ? 'bg-orange-900' : 'bg-orange-100',
        };
      case 'ocean':
        return {
          primary: isDark ? 'bg-teal-500' : 'bg-teal-200',
          accent1: isDark ? 'bg-cyan-900' : 'bg-cyan-100',
          accent2: isDark ? 'bg-teal-900' : 'bg-teal-100',
        };
      case 'lavender':
        return {
          primary: isDark ? 'bg-purple-500' : 'bg-purple-200',
          accent1: isDark ? 'bg-violet-900' : 'bg-violet-100',
          accent2: isDark ? 'bg-purple-900' : 'bg-purple-100',
        };
      default: // sage
        return {
          primary: isDark ? 'bg-sage-500' : 'bg-sage-200',
          accent1: isDark ? 'bg-emerald-900' : 'bg-emerald-100',
          accent2: isDark ? 'bg-purple-900' : 'bg-purple-100',
        };
    }
  };

  const colors = getThemeColors();
  const opacityBase = intensity;

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none z-[-1] transition-colors duration-700 ${isDark ? 'bg-[#020202]' : 'bg-[#fcfcfc]'}`}>
      {/* Noise Overlay - slightly more visible for texture */}
      <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay z-10" style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }} />
      
      {/* Swapsmore-style Grid - Sharper and more defined */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(109,139,90,0.1)'} 1px, transparent 1px),
            linear-gradient(to bottom, ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(109,139,90,0.1)'} 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at 50% 40%, black, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 40%, black, transparent 80%)'
        }}
      />

      {/* Primary Spotlight Glow - Centered and vibrant */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [opacityBase * 0.8, opacityBase, opacityBase * 0.8],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute top-[10%] left-[10%] w-[80%] h-[60%] blur-[160px] rounded-full transition-colors duration-700 ${colors.primary} mix-blend-screen dark:mix-blend-plus-lighter`}
        style={{ opacity: opacityBase }}
      />

      {/* Accent Glow 1 */}
      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, 50, 0],
          opacity: [opacityBase * 0.3, opacityBase * 0.5, opacityBase * 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute top-[-20%] right-[-10%] w-[50%] h-[50%] blur-[140px] rounded-full transition-colors duration-700 ${colors.accent1} mix-blend-screen dark:mix-blend-plus-lighter`}
        style={{ opacity: opacityBase * 0.5 }}
      />

      {/* Accent Glow 2 */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -40, 0],
          opacity: [opacityBase * 0.2, opacityBase * 0.4, opacityBase * 0.2],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute bottom-[-10%] left-[-5%] w-[45%] h-[45%] blur-[120px] rounded-full transition-colors duration-700 ${colors.accent2} mix-blend-screen dark:mix-blend-plus-lighter`}
        style={{ opacity: opacityBase * 0.4 }}
      />

      {/* Bottom Vignette */}
      <div className={`absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t ${isDark ? 'from-[#020202] to-transparent' : 'from-[#fcfcfc] to-transparent'} z-5`} />
    </div>
  );
}
