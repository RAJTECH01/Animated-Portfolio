import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, GraduationCap, MapPin } from 'lucide-react';

export default function About({ isActive }) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 md:px-24 py-16 relative">
      <div className="max-w-5xl w-full z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="hud-font text-[10px] uppercase tracking-[0.35em] text-cyber-cyan font-bold block mb-2">
            // METRIC NODE 02: ABOUT
          </span>
          <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white">
            ABOUT ME
          </h2>
          <div className="w-20 h-[2px] bg-cyber-cyan mt-3 box-glow-cyan" />
        </motion.div>

        {/* Grid panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Biography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 glassmorphism p-8 rounded-xl border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="text-cyber-cyan w-5 h-5" />
                <span className="hud-font text-xs uppercase tracking-widest text-zinc-400 font-bold">
                  Bio.Log
                </span>
              </div>
              <p className="text-zinc-300 leading-relaxed text-sm md:text-base mb-6 font-light">
                I am Rajasekar M, pursuing B.E Computer Science and Engineering at RP Sarathy Institute of Technology. I enjoy building modern websites, AI-powered applications, and solving real-world problems through technology.
              </p>
              <p className="text-zinc-300 leading-relaxed text-sm md:text-base font-light">
                My primary focus revolves around Full Stack Web Development and AI integration. I love sharing my coding journey, crafting tech content, and keeping up with the rapid pace of open-source developments.
              </p>
            </div>
            
            {/* Status bar inside card */}
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap justify-between items-center gap-3 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
                SYSTEM STATE: OPTIMIZED
              </span>
              <span>NODE.HOST: CHENNAI_NODE</span>
            </div>
          </motion.div>

          {/* Card 2: Interactive Statistics */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-5 justify-between"
          >
            {/* Stat Item 1 */}
            <div className="glassmorphism p-6 rounded-xl border border-white/10 flex items-center justify-between group hover:border-cyber-orange transition-all duration-300">
              <div>
                <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest">Education Node</span>
                <h3 className="hud-font text-lg font-bold text-white mt-1">B.E. CSE Final Year</h3>
              </div>
              <GraduationCap className="text-cyber-orange w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>

            {/* Stat Item 2 */}
            <div className="glassmorphism p-6 rounded-xl border border-white/10 flex items-center justify-between group hover:border-cyber-purple transition-all duration-300">
              <div>
                <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest">Focus Core</span>
                <h3 className="hud-font text-lg font-bold text-white mt-1">Full Stack & AI</h3>
              </div>
              <Cpu className="text-cyber-purple w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>

            {/* Stat Item 3 */}
            <div className="glassmorphism p-6 rounded-xl border border-white/10 flex items-center justify-between group hover:border-cyber-cyan transition-all duration-300">
              <div>
                <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest">Location Coordinates</span>
                <h3 className="hud-font text-lg font-bold text-white mt-1">Dharmapuri, IN</h3>
              </div>
              <MapPin className="text-cyber-cyan w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
