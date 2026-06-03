import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, ShoppingBag } from 'lucide-react';

// Custom GitHub Icon SVG
const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const PROJECTS_DATA = [
  {
    title: 'Buy Order E-Commerce Website',
    description: 'A complete product ordering ecosystem featuring product listings, full cart systems, step-by-step checkouts, and a fully responsive interface.',
    features: ['Product listing', 'Cart system', 'Checkout process', 'Responsive UI'],
    tags: ['React.js', 'PHP Engine', 'MySQL DB', 'Tailwind CSS'],
    icon: ShoppingBag,
    glow: '#ff5c00',
    link: '#'
  },
  {
    title: 'JARVIS AI Dashboard',
    description: 'An Iron Man inspired control interface with voice assistant integrations, live hardware telemetries, and interactive data widgets.',
    features: ['Iron Man inspired UI', 'Voice assistant integration', 'Real-time widgets'],
    tags: ['React.js', 'Speech API', 'Framer Motion', 'Tailwind CSS'],
    icon: Sparkles,
    glow: '#00f0ff',
    link: '#'
  }
];

export default function Projects({ isActive }) {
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
            // TELEMETRY SECTION 04: PROJECTS
          </span>
          <h2 className="hud-font text-3xl md:text-5xl font-black tracking-widest text-white text-glow-white">
            PROJECTS
          </h2>
          <div className="w-20 h-[2px] bg-cyber-purple mt-3 box-glow-purple" />
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {PROJECTS_DATA.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={isActive ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 30 }}
                transition={{ duration: 0.8, delay: 0.1 * idx }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glassmorphism p-8 rounded-xl border border-white/10 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
              >
                {/* Custom Hover Glowing Corners */}
                <div
                  className="absolute -top-12 -right-12 w-28 h-28 rounded-full opacity-5 blur-xl group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
                  style={{ backgroundColor: project.glow }}
                />

                <div>
                  {/* Header & Icon */}
                  <div className="flex justify-between items-start mb-6">
                    <div
                      className="p-3 rounded-lg border border-white/5 bg-white/[0.02] flex items-center justify-center transition-all duration-300 group-hover:border-white/20"
                      style={{ color: project.glow }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[9px] text-zinc-500">PROJECT.0{idx + 1}</span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="hud-font text-base font-bold text-white mb-3 group-hover:text-cyber-cyan transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed font-light mb-6">
                    {project.description}
                  </p>

                  {/* Features List */}
                  <div className="flex flex-col gap-2 mb-6 text-xs text-zinc-400">
                    {project.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full" style={{ backgroundColor: project.glow }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer with tags and actions */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono bg-white/[0.02] text-zinc-400 px-2 py-0.5 rounded border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ backgroundColor: project.glow }}
                      />
                      Active Core
                    </span>
                    <div className="flex gap-3">
                      <a
                        href={project.link}
                        className="text-zinc-500 hover:text-white transition-colors duration-200 clickable"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                      <a
                        href={project.link}
                        className="text-zinc-500 hover:text-white transition-colors duration-200 clickable"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
