import React, { useState, useMemo, useCallback, useEffect } from 'react';
import type { PortfolioData } from '../shared/types';
import { useTemplateTheme } from '../shared/useTemplateTheme';
import { ThemeType, OrbitalNode } from './types';
import { THEME_COLORS } from './constants';
import { calculateInitialNodes } from './utils/orbitCalculations';
import { useOrbitalAnimation } from './hooks/useOrbitalAnimation';
import { CanvasLayer } from './components/CanvasLayer';
import { OrbitRings } from './components/OrbitRings';
import { Sun } from './components/Sun';
import { PlanetSystem } from './components/PlanetSystem';
import { DetailPanel } from './components/DetailPanel';
import { UIChrome } from './components/UIChrome';

interface OrbitalSystemProps {
  data: PortfolioData;
  isPreview?: boolean;
}

const OrbitalSystem: React.FC<OrbitalSystemProps> = ({ data, isPreview = false }) => {
  // Theme management
  const { theme, toggleTheme } = useTemplateTheme('orbital-theme');
  const activeTheme = (theme === 'dark' ? 'cosmos' : 'paper') as ThemeType;
  const tColors = THEME_COLORS[activeTheme];

  // State
  const [isPaused, setIsPaused] = useState(isPreview);
  const [focusedNode, setFocusedNode] = useState<OrbitalNode | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Initialize nodes once based on data
  const initialNodes = useMemo(() => calculateInitialNodes(data), [data]);

  const handleUnfocus = useCallback(() => {
    setFocusedNode(null);
    setIsPaused(isPreview); // Resume only if not preview
  }, [isPreview]);

  // Window resize tracking for mobile check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && focusedNode) {
        handleUnfocus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedNode, handleUnfocus]);

  // Inject CSS once
  useEffect(() => {
    const styleId = 'orbital-system-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.innerHTML = `
        @keyframes sunPulse {
          0% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.05); }
          100% { transform: translate(-50%, -50%) scale(1); }
        }
        .sun-pulse {
          animation: sunPulse 3s ease-in-out infinite;
        }
      `;
      document.head.appendChild(style);
    }
    // No cleanup so we don't re-inject on unmount/remount
  }, []);

  // Main animation hook
  const { positions, trailsRef } = useOrbitalAnimation(
    initialNodes,
    isPreview,
    isPaused
  );

  // Handlers
  const handlePlanetClick = useCallback((node: OrbitalNode) => {
    if (focusedNode?.id === node.id) {
      handleUnfocus();
    } else {
      setFocusedNode(node);
      setIsPaused(true);
    }
  }, [focusedNode, handleUnfocus]);

  const handleSunClick = useCallback(() => {
    const sunNode: OrbitalNode = {
      id: 'sun',
      type: 'sun',
      data: data.identity,
      tier: 0,
      speed: 0,
      radiusBase: 0,
      baseAngle: 0,
      label: 'Identity',
      size: 80
    };
    handlePlanetClick(sunNode);
  }, [data.identity, handlePlanetClick]);

  const togglePause = useCallback(() => {
    if (!focusedNode) {
      setIsPaused(prev => !prev);
    }
  }, [focusedNode]);

  return (
    <div 
      className="relative w-full h-screen overflow-hidden transition-colors duration-500 font-sans"
      style={{ background: tColors.bg }}
    >
      <div 
        className="w-full h-full origin-center transition-transform duration-500"
        style={{ transform: isPreview ? 'scale(0.6)' : 'scale(1)' }}
      >
        <CanvasLayer 
          nodes={initialNodes} 
          trailsRef={trailsRef} 
          theme={activeTheme} 
          isPreview={isPreview} 
        />
        
        <OrbitRings 
          theme={activeTheme} 
          isFocused={!!focusedNode} 
        />
        
        <Sun 
          identity={data.identity} 
          theme={activeTheme} 
          onClick={handleSunClick}
          isFocused={!!focusedNode && focusedNode.type !== 'sun'}
        />
        
        <PlanetSystem 
          nodes={initialNodes}
          positions={positions}
          theme={activeTheme}
          focusedNode={focusedNode}
          onPlanetClick={handlePlanetClick}
          onPlanetHover={(hovering) => setIsPaused(focusedNode ? true : hovering)}
          isMobile={isMobile}
        />
      </div>

      <UIChrome 
        identity={data.identity}
        theme={activeTheme}
        baseTheme={theme}
        onToggleTheme={toggleTheme}
        isPaused={isPaused}
        onTogglePause={togglePause}
        isFocused={!!focusedNode}
        isMobile={isMobile}
      />

      {focusedNode && (
        <DetailPanel 
          node={focusedNode} 
          theme={activeTheme} 
          onClose={handleUnfocus} 
        />
      )}
    </div>
  );
};

export default OrbitalSystem;
