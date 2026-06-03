import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Terminal, Briefcase, Video } from 'lucide-react';

const MILESTONES = [
  {
    role: 'Full Stack Developer & Freelancer',
    company: 'Independent Contractor',
    period: '2024 - Present',
    icon: Briefcase,
    color: '#00f0ff',
    details: [
      'Developed Buy Order E-Commerce architectures with full product listing, carts, and responsive layouts.',
      'Designed efficient PHP and MySQL schemas to manage customer and invoice records.',
      'Integrated modern styling systems like Tailwind CSS and React JS components.'
    ]
  },
  {
    role: 'AI Applications Integrator',
    company: 'Self-Directed Projects',
    period: '2023 - 2024',
    icon: Terminal,
    color: '#bd00ff',
    details: [
      'Engineered an Iron Man inspired JARVIS AI Dashboard with custom voice integrations.',
      'Implemented API nodes linking front-end widgets to natural language processing cores.',
      'Constructed real-time hardware monitoring telemetry charts.'
    ]
  },
  {
    role: 'Technical Content Creator',
    company: 'Social Media Channels',
    period: '2022 - Present',
    icon: Video,
    color: '#ff5c00',
    details: [
      'Authored tutorials and posts detailing programming methodologies, CSS structures, and git pipelines.',
      'Shared daily logs representing engineering milestones and open-source contributions.',
      'Helped 500+ peers understand full-stack architectures and web styling.'
    ]
  }
];

export default function Experience({ isActive }) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 md:px-24 py-16 relative">
      <div className="max-w-4xl w-full z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="hud-font text-[10px] uppercase tracking-[0.35em] text-cyber-cyan font-bold block mb-2">
            // METRIC NODE 05: EXPERIENCE
          </span>
          <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white">
            EXPERIENCE
          </h2>
          <div className="w-20 h-[2px] bg-cyber-cyan mt-3 box-glow-cyan" />
        </motion.div>

        {/* Timeline Line & Milestones */}
        <div className="relative border-l border-zinc-800 ml-4 md:ml-8 pl-8 md:pl-12 flex flex-col gap-10">
          {MILESTONES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.role + item.company}
                initial={{ opacity: 0, x: -30 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.8, delay: 0.12 * idx }}
                className="relative group"
              >
                {/* Timeline Point Node */}
                <div
                  className="absolute -left-[45px] md:-left-[61px] top-1.5 w-6 h-6 rounded-full bg-black border flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ borderColor: item.color }}
                >
                  <div
                    className="w-2 h-2 rounded-full transition-all duration-300 group-hover:shadow-[0_0_8px_currentColor]"
                    style={{ backgroundColor: item.color, color: item.color }}
                  />
                </div>

                {/* Glassmorphism card panel */}
                <div className="glassmorphism p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-white/5" style={{ color: item.color }}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="hud-font text-base font-bold text-white group-hover:text-cyber-cyan transition-colors duration-300">
                          {item.role}
                        </h3>
                        <span className="hud-font text-xs text-zinc-400 font-semibold tracking-wider">
                          {item.company}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end text-[9px] font-mono text-zinc-500 gap-1 uppercase tracking-widest">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" style={{ color: item.color }} />
                        {item.period}
                      </span>
                    </div>
                  </div>

                  <ul className="list-disc pl-4 text-xs md:text-sm text-zinc-400 font-light flex flex-col gap-2">
                    {item.details.map((detail, dIdx) => (
                      <li
                        key={dIdx}
                        className="leading-relaxed group-hover:text-zinc-300 transition-colors duration-200"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
