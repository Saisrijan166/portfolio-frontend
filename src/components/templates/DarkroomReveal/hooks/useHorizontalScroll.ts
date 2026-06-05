'use client';

import { useRef, useEffect, useState, useCallback } from 'react';

interface ScrollState { x: number; maxX: number; progress: number; }

export function useHorizontalScroll(trackRef: React.RefObject<HTMLElement | null>, isModalOpen: boolean = false) {
  const [scroll, setScroll] = useState<ScrollState>({ x: 0, maxX: 0, progress: 0 });
  const xRef   = useRef(0);
  const velRef = useRef(0);
  const rafRef = useRef<number>(0);
  const drag   = useRef({ active: false, startClientX: 0, startScrollX: 0 });

  const getMax = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 0;
    return Math.max(0, el.scrollWidth - window.innerWidth);
  }, [trackRef]);

  const commit = useCallback((raw: number) => {
    const max     = getMax();
    const clamped = Math.max(0, Math.min(raw, max));
    xRef.current  = clamped;
    const el = trackRef.current;
    if (el) el.style.transform = `translateX(${-clamped}px)`;
    setScroll({ x: clamped, maxX: max, progress: max > 0 ? clamped / max : 0 });
  }, [trackRef, getMax]);

  // RAF inertia loop
  useEffect(() => {
    let alive = true;
    const loop = () => {
      if (!alive) return;
      if (!drag.current.active && Math.abs(velRef.current) > 0.4) {
        velRef.current *= 0.9;
        commit(xRef.current + velRef.current);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => { alive = false; cancelAnimationFrame(rafRef.current); };
  }, [commit]);

  // Wheel
  useEffect(() => {
    if (isModalOpen) return;
    const fn = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      velRef.current = Math.max(-90, Math.min(90, velRef.current + delta * 0.9));
    };
    window.addEventListener('wheel', fn, { passive: false });
    return () => window.removeEventListener('wheel', fn);
  }, [isModalOpen]);

  // Pointer drag (covers mouse + touch)
  useEffect(() => {
    if (isModalOpen) return;
    const onDown = (e: PointerEvent) => {
      drag.current = { active: true, startClientX: e.clientX, startScrollX: xRef.current };
      velRef.current = 0;
      (e.target as HTMLElement)?.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!drag.current.active) return;
      const dx = drag.current.startClientX - e.clientX;
      velRef.current = dx * 0.04;
      commit(drag.current.startScrollX + dx);
    };
    const onUp = () => { drag.current.active = false; };

    window.addEventListener('pointerdown',   onDown);
    window.addEventListener('pointermove',   onMove);
    window.addEventListener('pointerup',     onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointerdown',   onDown);
      window.removeEventListener('pointermove',   onMove);
      window.removeEventListener('pointerup',     onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [commit, isModalOpen]);

  // Arrow keys
  useEffect(() => {
    if (isModalOpen) return;
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { velRef.current = Math.min(velRef.current + 55, 90); e.preventDefault(); }
      if (e.key === 'ArrowLeft')  { velRef.current = Math.max(velRef.current - 55, -90); e.preventDefault(); }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [isModalOpen]);

  return scroll;
}
