import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

type AsciiAccentVariant = 'hero' | 'section';
type Point = { x: number; y: number };
type Pointer = Point & { inside: boolean };

const glyphs = ['·', '.', ':', '░', '▒', '+', '*', 'x', 'X', '#', '%', '█', '◆'];

function containsPoint(point: Point, polygon: Point[]): boolean {
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const current = polygon[i];
    const previous = polygon[j];
    const crosses = (current.y > point.y) !== (previous.y > point.y);
    const edgeX = ((previous.x - current.x) * (point.y - current.y)) / (previous.y - current.y) + current.x;
    if (crosses && point.x < edgeX) inside = !inside;
  }

  return inside;
}

function drawAsciiSystem(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  pointer: Pointer,
  reducedMotion: boolean,
) {
  context.clearRect(0, 0, width, height);
  const mobile = width < 480;
  const cellWidth = mobile ? 10 : 9;
  const cellHeight = mobile ? 16 : 15;
  const centerX = width * 0.5;
  const centerY = height * 0.5;
  const radius = Math.min(width * 0.44, height * 0.41);
  const driftX = reducedMotion
    ? 0
    : pointer.inside ? (pointer.x - centerX) * 0.018 : Math.sin(time * 0.45) * 3;
  const driftY = reducedMotion
    ? 0
    : pointer.inside ? (pointer.y - centerY) * 0.018 : Math.cos(time * 0.38) * 2;
  const cx = centerX + driftX;
  const cy = centerY + driftY;
  const top = { x: cx, y: cy - radius * 1.08 };
  const upperLeft = { x: cx - radius, y: cy - radius * 0.54 };
  const upperRight = { x: cx + radius, y: cy - radius * 0.54 };
  const middle = { x: cx, y: cy };
  const lowerLeft = { x: cx - radius, y: cy + radius * 0.54 };
  const lowerRight = { x: cx + radius, y: cy + radius * 0.54 };
  const bottom = { x: cx, y: cy + radius * 1.08 };
  const faces = [
    [top, upperRight, middle, upperLeft],
    [upperLeft, middle, bottom, lowerLeft],
    [middle, upperRight, lowerRight, bottom],
  ];

  const halo = context.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.7);
  halo.addColorStop(0, 'rgba(125, 211, 252, 0.12)');
  halo.addColorStop(0.48, 'rgba(196, 181, 253, 0.055)');
  halo.addColorStop(1, 'rgba(9, 9, 9, 0)');
  context.fillStyle = halo;
  context.fillRect(0, 0, width, height);

  context.save();
  context.translate(cx, cy + radius * 0.05);
  context.rotate(-0.18);
  context.beginPath();
  context.ellipse(0, 0, radius * 1.32, radius * 0.54, 0, 0, Math.PI * 2);
  context.setLineDash([2, 8]);
  context.lineDashOffset = -time * 7;
  context.lineWidth = 1;
  context.strokeStyle = 'rgba(125, 211, 252, 0.24)';
  context.stroke();
  context.restore();

  context.font = `${mobile ? 12 : 13}px 'JetBrains Mono', ui-monospace, monospace`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const firstColumn = Math.floor((cx - radius * 1.3) / cellWidth);
  const lastColumn = Math.ceil((cx + radius * 1.3) / cellWidth);
  const firstRow = Math.floor((cy - radius * 1.16) / cellHeight);
  const lastRow = Math.ceil((cy + radius * 1.16) / cellHeight);
  const flickerStep = Math.floor(time * 5);

  for (let row = firstRow; row <= lastRow; row += 1) {
    for (let column = firstColumn; column <= lastColumn; column += 1) {
      const x = column * cellWidth + cellWidth / 2;
      const y = row * cellHeight + cellHeight / 2;
      const point = { x, y };
      const faceIndex = faces.findIndex((face) => containsPoint(point, face));
      if (faceIndex < 0) continue;

      const u = (x - (cx - radius)) / (radius * 2);
      const v = (y - (cy - radius * 1.08)) / (radius * 2.16);
      const wave = 0.5 + 0.5 * Math.sin(u * 14 - v * 10 + time * 1.05);
      const bands = 0.5 + 0.5 * Math.sin(v * 42 - time * 0.7);
      const edge = Math.min(u, v, 1 - u, 1 - v);
      const tone = Math.max(0.12, Math.min(0.98, 0.18 + (1 - v) * 0.2 + wave * 0.34 + bands * 0.12 + edge * 0.3));
      const hash = Math.sin((column + 13) * 12.9898 + (row + 7) * 78.233 + flickerStep * 39.425) * 43758.5453;
      const sparkle = hash - Math.floor(hash);
      const flicker = sparkle > 0.994;
      const glyphIndex = Math.min(glyphs.length - 1, Math.floor(tone * glyphs.length));
      const glyph = flicker ? (glyphIndex > 9 ? '◆' : '+') : glyphs[glyphIndex];
      const cursorStrength = pointer.inside
        ? Math.max(0, 1 - Math.hypot(pointer.x - x, pointer.y - y) / (mobile ? 94 : 138))
        : 0;
      const alpha = Math.min(0.96, 0.4 + tone * 0.48 + cursorStrength * 0.28);
      const baseColor = faceIndex === 0 ? `rgba(230, 233, 240, ${alpha})` : `rgba(180, 184, 195, ${alpha})`;
      context.fillStyle = cursorStrength > 0.22
        ? `rgba(165, 243, 252, ${alpha})`
        : faceIndex === 2 && tone > 0.72 ? `rgba(196, 181, 253, ${alpha})` : baseColor;
      context.fillText(glyph, x, y);
    }
  }

  const strokeFaces = (color: string, offsetX = 0) => {
    context.save();
    context.translate(offsetX, 0);
    context.strokeStyle = color;
    context.lineWidth = 1;
    for (const face of faces) {
      context.beginPath();
      face.forEach((point, index) => {
        if (index === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      context.closePath();
      context.stroke();
    }
    context.restore();
  };
  strokeFaces('rgba(125, 211, 252, 0.22)', -0.8);
  strokeFaces('rgba(212, 212, 216, 0.42)');
  strokeFaces('rgba(196, 181, 253, 0.18)', 0.8);

  const core = radius * 0.28;
  context.beginPath();
  context.moveTo(cx, cy - core * 0.82);
  context.lineTo(cx + core, cy);
  context.lineTo(cx, cy + core * 0.82);
  context.lineTo(cx - core, cy);
  context.closePath();
  context.fillStyle = 'rgba(9, 9, 9, 0.72)';
  context.fill();
  context.strokeStyle = 'rgba(125, 211, 252, 0.76)';
  context.lineWidth = 1.2;
  context.stroke();
  context.shadowColor = 'rgba(125, 211, 252, 0.72)';
  context.shadowBlur = 16;
  context.fillStyle = 'rgba(240, 249, 255, 0.95)';
  context.font = `bold ${mobile ? 19 : 23}px 'JetBrains Mono', ui-monospace, monospace`;
  context.fillText('◈', cx, cy);
  context.shadowBlur = 0;
  context.fillStyle = 'rgba(212, 212, 216, 0.72)';
  context.font = `500 ${mobile ? 8 : 9}px 'JetBrains Mono', ui-monospace, monospace`;
  context.fillText('SYSTEM / 01', cx, cy + core * 1.16);

  if (pointer.inside) {
    const glowRadius = mobile ? 104 : 148;
    const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, glowRadius);
    glow.addColorStop(0, 'rgba(125, 211, 252, 0.2)');
    glow.addColorStop(0.42, 'rgba(196, 181, 253, 0.1)');
    glow.addColorStop(1, 'rgba(125, 211, 252, 0)');
    context.globalCompositeOperation = 'screen';
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = 'source-over';
  }

  for (let y = 0; y < height; y += 5) {
    context.fillStyle = 'rgba(245, 245, 245, 0.018)';
    context.fillRect(0, y, width, 1);
  }
  if (!reducedMotion) {
    const scanY = (time * 24) % height;
    const scan = context.createLinearGradient(0, scanY - 8, 0, scanY + 8);
    scan.addColorStop(0, 'rgba(125, 211, 252, 0)');
    scan.addColorStop(0.5, 'rgba(125, 211, 252, 0.2)');
    scan.addColorStop(1, 'rgba(125, 211, 252, 0)');
    context.fillStyle = scan;
    context.fillRect(0, scanY - 8, width, 16);
  }
}

function HeroAsciiArt({ className }: { className: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !container || !context) return;

    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let lastDraw = 0;
    let visible = true;
    const pointer: Pointer = { x: 0, y: 0, inside: false };

    const draw = (timestamp = 0) => {
      if (!width || !height) return;
      drawAsciiSystem(context, width, height, reducedMotion ? 0 : timestamp / 1000, pointer, reducedMotion);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const animate = (timestamp: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (timestamp - lastDraw >= 32) {
        lastDraw = timestamp;
        draw(timestamp);
      }
      if (!reducedMotion) frame = window.requestAnimationFrame(animate);
    };

    const requestDraw = () => {
      if (reducedMotion) {
        draw();
      } else if (!frame && visible && !document.hidden) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      requestDraw();
    };

    const movePointer = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.inside = true;
      requestDraw();
    };
    const leavePointer = () => {
      pointer.inside = false;
      requestDraw();
    };
    const updateVisibility = () => {
      if (document.hidden || !visible) stop();
      else requestDraw();
    };
    const intersectionObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver((entries) => {
          visible = entries.some((entry) => entry.isIntersecting);
          updateVisibility();
        });
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    const repaintOnFontLoad = () => requestDraw();

    if (resizeObserver) resizeObserver.observe(container);
    else window.addEventListener('resize', resize, { passive: true });
    intersectionObserver?.observe(container);
    container.addEventListener('pointermove', movePointer, { passive: true });
    container.addEventListener('pointerleave', leavePointer, { passive: true });
    document.addEventListener('visibilitychange', updateVisibility);
    document.fonts?.addEventListener?.('loadingdone', repaintOnFontLoad);
    resize();

    return () => {
      stop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', resize);
      container.removeEventListener('pointermove', movePointer);
      container.removeEventListener('pointerleave', leavePointer);
      document.removeEventListener('visibilitychange', updateVisibility);
      document.fonts?.removeEventListener?.('loadingdone', repaintOnFontLoad);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      data-ascii-accent="hero"
      data-motion={reducedMotion ? 'reduced' : 'full'}
      className={`ascii-accent ascii-accent--hero ${className}`.trim()}
    >
      <canvas ref={canvasRef} className="ascii-canvas" />
    </div>
  );
}

export function AsciiAccent({
  variant,
  className = '',
}: {
  variant: AsciiAccentVariant;
  className?: string;
}) {
  if (variant === 'hero') return <HeroAsciiArt className={className} />;

  return (
    <span
      aria-hidden="true"
      data-ascii-accent="section"
      className={`ascii-accent ascii-accent--section ${className}`.trim()}
    >
      {'//'}
    </span>
  );
}
