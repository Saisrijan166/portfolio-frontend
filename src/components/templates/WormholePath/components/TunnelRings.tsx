import React from 'react';
import { RING_SPACING, THEME_COSMOS_RINGS, THEME_PAPER_RINGS } from '../constants';

interface TunnelRingsProps {
  theme: string;
  ringCount: number;
}

export const TunnelRings: React.FC<TunnelRingsProps> = React.memo(({ theme, ringCount }) => {
  const colors = theme === 'cosmos' ? THEME_COSMOS_RINGS : THEME_PAPER_RINGS;

  return (
    <>
      {Array.from({ length: ringCount }).map((_, i) => {
        const z = -(i * RING_SPACING);
        const color = colors[i % colors.length];
        const animDuration = 8 + i * 0.3;
        const animDirection = i % 2 === 0 ? 'normal' : 'reverse';
        
        // CSS rotation only on cosmos
        const animationStyle = theme === 'cosmos' 
          ? { animation: `ring-spin ${animDuration}s linear infinite ${animDirection}` }
          : {};

        return (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 box-border border-2 rounded-full ring-container"
            style={{
              width: '600px',
              height: '600px',
              borderColor: color,
              transform: `translate(-50%, -50%) translateZ(${z}px)`,
              transformOrigin: 'center center',
              '--z': `${z}px`,
              ...animationStyle
            } as any}
          >
            {/* Inner rings */}
            <div 
              className="absolute top-1/2 left-1/2 box-border border rounded-full"
              style={{
                width: '80%', height: '80%', borderColor: color, opacity: 0.6,
                transform: 'translate(-50%, -50%)'
              }}
            />
            <div 
              className="absolute top-1/2 left-1/2 box-border border rounded-full"
              style={{
                width: '60%', height: '60%', borderColor: color, opacity: 0.4,
                transform: 'translate(-50%, -50%)'
              }}
            />
          </div>
        );
      })}
    </>
  );
});

TunnelRings.displayName = 'TunnelRings';
