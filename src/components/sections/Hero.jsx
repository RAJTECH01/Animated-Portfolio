import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';

export default function Hero({ isActive }) {
  const scrolltoIndex = (index) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollTarget = (index / 9) * docHeight; // 10 sections total (0 to 9)
    window.scrollTo({
      top: scrollTarget,
      behavior: 'smooth',
    });
  };

  return (
    <div className="h-screen flex flex-col justify-between items-center px-6 py-12 relative">
      {/* Decorative HUD brackets */}
      <div className="absolute top-10 left-10 w-8 h-8 border-t border-l border-white/20 pointer-events-none" />
      <div className="absolute top-10 right-10 w-8 h-8 border-t border-r border-white/20 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-8 h-8 border-b border-l border-white/20 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-8 h-8 border-b border-r border-white/20 pointer-events-none" />

      {/* Top watermark info */}
      <div className="w-full flex justify-between items-center max-w-6xl text-[8px] font-mono text-zinc-600 tracking-widest uppercase">
        <span>sys.integrity: 100%</span>
        <span>node.active: RAJASEKAR_M</span>
      </div>

      {/* Main text block */}
      <div className="text-center z-10 flex flex-col items-center select-none max-w-3xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
        >
          <span className="hud-font text-xs uppercase tracking-[0.4em] text-cyber-cyan font-bold block mb-4">
            // DEVELOPER TELEMETRY
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.15 }}
          className="hud-font text-4xl sm:text-6xl md:text-8xl font-black tracking-[0.18em] text-white text-glow-cyan leading-none uppercase"
        >
          RAJASEKAR 
        </motion.h1>

        {/* Roles slider / badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 1.0, ease: 'easeOut', delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mt-6 text-[10px] font-mono tracking-widest uppercase text-cyber-orange"
        >
          <span className="px-3 py-1 rounded border border-cyber-orange/30 bg-cyber-orange/5 shadow-[0_0_8px_rgba(255,92,0,0.15)]">
            Full Stack Web Developer
          </span>
          <span className="px-3 py-1 rounded border border-cyber-purple/30 bg-cyber-purple/5 shadow-[0_0_8px_rgba(189,0,255,0.15)]">
            AI Enthusiast
          </span>
          <span className="px-3 py-1 rounded border border-cyber-cyan/30 bg-cyber-cyan/5 shadow-[0_0_8px_rgba(0,240,255,0.15)]">
            CSE Student
          </span>
        </motion.div>

        {/* Short biography introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.0, ease: 'easeOut', delay: 0.45 }}
          className="text-zinc-400 text-xs sm:text-sm tracking-wide mt-6 leading-relaxed max-w-xl font-light"
        >
          Hi, I'm Rajasekar. A Computer Science Engineering student passionate about Web Development and Content Creation. I build modern web applications and create tech content to share my learning journey.
        </motion.p>

        {/* Navigation Actions Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.0, ease: 'easeOut', delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          <button
            onClick={() => scrolltoIndex(4)}
            className="px-5 py-2.5 bg-cyber-cyan text-black font-semibold text-xs font-mono tracking-wider rounded transition-all duration-300 hover:bg-white shadow-[0_0_15px_rgba(0,240,255,0.25)] clickable"
          >
            VIEW PROJECTS
          </button>
          
          <a
            href="#"
            className="px-5 py-2.5 bg-zinc-900 border border-white/10 hover:border-cyber-cyan text-white font-semibold text-xs font-mono tracking-wider rounded transition-all duration-300 flex items-center gap-2 clickable"
          >
            RESUME <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => scrolltoIndex(9)}
            className="px-5 py-2.5 bg-transparent border border-cyber-orange/40 text-cyber-orange font-semibold text-xs font-mono tracking-wider rounded transition-all duration-300 hover:bg-cyber-orange/10 clickable"
          >
            CONTACT ME
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator footer */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={isActive ? { opacity: 0.8, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 1.0, delay: 0.8, repeat: Infinity, repeatType: 'reverse' }}
        onClick={() => scrolltoIndex(1)}
        className="flex flex-col items-center gap-2 cursor-pointer z-10 clickable"
      >
        <span className="hud-font text-[9px] font-mono tracking-[0.3em] uppercase text-zinc-500">
          Scroll to explore
        </span>
        <ChevronDown className="w-4 h-4 text-cyber-cyan animate-bounce" />
      </motion.div>
    </div>
  );
}
