import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const GLYPHS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF';
const FONT_SIZE_PX = 14;
const FRAME_INTERVAL_MS = 1000 / 18; // calm, low-CPU frame rate
const TRAIL_ALPHA = 0.09; // lower = longer trails
const RESET_CHANCE = 0.975; // how often a column restarts after leaving the screen

function readCssColor(variable: string, fallback: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}

function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? '0';
}

/**
 * Decorative "matrix" rain drawn on a canvas.
 * - pauses when off-screen or when the tab is hidden;
 * - draws one static frame if the user prefers reduced motion;
 * - colors come from the design tokens (--color-accent, --color-canvas).
 */
export function MatrixRain({ className = '' }: { readonly className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const accent = readCssColor('--color-accent', '#20b76a');
    const background = readCssColor('--color-canvas', '#080a09');

    let columns: number[] = [];
    let frameId = 0;
    let lastFrameAt = 0;
    let isVisible = true;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.font = `${FONT_SIZE_PX}px "JetBrains Mono", monospace`;

      const columnCount = Math.ceil(width / FONT_SIZE_PX);
      const rowCount = Math.ceil(height / FONT_SIZE_PX);
      // Random start rows so the rain is already "falling" on the first frame.
      columns = Array.from({ length: columnCount }, () => Math.floor(Math.random() * rowCount));
    };

    const drawFrame = () => {
      const { width, height } = canvas.getBoundingClientRect();
      context.fillStyle = background;
      context.globalAlpha = TRAIL_ALPHA;
      context.fillRect(0, 0, width, height);
      context.globalAlpha = 1;
      context.fillStyle = accent;

      columns.forEach((row, index) => {
        const y = row * FONT_SIZE_PX;
        context.fillText(randomGlyph(), index * FONT_SIZE_PX, y);
        columns[index] = y > height && Math.random() > RESET_CHANCE ? 0 : row + 1;
      });
    };

    const loop = (time: number) => {
      frameId = requestAnimationFrame(loop);
      if (!isVisible || document.hidden || time - lastFrameAt < FRAME_INTERVAL_MS) return;
      lastFrameAt = time;
      drawFrame();
    };

    resize();

    if (prefersReducedMotion) {
      // A single, already "settled" frame instead of an animation.
      for (let i = 0; i < 60; i += 1) drawFrame();
    } else {
      frameId = requestAnimationFrame(loop);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? true;
    });
    visibilityObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none block ${className}`} />;
}
