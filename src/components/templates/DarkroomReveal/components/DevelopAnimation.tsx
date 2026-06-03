import React from 'react';
import styles from '../DarkroomReveal.module.css';
import { DevelopState } from '../hooks/useDevelopSequence';

interface DevelopAnimationProps {
  state: DevelopState;
}

export function DevelopAnimation({ state }: DevelopAnimationProps) {
  if (state === 'revealed') return null;

  return (
    <div className={`${styles.developerWash} ${state === 'developing' ? styles.isDeveloping : ''}`}>
    </div>
  );
}
