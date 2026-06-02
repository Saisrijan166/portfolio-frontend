import React, { useMemo, useState, useCallback, useEffect } from 'react';
import type { PortfolioData } from '../shared/types';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useConstellation } from './hooks/useConstellation';
import { useConstellationTheme } from './hooks/useConstellationTheme';
import { mapPortfolioDataToNodes } from './utils/dataMapper';
import { Starfield } from './components/Starfield';
import { NodeItem } from './components/NodeItem';
import { Connectors } from './components/Connectors';
import { ClusterLabels } from './components/ClusterLabels';
import { DetailCard } from './components/DetailCard';
import { MiniMap } from './components/MiniMap';
import { HUD } from './components/HUD';
import { WORLD_WIDTH, WORLD_HEIGHT, COSMOS_COLORS, PAPER_COLORS } from './constants';
import type { ConstellationNode } from './types';

interface ConstellationFieldProps {
  data: PortfolioData;
  isPreview?: boolean;
}

export default function ConstellationField({ data, isPreview = false }: ConstellationFieldProps) {
  const { theme, toggleTheme } = useConstellationTheme();
  
  const {
    viewport,
    isDragging,
    isReady,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    setPanZoom,
    resetView
  } = useConstellation(isPreview);

  // Parse nodes once
  const nodes = useMemo(() => mapPortfolioDataToNodes(data), [data]);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const handleNodeClick = useCallback((nodeId: string) => {
    setSelectedNodeId(prev => prev === nodeId ? null : nodeId);
  }, []);

  const closeCard = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  // Close card when panning
  useEffect(() => {
    if (isDragging && selectedNodeId) {
      setSelectedNodeId(null);
    }
  }, [isDragging, selectedNodeId]);

  const isDark = theme === 'dark';
  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  return (
    <div
      id="constellation-root"
      className="relative w-screen h-screen overflow-hidden selection:bg-white/20"
      style={{ backgroundColor: isDark ? COSMOS_COLORS.bg : PAPER_COLORS.bg }}
    >
      <Starfield theme={theme} isPreview={isPreview} />

      <HUD 
        data={data}
        theme={theme}
        zoom={viewport.zoom}
        toggleTheme={toggleTheme}
        resetView={resetView}
      />

      <ThemeToggle
        theme={theme}
        onToggle={toggleTheme}
        variant="constellation"
      />

      {/* World Space Container */}
      <div
        id="field"
        className="absolute top-0 left-0"
        style={{
          width: WORLD_WIDTH,
          height: WORLD_HEIGHT,
          transform: `translate(${viewport.panX}px, ${viewport.panY}px) scale(${viewport.zoom})`,
          transformOrigin: '0 0',
          cursor: isDragging ? 'grabbing' : 'grab',
          touchAction: 'none'
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <ClusterLabels theme={theme} isReady={isReady} />
        <Connectors nodes={nodes} theme={theme} isReady={isReady} />
        
        {nodes.map((node, i) => (
          <NodeItem
            key={node.id}
            index={i}
            node={node}
            theme={theme}
            zoom={viewport.zoom}
            isSelected={selectedNodeId === node.id}
            onClick={handleNodeClick}
            isReady={isReady}
          />
        ))}
      </div>

      {selectedNode && (
        <DetailCard
          node={selectedNode}
          theme={theme}
          viewport={viewport}
          onClose={closeCard}
        />
      )}

      <MiniMap
        nodes={nodes}
        viewport={viewport}
        theme={theme}
        setPanZoom={setPanZoom}
      />
    </div>
  );
}
