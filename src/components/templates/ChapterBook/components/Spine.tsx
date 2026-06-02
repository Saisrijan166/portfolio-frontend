import React from 'react';
import { TOTAL_SPREADS, STYLES } from '../constants';
import type { PortfolioData } from '../types';

interface SpineProps {
  data: PortfolioData;
  currentSpread: number;
  themeStyles: typeof STYLES.light | typeof STYLES.dark;
}

export default function Spine({ data, currentSpread, themeStyles }: SpineProps) {
  return (
    <div className={STYLES.spine}>
      <div className={STYLES.spineText}>
        {data.identity.name || 'PORTFOLIO'}
      </div>
      <div className={STYLES.spineTicks}>
        {Array.from({ length: TOTAL_SPREADS }).map((_, i) => (
          <div
            key={i}
            className={`${STYLES.spineTick} ${
              i === currentSpread ? themeStyles.spineTickActive : themeStyles.spineTickInactive
            }`}
          />
        ))}
      </div>
      <div className={STYLES.spineText}>
        1–{TOTAL_SPREADS * 2}
      </div>
    </div>
  );
}
