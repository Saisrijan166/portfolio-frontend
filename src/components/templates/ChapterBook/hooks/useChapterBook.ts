import { useState, useCallback, useEffect } from 'react';
import { TOTAL_SPREADS } from '../constants';

export type TurnDirection = 'forward' | 'backward' | null;

export function useChapterBook(isPreview: boolean) {
  const [currentSpread, setCurrentSpread] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [turnDirection, setTurnDirection] = useState<TurnDirection>(null);

  const turnPage = useCallback((direction: 'forward' | 'backward') => {
    if (isPreview || isTurning) return;

    if (direction === 'forward' && currentSpread < TOTAL_SPREADS - 1) {
      setTurnDirection('forward');
      setIsTurning(true);
      // Halfway through the animation, switch the underlying spread
      setTimeout(() => {
        setCurrentSpread(prev => prev + 1);
      }, 300);
      
      setTimeout(() => {
        setIsTurning(false);
        setTurnDirection(null);
      }, 600);
    } else if (direction === 'backward' && currentSpread > 0) {
      setTurnDirection('backward');
      setIsTurning(true);
      
      setTimeout(() => {
        setCurrentSpread(prev => prev - 1);
      }, 300);

      setTimeout(() => {
        setIsTurning(false);
        setTurnDirection(null);
      }, 600);
    }
  }, [currentSpread, isTurning, isPreview]);

  const handleNext = useCallback(() => turnPage('forward'), [turnPage]);
  const handlePrev = useCallback(() => turnPage('backward'), [turnPage]);

  useEffect(() => {
    if (isPreview) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, isPreview]);

  return {
    currentSpread,
    isTurning,
    turnDirection,
    handleNext,
    handlePrev,
  };
}
