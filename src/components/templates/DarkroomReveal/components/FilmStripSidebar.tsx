import React from 'react';
import styles from '../DarkroomReveal.module.css';

export function FilmStripSidebar() {
  const holes = Array.from({ length: 100 }); // Enough to cover screen
  
  return (
    <>
      <div className={`${styles.filmStrip} ${styles.filmStripLeft}`}>
        {holes.map((_, i) => (
          <div key={`l-${i}`} className={styles.sprocketHole} style={{ top: `${i * 28 + 10}px` }} />
        ))}
      </div>
      <div className={`${styles.filmStrip} ${styles.filmStripRight}`}>
        {holes.map((_, i) => (
          <div key={`r-${i}`} className={styles.sprocketHole} style={{ top: `${i * 28 + 10}px` }} />
        ))}
      </div>
    </>
  );
}
