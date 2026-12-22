import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = Math.min(36, Math.max(18, Math.floor(width / 46)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      radius: Math.random() * 1.6 + 0.8,
      alpha: Math.random() * 0.35 + 0.14,
    }));

    let lastFrameTime = 0;
    const frameInterval = 1000 / 28;

    const renderFrame = (timestamp = 0) => {
      if (!prefersReduced && timestamp - lastFrameTime < frameInterval) {
        rafId = window.requestAnimationFrame(renderFrame);
        return;
      }
      lastFrameTime = timestamp;

      const grad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.28,
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.9
      );
      grad.addColorStop(0, '#0B1D3D');
      grad.addColorStop(0.55, '#061024');
      grad.addColorStop(1, '#040A16');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx * 2;
          p.y += p.vy * 2;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const lineAlpha = (1 - dist / 145) * 0.11;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (pathRef.current) {
        const dashOffset = Math.round(1800 * (1 - progress));
        pathRef.current.style.strokeDashoffset = `${dashOffset}`;
      }
      if (ringRef.current && !prefersReduced) {
        const tx = 26 - progress * 8;
        const ty = 6.8 - progress * 14;
        const rotX = 51.2 + progress * 18;
        const rotZ = 40.6 + progress * 90;
        const scale = 1.0 + progress * 0.12;
        ringRef.current.style.transform = `translate3d(${tx}vw, ${ty}vh, 0px) perspective(900px) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale})`;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-25">
          <defs>
            <linearGradient id="hermesMeridianGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#0B5ED7" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            d="M-80,760 C320,540 520,120 760,340 C1020,580 1160,180 1520,80"
            fill="none"
            stroke="url(#hermesMeridianGrad)"
            strokeWidth="1.5"
            strokeDasharray="1800"
            strokeDashoffset="1800"
          />
        </svg>
        <div
          ref={ringRef}
          className="absolute left-1/2 top-1/2 -ml-26 -mt-26 h-52 w-52 md:-ml-44 md:-mt-44 md:h-88 md:w-88 rounded-full border border-sky-400/20 will-change-transform opacity-65 md:opacity-100"
          style={{
            transform: 'translate3d(26vw, 6.8vh, 0px) perspective(900px) rotateX(51.2deg) rotateZ(40.6deg) scale(1.03)',
          }}
        >
          <div className="absolute inset-8 rounded-full border border-dashed border-sky-300/18" />
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-sky-400/60 shadow-[0_0_16px_rgba(56,189,248,0.85)]" />
        </div>
      </div>
    </>
  );
}
