'use client';
import { createContext, useCallback, useContext, useEffect, useRef } from 'react';

const BurstContext = createContext(() => {});
export const useBurst = () => useContext(BurstContext);

const COLORS = ['#e5254b', '#f1e4cc', '#ff8a5c', '#ffffff', '#ff9ec4'];

// A full-screen canvas; call burst(x, y, count) from anywhere to throw sparkles.
export default function ConfettiProvider({ children }) {
  const canvas = useRef(null);
  const parts = useRef([]);
  const running = useRef(false);

  const tick = useCallback(() => {
    const cv = canvas.current;
    if (!cv) return;
    const cx = cv.getContext('2d');
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.current = parts.current.filter((p) => p.l-- > 0);
    parts.current.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.07;
      p.vx *= 0.985;
      cx.globalAlpha = Math.min(1, p.l / 40);
      cx.fillStyle = p.c;
      cx.fillRect(p.x, p.y, 3.5, 3.5);
    });
    if (parts.current.length) requestAnimationFrame(tick);
    else running.current = false;
  }, []);

  const burst = useCallback(
    (x, y, n = 60) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.28;
        const v = Math.random() * 6 + 1.5;
        parts.current.push({
          x, y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          l: 80 + Math.random() * 30,
          c: COLORS[i % COLORS.length],
        });
      }
      if (!running.current) {
        running.current = true;
        requestAnimationFrame(tick);
      }
    },
    [tick]
  );

  useEffect(() => {
    const resize = () => {
      if (!canvas.current) return;
      canvas.current.width = window.innerWidth;
      canvas.current.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <BurstContext.Provider value={burst}>
      <canvas id="fx" ref={canvas} />
      {children}
    </BurstContext.Provider>
  );
}
