import { useEffect, useRef, useState } from 'react';
import '../styles/CursorGlow.css';

const CursorGlow = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const touch = window.matchMedia('(hover: none), (max-width: 860px)').matches;
    setIsTouch(touch);
    if (touch) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const handleEnterInteractive = () => ring.classList.add('cursor-ring--active');
    const handleLeaveInteractive = () => ring.classList.remove('cursor-ring--active');

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove);
    const interactiveEls = document.querySelectorAll('a, button, input, textarea, .cursor-interactive');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', handleEnterInteractive);
      el.addEventListener('mouseleave', handleLeaveInteractive);
    });

    const raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
};

export default CursorGlow;
