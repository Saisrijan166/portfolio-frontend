'use client';

import { useEffect, useRef } from 'react';

export function useCustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip on touch-only devices
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(hover: none)').matches) return;

    let ax = -200, ay = -200, tx = -200, ty = -200;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      // Dot follows cursor exactly
      if (dotRef.current) {
        dotRef.current.style.left = `${tx}px`;
        dotRef.current.style.top  = `${ty}px`;
      }
    };

    const loop = () => {
      // Ring lags behind for smooth feel
      ax += (tx - ax) * 0.14;
      ay += (ty - ay) * 0.14;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${ax}px`;
        cursorRef.current.style.top  = `${ay}px`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return { cursorRef, dotRef };
}
