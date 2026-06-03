import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldAlert, Cpu } from 'lucide-react';

export default function Certifications({ isActive }) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 md:px-24 py-16 relative">
      <div className="max-w-4xl w-full z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="hud-font text-[10px] uppercase tracking-[0.35em] text-cyber-purple font-bold block mb-2">
            // TELEMETRY SECTION 07: CERTIFICATIONS
          </span>
          <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white">
            CERTIFICATIONS
          </h2>
          <div className="w-20 h-[2px] bg-cyber-purple mt-3 box-glow-purple" />
        </motion.div>

        {/* Certifications Card Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glassmorphism p-8 rounded-xl border border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 max-w-2xl mx-auto hover:border-cyber-purple transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-cyber-purple/5 blur-xl pointer-events-none" />

          <div className="flex items-center gap-4">
            <div className="p-4 bg-cyber-purple/10 text-cyber-purple rounded-xl border border-cyber-purple/20 shadow-[0_0_15px_rgba(189,0,255,0.15)] flex items-center justify-center">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h3 className="hud-font text-base font-bold text-white uppercase tracking-wider">
                AI Fullstack Development
              </h3>
              <p className="text-zinc-500 font-mono text-[9px] mt-1 uppercase tracking-widest">
                Verification ID: AI-FSD-97511
              </p>
              <div className="mt-3 flex items-center gap-2 text-zinc-400 text-xs font-light">
                <Cpu className="w-4 h-4 text-cyber-cyan" />
                <span>Deep stack integration including generative models, speech widgets, and database API routing.</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1 font-mono text-[9px] text-zinc-500 uppercase tracking-widest whitespace-nowrap">
            <span>Issuer: Tech Academy</span>
            <span className="text-emerald-400 font-bold">Verified Core</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
