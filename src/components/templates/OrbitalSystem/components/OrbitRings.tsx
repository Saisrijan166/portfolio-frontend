import React, { useMemo, useEffect, useState } from 'react';
import { ThemeType } from '../types';
import { THEME_COLORS, TIERS } from '../constants';

interface OrbitRingsProps {
  theme: ThemeType;
  isFocused: boolean;
}

export const OrbitRings: React.FC<OrbitRingsProps> = React.memo(({ theme, isFocused }) => {
  const strokeColor = THEME_COLORS[theme].rings;
  const [dimensions, setDimensions] = useState({ vw: 1000, vh: 1000 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        vw: window.innerWidth,
        vh: window.innerHeight
      });
    };
    
    // Initial dimensions
    updateDimensions();

    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const rings = useMemo(() => {
    const minDim = Math.min(dimensions.vw, dimensions.vh);
    const isMobile = dimensions.vw < 640;
    const multiplier = minDim * (isMobile ? 0.7 : 1);

    return TIERS.map((tier, index) => {
      const radius = tier.radiusPct * multiplier;
      return {
        r: radius,
        dash: index < 2 ? '4 8' : '2 6'
      };
    });
  }, [dimensions]);

  return (
    <svg
      className="absolute top-0 left-0 w-full h-full pointer-events-none transition-opacity duration-500 ease-in-out"
      style={{ zIndex: 1, opacity: isFocused ? 0 : 1 }}
    >
      <g transform={`translate(${dimensions.vw / 2}, ${dimensions.vh / 2})`}>
        {rings.map((ring, i) => (
          <circle
            key={i}
            cx="0"
            cy="0"
            r={ring.r}
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.5"
            strokeDasharray={ring.dash}
          />
        ))}
      </g>
    </svg>
  );
});

OrbitRings.displayName = 'OrbitRings';
