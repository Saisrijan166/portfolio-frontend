import React from 'react';
import { PortfolioData } from '../../shared/types';
import { useWormholeScroll } from '../hooks/useWormholeScroll';
import { HUD } from './HUD';
import { TunnelRings } from './TunnelRings';
import { SectionGates } from './SectionGates';
import { ContentPanels } from './ContentPanels';
import { ParticleStream } from './ParticleStream';

interface SceneProps {
  data: PortfolioData;
  theme: string;
  onToggleTheme: () => void;
  isPreview?: boolean;
}

export const Scene: React.FC<SceneProps> = ({ data, theme, onToggleTheme, isPreview }) => {
  const { sceneRef, activeSectionId, scrollProgress, scrollToSection } = useWormholeScroll({ isPreview });

  return (
    <div 
      className="absolute inset-0 overflow-hidden"
      style={{ perspective: '800px', perspectiveOrigin: '50% 50%' }}
    >
      <div
        id="scene"
        ref={sceneRef}
        className="absolute inset-0"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <TunnelRings theme={theme} />
        <SectionGates theme={theme} />
        <ContentPanels data={data} theme={theme} isPreview={isPreview} />
      </div>

      <ParticleStream theme={theme} isPreview={isPreview} />
      
      <HUD 
        data={data} 
        activeSectionId={activeSectionId} 
        scrollProgress={scrollProgress}
        scrollToSection={scrollToSection}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
    </div>
  );
};
