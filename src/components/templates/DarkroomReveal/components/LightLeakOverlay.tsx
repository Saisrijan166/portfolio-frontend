import React from 'react';
import styles from '../DarkroomReveal.module.css';

export function LightLeakOverlay() {
  return (
    <div className={styles.lightLeakOverlay}>
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <div className={styles.blob3} />
    </div>
  );
}
