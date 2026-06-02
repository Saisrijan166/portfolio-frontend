import React from 'react';
import { SPATIAL_CLASSES } from '../constants';
import type { SpatialTokens } from '../types';

interface AmbientBackgroundProps {
  tokens: SpatialTokens;
}

export const AmbientBackground = React.memo(function AmbientBackground({ tokens }: AmbientBackgroundProps) {
  return (
    <div className={SPATIAL_CLASSES.ambientRoot}>
      <div className={`${SPATIAL_CLASSES.ambientA} ${tokens.ambientA}`} />
      <div className={`${SPATIAL_CLASSES.ambientB} ${tokens.ambientB}`} />
      <div
        className={SPATIAL_CLASSES.ambientGrid}
        style={{
          backgroundImage: `radial-gradient(circle, ${tokens.gridDotColor} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
});
