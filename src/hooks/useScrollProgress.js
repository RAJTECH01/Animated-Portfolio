import { useEffect, useState } from 'react';

export const useScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0); // 0 to 1
  const [activeSection, setActiveSection] = useState(0); // 0 to 9

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const currentScroll = window.scrollY;
      const progress = Math.min(Math.max(currentScroll / docHeight, 0), 1);
      setScrollProgress(progress);

      // 10 sections total (0 to 9)
      const rawSection = Math.floor(progress * 10);
      const sectionIndex = Math.min(rawSection, 9);
      setActiveSection(sectionIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollProgress, activeSection };
};
