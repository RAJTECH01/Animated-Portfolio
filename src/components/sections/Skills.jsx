import React from 'react';
import { motion } from 'framer-motion';

const SKILL_CATEGORIES = [
  {
    title: 'Frontend Engine',
    skills: [
      { name: 'React JS', value: 90, color: '#00f0ff' },
      { name: 'JavaScript', value: 85, color: '#00f0ff' },
      { name: 'Tailwind CSS', value: 92, color: '#00f0ff' },
      { name: 'Bootstrap', value: 80, color: '#00f0ff' },
      { name: 'HTML5 / CSS3', value: 95, color: '#00f0ff' }
    ]
  },
  {
    title: 'Backend & Data',
    skills: [
      { name: 'PHP Engine', value: 82, color: '#ff5c00' },
      { name: 'MySQL Database', value: 85, color: '#ff5c00' }
    ]
  },
  {
    title: 'Developer Tools',
    skills: [
      { name: 'Git & GitHub', value: 88, color: '#bd00ff' },
      { name: 'Figma Design', value: 75, color: '#bd00ff' },
      { name: 'Canva Layouts', value: 80, color: '#bd00ff' }
    ]
  }
];

export default function Skills({ isActive }) {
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
            // TELEMETRY SECTION 03: SKILLS
          </span>
          <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white">
            SKILLS
          </h2>
          <div className="w-20 h-[2px] bg-cyber-orange mt-3 box-glow-orange" />
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: 0.12 * catIdx }}
              className="glassmorphism p-6 rounded-xl border border-white/10 flex flex-col gap-6"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <h3 className="hud-font text-xs uppercase tracking-[0.2em] text-white font-bold">
                  {category.title}
                </h3>
                <span className="text-[10px] font-mono text-zinc-600">0{catIdx + 1}</span>
              </div>

              {/* Skills Loop */}
              <div className="flex flex-col gap-5">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-2 group">
                    {/* Label and Percentage */}
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-zinc-400 group-hover:text-white transition-colors duration-200 uppercase tracking-wider">
                        {skill.name}
                      </span>
                      <span
                        style={{ color: skill.color }}
                        className="font-bold opacity-80 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        {skill.value}%
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full h-[6px] bg-zinc-950 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isActive ? { width: `${skill.value}%` } : { width: 0 }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(to right, ${skill.color}77, ${skill.color})`,
                          boxShadow: `0 0 6px ${skill.color}cc`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
