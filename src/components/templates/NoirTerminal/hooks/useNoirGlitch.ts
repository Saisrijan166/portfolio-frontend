import { useState, useEffect, useRef } from 'react';
import { GLITCH_DURATION, GLITCH_INITIAL, GLITCH_LOOP_MIN, GLITCH_LOOP_VARIANCE } from '../constants';

export function useNoirGlitch() {
  const [glitch, setGlitch] = useState(false);
  const glitchRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let loopTimeout: ReturnType<typeof setTimeout> | null = null;
    const triggerGlitch = () => {
      setGlitch(true);
      glitchRef.current = setTimeout(() => setGlitch(false), GLITCH_DURATION);
      loopTimeout = setTimeout(triggerGlitch, GLITCH_LOOP_MIN + Math.random() * GLITCH_LOOP_VARIANCE);
    };
    const initial = setTimeout(triggerGlitch, GLITCH_INITIAL);
    return () => {
      clearTimeout(initial);
      if (loopTimeout) clearTimeout(loopTimeout);
      if (glitchRef.current) clearTimeout(glitchRef.current);
    };
  }, []);

  return glitch;
}
