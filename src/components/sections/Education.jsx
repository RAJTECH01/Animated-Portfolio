import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap } from 'lucide-react';

export default function Education({ isActive }) {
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
            // METRIC NODE 06: EDUCATION
          </span>
          <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white">
            EDUCATION
          </h2>
          <div className="w-20 h-[2px] bg-cyber-cyan mt-3 box-glow-cyan" />
        </motion.div>

        {/* Education Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: College */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glassmorphism p-8 rounded-xl border border-white/10 flex flex-col justify-between group hover:border-cyber-cyan transition-all duration-300 relative overflow-hidden"
          >
            {/* Glow accent */}
            <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-cyber-cyan/5 blur-xl group-hover:bg-cyber-cyan/15 transition-all duration-300" />
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <GraduationCap className="text-cyber-cyan w-8 h-8" />
                <span className="font-mono text-[9px] text-zinc-500">NODE.ACADEMIC.01</span>
              </div>

              <h3 className="hud-font text-lg font-bold text-white mb-2 group-hover:text-cyber-cyan transition-colors duration-200">
                Bachelor of Engineering (B.E)
              </h3>
              <p className="text-zinc-400 font-medium text-xs font-mono mb-4 uppercase">
                RP Sarathy Institute of Technology
              </p>

              <div className="w-12 h-[1px] bg-zinc-800 my-4" />

              <div className="flex flex-col gap-2 text-zinc-400 text-xs font-light">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                  <span>Department: Computer Science and Engineering</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                  <span>Year status: Final Year (Finalizing Term)</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              <span>Status: Active</span>
              <span className="text-cyber-cyan font-semibold">Undergrad</span>
            </div>
          </motion.div>

          {/* Card 2: School */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="glassmorphism p-8 rounded-xl border border-white/10 flex flex-col justify-between group hover:border-cyber-orange transition-all duration-300 relative overflow-hidden"
          >
            {/* Glow accent */}
            <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-cyber-orange/5 blur-xl group-hover:bg-cyber-orange/15 transition-all duration-300" />

            <div>
              <div className="flex justify-between items-start mb-6">
                <BookOpen className="text-cyber-orange w-8 h-8" />
                <span className="font-mono text-[9px] text-zinc-500">NODE.ACADEMIC.02</span>
              </div>

              <h3 className="hud-font text-lg font-bold text-white mb-2 group-hover:text-cyber-orange transition-colors duration-200">
                Higher Secondary Education (HSC)
              </h3>
              <p className="text-zinc-400 font-medium text-xs font-mono mb-4 uppercase">
                Govt Higher Secondary School, Vellar
              </p>

              <div className="w-12 h-[1px] bg-zinc-800 my-4" />

              <div className="flex flex-col gap-2 text-zinc-400 text-xs font-light">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-orange" />
                  <span>Focus Stream: Maths Biology Group</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-orange" />
                  <span>Cumulative Score: 62% Grade Matrix</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              <span>Status: Completed</span>
              <span className="text-cyber-orange font-semibold">Schooling</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
