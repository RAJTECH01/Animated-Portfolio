import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, Share2, Star } from 'lucide-react';

const ACHIEVEMENTS_DATA = [
  {
    title: 'Full-Stack Development',
    description: 'Successfully developed and deployed multiple custom full-stack web applications featuring secure backends and databases.',
    icon: Terminal,
    color: '#00f0ff'
  },
  {
    title: 'AI Systems Implementation',
    description: 'Built speech-activated dashboard models and intelligent API widgets incorporating natural language understanding.',
    icon: Sparkles,
    color: '#bd00ff'
  },
  {
    title: 'Tech Content Creation',
    description: 'Published educational articles, media updates, and daily coding logs, sharing engineering knowledge across social networks.',
    icon: Share2,
    color: '#ff5c00'
  }
];

const TECH_STACK = [
  'HTML', 'CSS', 'JavaScript', 'React', 'PHP', 'MySQL', 'AI', 'Git', 'GitHub', 'Tailwind CSS', 'Bootstrap'
];

export default function Achievements({ isActive }) {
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
          <span className="hud-font text-[10px] uppercase tracking-[0.35em] text-cyber-orange font-bold block mb-2">
            // METRIC NODE 08: ACHIEVEMENTS
          </span>
          <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white">
            ACHIEVEMENTS
          </h2>
          <div className="w-20 h-[2px] bg-cyber-orange mt-3 box-glow-orange" />
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {ACHIEVEMENTS_DATA.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.1 * idx }}
                className="glassmorphism p-6 rounded-xl border border-white/10 flex flex-col gap-4 relative overflow-hidden group hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded bg-white/5" style={{ color: item.color }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="hud-font text-xs uppercase tracking-wider text-white font-bold">
                    {item.title}
                  </h3>
                </div>
                <p className="text-zinc-400 text-xs leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glassmorphism p-8 rounded-xl border border-white/10"
        >
          <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
            <Star className="text-cyber-cyan w-4 h-4 animate-spin-slow" />
            <h3 className="hud-font text-xs uppercase tracking-[0.2em] text-white font-bold">
              Tech Stack Showcase
            </h3>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 font-mono text-xs uppercase tracking-widest text-zinc-300 bg-black/60 rounded border border-white/5 hover:border-cyber-cyan hover:text-white transition-all duration-300 hover:shadow-[0_0_12px_rgba(0,240,255,0.15)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
