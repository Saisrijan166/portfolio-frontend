import React from 'react';
import styles from '../DarkroomReveal.module.css';
import { PolaroidItem } from '../types';
import { PolaroidCard } from './PolaroidCard';
import { usePolaroidReveal } from '../hooks/usePolaroidReveal';

interface DarkroomSceneProps {
  items: PolaroidItem[];
  onLift: (item: PolaroidItem) => void;
  liftedItemId: string | null;
  isDuplicated?: boolean;
}

export function DarkroomScene({ items, onLift, liftedItemId, isDuplicated }: DarkroomSceneProps) {
  const { revealedSet, observe } = usePolaroidReveal(0.2);

  return (
    <div className={styles.darkroomScene}>
      <div className={styles.polaroidGrid}>
        {items.map((item, index) => {
          const isRevealed = revealedSet.has(item.id) || isDuplicated;
          return (
            <div key={`${item.id}-${index}`} ref={observe} data-id={item.id} className={styles.gridCell}>
              <PolaroidCard
                item={item}
                index={index}
                onLift={onLift}
                isLifted={liftedItemId === item.id}
                isIntersecting={!!isRevealed}
                forceRevealed={isDuplicated}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
