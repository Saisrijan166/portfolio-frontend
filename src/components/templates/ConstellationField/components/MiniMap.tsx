import React, { useCallback } from 'react';
import type { ConstellationNode, ViewportState } from '../types';
import { WORLD_WIDTH, WORLD_HEIGHT, COSMOS_COLORS, PAPER_COLORS } from '../constants';

interface MiniMapProps {
  nodes: ConstellationNode[];
  viewport: ViewportState;
  theme: 'light' | 'dark';
  setPanZoom: (panX: number, panY: number) => void;
}

export const MiniMap: React.FC<MiniMapProps> = ({ nodes, viewport, theme, setPanZoom }) => {
  const mapWidth = 160;
  const mapHeight = 120;
  
  const scaleX = mapWidth / WORLD_WIDTH;
  const scaleY = mapHeight / WORLD_HEIGHT;

  const isDark = theme === 'dark';

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mapClickX = e.clientX - rect.left;
    const mapClickY = e.clientY - rect.top;

    const worldClickX = mapClickX / scaleX;
    const worldClickY = mapClickY / scaleY;

    // Center viewport on click
    const windowW = window.innerWidth;
    const windowH = window.innerHeight;
    
    const newPanX = -(worldClickX * viewport.zoom - windowW / 2);
    const newPanY = -(worldClickY * viewport.zoom - windowH / 2);

    setPanZoom(newPanX, newPanY);
  }, [scaleX, scaleY, viewport.zoom, setPanZoom]);

  // Viewport rect calculation
  const windowW = window.innerWidth;
  const windowH = window.innerHeight;
  
  // Inverse screen to world
  const viewWorldX = -viewport.panX / viewport.zoom;
  const viewWorldY = -viewport.panY / viewport.zoom;
  const viewWorldW = windowW / viewport.zoom;
  const viewWorldH = windowH / viewport.zoom;

  const viewRectX = viewWorldX * scaleX;
  const viewRectY = viewWorldY * scaleY;
  const viewRectW = viewWorldW * scaleX;
  const viewRectH = viewWorldH * scaleY;

  return (
    <div 
      className="absolute bottom-6 left-6 z-[90] cursor-pointer overflow-hidden backdrop-blur-sm"
      style={{
        width: mapWidth,
        height: mapHeight,
        backgroundColor: isDark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.8)',
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`,
        borderRadius: '8px'
      }}
      onClick={handleClick}
    >
      {/* Nodes */}
      {nodes.map(node => {
        let color = isDark ? '#fff' : '#000';
        if (isDark) {
          switch (node.type) {
            case 'identity': color = COSMOS_COLORS.nodes.identity.border; break;
            case 'experience': color = COSMOS_COLORS.nodes.experience.border; break;
            case 'education': color = COSMOS_COLORS.nodes.education.border; break;
            case 'project': color = COSMOS_COLORS.nodes.project.border; break;
            case 'skill': color = COSMOS_COLORS.nodes.skill.border; break;
            case 'cert': color = COSMOS_COLORS.nodes.cert.border; break;
            case 'contact': color = COSMOS_COLORS.nodes.contact.border; break;
          }
        }
        
        return (
          <div
            key={node.id}
            className="absolute rounded-full"
            style={{
              left: node.x * scaleX,
              top: node.y * scaleY,
              width: node.type === 'identity' ? 4 : 3,
              height: node.type === 'identity' ? 4 : 3,
              backgroundColor: color,
              transform: 'translate(-50%, -50%)',
              opacity: isDark ? 0.8 : 0.6
            }}
          />
        );
      })}

      {/* Viewport Box */}
      <div
        className="absolute border"
        style={{
          left: viewRectX,
          top: viewRectY,
          width: viewRectW,
          height: viewRectH,
          borderColor: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
          backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
};
