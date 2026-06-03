import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hidden, setHidden] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);

  useEffect(() => {
    // Check if device supports hover/coarse pointer (mobile/tablet fallback)
    const mediaQuery = window.matchMedia('(hover: none)');
    if (mediaQuery.matches) {
      return; // Disable on touch devices
    }

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }
      setHidden(false);
    };

    const onMouseDown = () => setClicked(true);
    const onMouseUp = () => setClicked(false);
    const onMouseLeave = () => setHidden(true);
    const onMouseEnter = () => setHidden(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Link hover events
    const updateLinkListeners = () => {
      const clickables = document.querySelectorAll(
        'a, button, input, textarea, select, [role="button"], .clickable, .hover-glow'
      );
      clickables.forEach((el) => {
        el.addEventListener('mouseenter', () => setLinkHovered(true));
        el.addEventListener('mouseleave', () => setLinkHovered(false));
      });
    };

    updateLinkListeners();
    // Observe DOM changes to re-bind events to new DOM nodes
    const observer = new MutationObserver(updateLinkListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    let animationFrameId;
    const render = () => {
      // Lerp ring position towards mouse pointer
      const ease = 0.15;
      ring.x += (mouse.x - ring.x) * ease;
      ring.y += (mouse.y - ring.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  // Return empty element if hidden/mobile
  if (hidden) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot pointer-events-none fixed top-0 left-0 z-[9999]"
        style={{
          width: clicked ? '6px' : linkHovered ? '12px' : '8px',
          height: clicked ? '6px' : linkHovered ? '12px' : '8px',
          backgroundColor: linkHovered ? '#ff5c00' : '#00f0ff',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s',
        }}
      />
      <div
        ref={ringRef}
        className="cursor-ring pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{
          width: clicked ? '32px' : linkHovered ? '56px' : '40px',
          height: clicked ? '32px' : linkHovered ? '56px' : '40px',
          borderColor: linkHovered ? '#ff5c00' : '#00f0ff',
          backgroundColor: clicked
            ? 'rgba(0, 240, 255, 0.12)'
            : 'transparent',
          boxShadow: linkHovered ? '0 0 10px rgba(255, 92, 0, 0.3)' : 'none',
          transition: 'width 0.2s, height 0.2s, border-color 0.2s, background-color 0.2s',
        }}
      />
    </>
  );
}
