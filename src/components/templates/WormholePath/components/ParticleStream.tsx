import React from 'react';
import { useParticles } from '../hooks/useParticles';

interface ParticleStreamProps {
  theme: string;
  isPreview?: boolean;
}

export const ParticleStream: React.FC<ParticleStreamProps> = React.memo(({ theme, isPreview }) => {
  const containerRef = useParticles({ isPreview, theme });

  if (theme !== 'cosmos') return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[100]"
    />
  );
});

ParticleStream.displayName = 'ParticleStream';
