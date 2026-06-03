import { useState, useEffect } from 'react';
import { PolaroidItem } from '../types';

export function useLiftedPolaroid(items: PolaroidItem[]) {
  const [liftedItem, setLiftedItem] = useState<PolaroidItem | null>(null);

  const clearLifted = () => setLiftedItem(null);

  useEffect(() => {
    if (!liftedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearLifted();
      } else if (e.key === 'ArrowLeft') {
        const index = items.findIndex(item => item.id === liftedItem.id);
        if (index > 0) setLiftedItem(items[index - 1]);
      } else if (e.key === 'ArrowRight') {
        const index = items.findIndex(item => item.id === liftedItem.id);
        if (index < items.length - 1) setLiftedItem(items[index + 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [liftedItem, items]);

  return { liftedItem, setLiftedItem, clearLifted };
}
