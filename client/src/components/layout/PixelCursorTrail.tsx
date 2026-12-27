import { useEffect, useRef } from 'react';

const DOT_COUNT = 6;
const COLORS = ['#ffe082', '#ff9e5e', '#ff6fa3', '#7dd3fc', '#a78bfa', '#ffe082'];

/*
 * Lightweight pixel cursor trail using plain DOM refs (zero React re-renders per mouse move).
 * Disabled automatically on touch devices and when prefers-reduced-motion is enabled.
 */
export function PixelCursorTrail() {
  const dotsRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) {
      return;
    }

    const positions = Array.from({ length: DOT_COUNT }, () => ({ x: -100, y: -100 }));
    let targetX = -100;
    let targetY = -100;
    let active = false;
    let rafId = 0;

    function handleMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      active = true;
    }

    function handleLeave() {
      active = false;
    }

    function animate() {
      let leadX = targetX;
      let leadY = targetY;

      for (let i = 0; i < DOT_COUNT; i++) {
        const pos = positions[i];
        pos.x += (leadX - pos.x) * (i === 0 ? 0.45 : 0.32);
        pos.y += (leadY - pos.y) * (i === 0 ? 0.45 : 0.32);
        leadX = pos.x;
        leadY = pos.y;

        const el = dotsRef.current[i];
        if (el) {
          const scale = 1 - i * 0.11;
          const opacity = active ? (1 - i / DOT_COUNT) * 0.72 : 0;
          el.style.transform = `translate3d(${pos.x + 10}px, ${pos.y + 10}px, 0) scale(${scale})`;
          el.style.opacity = String(opacity);
        }
      }

      rafId = window.requestAnimationFrame(animate);
    }

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div aria-hidden="true">
      {COLORS.map((color, index) => (
        <span
          key={index}
          ref={(el) => {
            dotsRef.current[index] = el;
          }}
          className="pixel-trail-dot"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}
