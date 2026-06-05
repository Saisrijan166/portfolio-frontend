'use client';

import { useState, useEffect, useRef } from 'react';

export type DevelopState = 'blank' | 'developing' | 'revealed';

export function useDevelopSequence(trigger: boolean, delayMs: number = 0): DevelopState {
  const [state, setState] = useState<DevelopState>('blank');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasRun   = useRef(false);

  useEffect(() => {
    if (!trigger || hasRun.current) return;
    hasRun.current = true;

    timerRef.current = setTimeout(() => {
      setState('developing');
      // After animation duration (1200ms), mark as revealed
      timerRef.current = setTimeout(() => {
        setState('revealed');
      }, 1250);
    }, delayMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [trigger, delayMs]);

  return state;
}
