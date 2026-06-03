import React, { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onStarted }) {
  const { progress } = useProgress();
  const [percent, setPercent] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Target is either progress from Drei or our increments
      const target = Math.max(progress, current);
      if (current < 100) {
        // Increment progress smoothly towards target
        const increment = Math.max(1, Math.floor((target - current) * 0.12));
        current += increment;
        if (current > 100) current = 100;
        setPercent(current);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setComplete(true);
          if (onStarted) onStarted();
        }, 1000);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [progress, onStarted]);

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black text-white"
        >
          {/* Cybernetic grid lines */}
          <div className="absolute inset-0 grid-lines opacity-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none" />

          {/* Logo container */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Spinning/pulsing neon hex or ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
              className="relative w-24 h-24 mb-8 flex items-center justify-center"
            >
              {/* Ring 1 (Cyan) */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyber-cyan opacity-80 shadow-[0_0_15px_rgba(0,240,255,0.4)]" />
              {/* Ring 2 (Orange) */}
              <div className="absolute inset-2 rounded-full border border-double border-cyber-orange opacity-40 animate-ping" />
              {/* Inner core */}
              <div className="hud-font text-lg font-bold text-white text-glow-cyan">V</div>
            </motion.div>

            {/* Title */}
            <h1 className="hud-font text-2xl md:text-3xl font-black tracking-[0.4em] text-white text-glow-white mb-2">
              VOID
            </h1>
            <p className="hud-font text-xs uppercase tracking-[0.25em] text-zinc-500 mb-8">
              Infinite Journey
            </p>

            {/* Load bar */}
            <div className="relative w-64 h-[2px] bg-zinc-800 rounded-full overflow-hidden mb-3">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-orange transition-all duration-75"
                style={{ width: `${percent}%` }}
              />
            </div>

            {/* Status indicators */}
            <div className="flex justify-between w-64 text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
              <span>Initializing Core</span>
              <span className="text-cyber-cyan font-bold">{percent}%</span>
            </div>

            {/* Core Telemetry Simulation */}
            <div className="mt-8 font-mono text-[9px] text-zinc-500 uppercase tracking-widest text-center max-w-[320px] h-6 overflow-hidden">
              {percent < 15 && 'Loading WebGL context...'}
              {percent >= 15 && percent < 40 && 'Initializing shader pipelines & lighting rigs...'}
              {percent >= 40 && percent < 65 && 'Constructing cosmic geometry & particle buffers...'}
              {percent >= 65 && percent < 85 && 'Calibrating scroll-driven camera interpolation...'}
              {percent >= 85 && percent < 100 && 'Activating bloom and post-processing layers...'}
              {percent === 100 && 'Link established. Welcome to the Void.'}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
