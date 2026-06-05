'use client';

import { useState, useEffect, useCallback } from 'react';
import { PolaroidItem } from '../types';

export function useLiftedPolaroid(items: PolaroidItem[]) {
  const [liftedItem, setLiftedItemState] = useState<PolaroidItem | null>(null);

  const setLiftedItem = useCallback((item: PolaroidItem) => {
    setLiftedItemState(item);
  }, []);

  const clearLifted = useCallback(() => {
    setLiftedItemState(null);
  }, []);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') clearLifted();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clearLifted]);

  // Prevent body scroll when modal open
  useEffect(() => {
    if (liftedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [liftedItem]);

  return { liftedItem, setLiftedItem, clearLifted };
}
