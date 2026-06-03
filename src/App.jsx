import React, { useState } from 'react';
import CanvasContainer from './components/CanvasContainer';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Certifications from './components/sections/Certifications';
import Achievements from './components/sections/Achievements';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';
import { useScrollProgress } from './hooks/useScrollProgress';

function App() {
  const { scrollProgress, activeSection } = useScrollProgress();
  const [started, setStarted] = useState(false);

  return (
    <>
      {/* 1. Futuristic loader sequence */}
      <LoadingScreen onStarted={() => setStarted(true)} />

      {/* 2. Custom mouse pointer & delay ring trail */}
      <CustomCursor />

      {started && (
        <>
          {/* 3. Side pagination HUD metrics */}
          <Navigation activeSection={activeSection} scrollProgress={scrollProgress} />

          {/* 4. Fixed full-screen R3F Canvas */}
          <CanvasContainer scrollProgress={scrollProgress} />

          {/* 5. Scrollable HTML content container */}
          <div className="relative z-10 w-full min-h-screen bg-transparent pointer-events-none">
            {/* Section 0: Hero */}
            <div className="pointer-events-auto">
              <Hero isActive={activeSection === 0} />
            </div>

            {/* Section 1: About */}
            <div className="pointer-events-auto">
              <About isActive={activeSection === 1} />
            </div>

            {/* Section 2: Education */}
            <div className="pointer-events-auto">
              <Education isActive={activeSection === 2} />
            </div>

            {/* Section 3: Skills */}
            <div className="pointer-events-auto">
              <Skills isActive={activeSection === 3} />
            </div>

            {/* Section 4: Experience */}
            <div className="pointer-events-auto">
              <Experience isActive={activeSection === 4} />
            </div>

            {/* Section 5: Projects */}
            <div className="pointer-events-auto">
              <Projects isActive={activeSection === 5} />
            </div>

            {/* Section 6: Certifications */}
            <div className="pointer-events-auto">
              <Certifications isActive={activeSection === 6} />
            </div>

            {/* Section 7: Achievements */}
            <div className="pointer-events-auto">
              <Achievements isActive={activeSection === 7} />
            </div>

            {/* Section 8: Services */}
            <div className="pointer-events-auto">
              <Services isActive={activeSection === 8} />
            </div>

            {/* Section 9: Contact */}
            <div className="pointer-events-auto">
              <Contact isActive={activeSection === 9} />
            </div>
          </div>

          {/* HUD copyright watermark */}
          <footer className="fixed bottom-4 left-0 w-full text-center text-[9px] font-mono text-zinc-600 uppercase tracking-[0.25em] z-40 pointer-events-none">
            © {new Date().getFullYear()} RAJASEKAR — INFINITE JOURNEY. ALL SHARDS ONLINE.
          </footer>
        </>
      )}
    </>
  );
}

export default App;
