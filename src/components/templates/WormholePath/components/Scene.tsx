import React, { useMemo } from 'react';
import { PortfolioData } from '../../shared/types';
import { useWormholeScroll } from '../hooks/useWormholeScroll';
import { HUD } from './HUD';
import { TunnelRings } from './TunnelRings';
import { SectionGates } from './SectionGates';
import { ContentPanels } from './ContentPanels';
import { ParticleStream } from './ParticleStream';
import { getWormholeLayout } from '../constants';

interface SceneProps {
  data: PortfolioData;
  theme: string;
  onToggleTheme: () => void;
  isPreview?: boolean;
}

export const Scene: React.FC<SceneProps> = ({ data, theme, onToggleTheme, isPreview }) => {
  const layout = useMemo(() => getWormholeLayout(data), [data]);
  const { sceneRef, activeSectionId, scrollProgress, scrollToSection } = useWormholeScroll({ isPreview, layout });

  return (
    <div 
      className="absolute inset-0 overflow-hidden"
      style={{ perspective: '800px', perspectiveOrigin: '50% 50%' }}
    >
      <div
        ref={sceneRef}
        className="absolute inset-0"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <TunnelRings theme={theme} ringCount={layout.ringCount} />
        <SectionGates theme={theme} sections={layout.sections} />
        <ContentPanels data={data} theme={theme} layout={layout} isPreview={isPreview} />
      </div>

      <ParticleStream theme={theme} isPreview={isPreview} />
      
      <HUD 
        data={data} 
        activeSectionId={activeSectionId} 
        scrollProgress={scrollProgress}
        scrollToSection={scrollToSection}
        theme={theme}
        onToggleTheme={onToggleTheme}
        sections={layout.sections}
      />
    </div>
  );
};
