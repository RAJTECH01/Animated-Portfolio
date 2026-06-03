import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Speech, Cpu } from 'lucide-react';

const SERVICES_DATA = [
  {
    title: 'Full Stack Development',
    description: 'Developing high-performance responsive web platforms, dynamic carts, and custom administrative interfaces using React, PHP, and MySQL.',
    icon: Layers,
    color: '#00f0ff'
  },
  {
    title: 'AI Dashboard Integrations',
    description: 'Creating voice-activated commands, intelligent API pipelines, and interactive telemetry dashboards for modern web controls.',
    icon: Cpu,
    color: '#bd00ff'
  },
  {
    title: 'Content Creation & Tech Writing',
    description: 'Writing software logs, instructional guides, and producing tech content to share software architecture and coding tips.',
    icon: Speech,
    color: '#ff5c00'
  }
];

export default function Services({ isActive }) {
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
          <span className="hud-font text-[10px] uppercase tracking-[0.35em] text-cyber-purple font-bold block mb-2">
            // METRIC NODE 09: SERVICES
          </span>
          <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white">
            SERVICES
          </h2>
          <div className="w-20 h-[2px] bg-cyber-purple mt-3 box-glow-purple" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES_DATA.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={isActive ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 30 }}
                transition={{ duration: 0.8, delay: 0.12 * idx }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glassmorphism p-8 rounded-xl border border-white/10 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
              >
                {/* Glow accent */}
                <div
                  className="absolute -top-12 -right-12 w-24 h-24 rounded-full opacity-5 blur-xl group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
                  style={{ backgroundColor: item.color }}
                />

                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div
                      className="p-3 rounded-lg border border-white/5 bg-white/[0.02] flex items-center justify-center transition-all duration-300 group-hover:border-white/20"
                      style={{ color: item.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[9px] text-zinc-500">SER.0{idx + 1}</span>
                  </div>

                  <h3 className="hud-font text-base font-bold text-white mb-3 group-hover:text-cyber-cyan transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed font-light mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                  Ready node sequence
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
