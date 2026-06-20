import { useEffect, useRef } from 'react';
import '../styles/CyberBackground.css';

/**
 * Global ambient background: digital grid + canvas particle network + scanline overlay.
 * Rendered once at the App root, fixed behind all content.
 */
const CyberBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    let width, height;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const colors = ['#00fff0', '#b026ff', '#ff2bd1'];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const initParticles = () => {
      const count = Math.min(70, Math.floor((width * height) / 18000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(0, 255, 240, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(step);
    };

    resize();
    initParticles();
    if (!prefersReducedMotion) {
      step();
    } else {
      step();
      cancelAnimationFrame(animationId);
    }

    const handleResize = () => {
      resize();
      initParticles();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="cyber-bg" aria-hidden="true">
      <div className="cyber-bg__grid" />
      <canvas ref={canvasRef} className="cyber-bg__canvas" />
      <div className="cyber-bg__vignette" />
      <div className="cyber-bg__scanline" />
      <div className="cyber-bg__noise" />

      <div className="cyber-bg__shape cyber-bg__shape--cube" style={{ top: '12%', left: '8%' }} />
      <div className="cyber-bg__shape cyber-bg__shape--hex" style={{ top: '65%', left: '4%' }} />
      <div className="cyber-bg__shape cyber-bg__shape--ring" style={{ top: '20%', left: '88%' }} />
      <div className="cyber-bg__shape cyber-bg__shape--triangle" style={{ top: '78%', left: '90%' }} />
    </div>
  );
};

export default CyberBackground;
