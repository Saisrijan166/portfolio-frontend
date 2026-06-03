import { useState, useEffect } from 'react';
import { DEVELOP_DURATION_MS } from '../constants';

export type DevelopState = 'blank' | 'developing' | 'revealed';

export function useDevelopSequence(isIntersecting: boolean, delayMs: number) {
  const [state, setState] = useState<DevelopState>('blank');

  useEffect(() => {
    if (isIntersecting && state === 'blank') {
      const timer = setTimeout(() => {
        setState('developing');
        
        setTimeout(() => {
          setState('revealed');
        }, DEVELOP_DURATION_MS);
      }, delayMs);
      
      return () => clearTimeout(timer);
    }
  }, [isIntersecting, state, delayMs]);

  return state;
}
