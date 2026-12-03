import React, { useEffect, useRef } from 'react';

interface LivingAtmosphereOverlayProps {
  className?: string;
  moteCount?: number;
}

/**
 * Lightweight 60fps Canvas2D floating golden sun-motes & soft sakura/rose petals
 * so the background feels genuinely alive and breathing.
 */
export const LivingAtmosphereOverlay: React.FC<LivingAtmosphereOverlayProps> = ({
  className = 'absolute inset-0 pointer-events-none',
  moteCount = 26,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    interface Particle {
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      phase: number;
      alpha: number;
      isPetal: boolean;
      color: string;
    }

    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 500;
    const h = rect.height || 800;

    const particles: Particle[] = Array.from({ length: moteCount }, (_, i) => {
      const isPetal = i % 4 === 0;
      const palette = ['#F6D79A', '#FFEAB9', '#E6A4B4', '#8A1B26'];
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: isPetal ? 3.2 + Math.random() * 2.5 : 1.4 + Math.random() * 2.2,
        vy: isPetal ? 0.28 + Math.random() * 0.38 : -(0.18 + Math.random() * 0.35),
        vx: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.45,
        isPetal,
        color: isPetal ? palette[2 + (i % 2)] : palette[i % 2],
      };
    });

    let rafId = 0;
    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const bounds = canvas.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) {
        return;
      }

      const t = now * 0.001;
      const cw = bounds.width || w;
      const ch = bounds.height || h;

      ctx.clearRect(0, 0, cw, ch);

      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.9 + p.phase) * 0.25;

        if (p.vy < 0 && p.y < -12) {
          p.y = ch + 12;
          p.x = Math.random() * cw;
        } else if (p.vy > 0 && p.y > ch + 12) {
          p.y = -12;
          p.x = Math.random() * cw;
        }
        if (p.x < -12) p.x = cw + 12;
        if (p.x > cw + 12) p.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 1.8 + p.phase);
        ctx.save();
        ctx.globalAlpha = p.alpha * twinkle;

        if (p.isPetal) {
          ctx.translate(p.x, p.y);
          ctx.rotate(t * 0.8 + p.phase);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.35, p.r * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = p.alpha * twinkle * 0.28;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [moteCount]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};
