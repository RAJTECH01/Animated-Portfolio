import React from 'react';

const SECTION_NAMES = [
  'HERO',
  'ABOUT',
  'EDUCATION',
  'SKILLS',
  'EXPERIENCE',
  'PROJECTS',
  'CERTIFICATIONS',
  'ACHIEVEMENTS',
  'SERVICES',
  'CONTACT'
];

export default function Navigation({ activeSection, scrollProgress }) {
  const handleDotClick = (index) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollTarget = (index / (SECTION_NAMES.length - 1)) * docHeight;
    window.scrollTo({
      top: scrollTarget,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Scroll Progress Bar at the top */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-zinc-950 z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-orange transition-all duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Left Sidebar Scene counter HUD */}
      <div className="fixed left-4 md:left-10 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col gap-2.5">
        {SECTION_NAMES.map((name, i) => {
          const isActive = activeSection === i;
          return (
            <button
              key={name}
              onClick={() => handleDotClick(i)}
              className="group flex items-center gap-3 text-left relative focus:outline-none clickable"
            >
              <div className="relative flex items-center justify-center w-7 h-7">
                {/* Orbiting ring for active section */}
                <div
                  className={`absolute inset-0 rounded-full border border-cyber-cyan transition-all duration-500 scale-0 ${
                    isActive
                      ? 'scale-100 animate-spin-slow opacity-100'
                      : 'group-hover:scale-75 group-hover:opacity-40'
                  }`}
                  style={{ borderStyle: 'dashed' }}
                />
                {/* Middle dot */}
                <div
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-cyber-cyan shadow-[0_0_8px_#00f0ff]'
                      : 'bg-zinc-700 group-hover:bg-zinc-400'
                  }`}
                />
              </div>

              {/* Text label */}
              <span
                className={`hud-font text-[9px] tracking-[0.2em] font-bold uppercase transition-all duration-300 ${
                  isActive
                    ? 'text-cyber-cyan text-glow-cyan translate-x-0 opacity-100'
                    : 'text-zinc-500 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-75'
                }`}
              >
                {name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Sidebar Telemetry HUD */}
      <div className="fixed right-4 md:right-10 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-5 items-end font-mono text-[9px] text-zinc-500 tracking-[0.3em] uppercase pointer-events-none">
        <div className="flex flex-col items-end">
          <span className="text-zinc-600">active.node</span>
          <span className="text-white font-bold font-orbitron text-xs mt-1 text-glow-cyan">
            {SECTION_NAMES[activeSection]}
          </span>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-zinc-600">index.vector</span>
          <span className="text-white mt-1">
            0{activeSection + 1} / 10
          </span>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-zinc-600">sys.status</span>
          <span className="text-emerald-400 font-bold animate-pulse mt-1">
            60 FPS / ONLINE
          </span>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-zinc-600">telemetry.z</span>
          <span className="text-white mt-1">
            {(scrollProgress * 2500).toFixed(1)}m
          </span>
        </div>
      </div>

      {/* Mobile top-right mini counter HUD */}
      <div className="fixed right-6 top-6 z-40 sm:hidden bg-zinc-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
        <span className="hud-font text-[9px] text-cyber-cyan font-bold tracking-[0.25em]">
          {SECTION_NAMES[activeSection]}
        </span>
        <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
        <span className="text-[9px] text-zinc-500 font-mono font-semibold">
          0{activeSection + 1}/10
        </span>
      </div>
    </>
  );
}
