import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const glyphs = ['0', '1', '<', '>', '[', ']', '{', '}', '#', '*', '/', '\\', '+', '=', ':', ';', '.'];
type Particle = { x: number; y: number; phase: number; speed: number; size: number; glyph: number; cyan: boolean };

export function AmbientAsciiBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !host || !context) return;

    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let lastFrame = 0;
    let visible = !document.hidden;
    let particles: Particle[] = [];
    const pointer = { x: 0, y: 0, active: false };
    const accent = getComputedStyle(host).getPropertyValue('--color-accent').trim() || '#22D3EE';

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      for (const particle of particles) {
        const x = particle.x + Math.sin(time * 0.24 + particle.phase + particle.y * 0.002) * 18;
        const y = (particle.y + Math.sin(time * 0.19 + particle.phase + particle.x * 0.0015) * 14 + time * particle.speed) % height;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const push = pointer.active && distance < 150 ? (1 - distance / 150) * 17 : 0;
        const px = x + (distance ? dx / distance * push : 0);
        const py = y + (distance ? dy / distance * push : 0);
        const shimmer = Math.max(0, Math.sin(time * 0.65 + particle.phase * 2) - 0.94) * 1.7;
        const alpha = Math.min(0.3, (particle.cyan ? 0.15 : 0.09) + shimmer);
        context.font = `${particle.size}px "JetBrains Mono", "Noto Sans Mono", Inter, monospace`;
        context.globalAlpha = alpha;
        context.fillStyle = particle.cyan ? accent : '#c3c8d2';
        context.fillText(glyphs[particle.glyph], px, py);
        context.globalAlpha = 1;
      }
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const animate = (stamp: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (stamp - lastFrame > 32) {
        lastFrame = stamp;
        draw(stamp / 1000);
      }
      if (!reducedMotion) frame = requestAnimationFrame(animate);
    };
    const start = () => {
      if (!visible || document.hidden || reducedMotion || frame) return;
      frame = requestAnimationFrame(animate);
    };
    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const mobile = width < 640;
      const count = Math.min(mobile ? 100 : 220, Math.max(mobile ? 36 : 64, Math.floor(width * height / (mobile ? 22000 : 15000))));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        phase: Math.random() * Math.PI * 2,
        speed: 1.5 + Math.random() * 4,
        size: 10 + Math.random() * (mobile ? 3 : 6),
        glyph: Math.floor(Math.random() * glyphs.length),
        cyan: Math.random() < 0.055,
      }));
      draw(reducedMotion ? 0 : performance.now() / 1000);
      start();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || reducedMotion) return;
      const rect = host.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };
    const leave = () => { pointer.active = false; };
    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) start(); else stop();
    };
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    resizeObserver?.observe(host);
    if (!resizeObserver) window.addEventListener('resize', resize, { passive: true });
    host.addEventListener('pointermove', move, { passive: true });
    host.addEventListener('pointerleave', leave, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    resize();

    return () => {
      stop();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" className="ambient-ascii-background" />;
}
