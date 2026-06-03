import React, { useMemo } from 'react';
import type { ConstellationNode } from '../types';
import { COSMOS_COLORS, PAPER_COLORS } from '../constants';

interface NodeItemProps {
  node: ConstellationNode;
  theme: 'light' | 'dark';
  zoom: number;
  isSelected: boolean;
  onClick: (nodeId: string) => void;
  index: number;
  isReady: boolean;
}

export const NodeItem: React.FC<NodeItemProps> = React.memo(({ node, theme, zoom, isSelected, onClick, index, isReady }) => {
  const isDark = theme === 'dark';
  
  const style = useMemo(() => {
    let bg = '';
    let border = '';
    let shadow = '';

    if (isDark) {
      const typeColors = COSMOS_COLORS.nodes[node.type === 'identity' ? 'identity' : node.type as keyof typeof COSMOS_COLORS.nodes];
      if (node.type === 'identity') {
        const idColors = typeColors as { bgCenter: string, bgOuter: string, border: string, shadow: string };
        bg = `radial-gradient(circle, ${idColors.bgCenter} 20%, ${idColors.bgOuter} 90%)`;
        border = `2px solid ${idColors.border}`;
        shadow = `0 0 20px ${idColors.shadow}`;
      } else {
        const colors = typeColors as { bg: string, border: string, shadow: string };
        bg = colors.bg;
        border = `1.5px solid ${colors.border}`;
        shadow = `0 0 ${node.size}px ${colors.shadow}`;
      }
    } else {
      const typeColors = PAPER_COLORS.nodes[node.type === 'identity' ? 'identity' : node.type as keyof typeof PAPER_COLORS.nodes];
      if (node.type === 'identity') {
        const idColors = typeColors as { bgCenter: string, bgOuter: string, border: string, shadow: string };
        bg = `radial-gradient(circle, ${idColors.bgCenter} 20%, ${idColors.bgOuter} 90%)`;
        border = `2px solid ${idColors.border}`;
        shadow = `0 0 14px ${idColors.shadow}`;
      } else {
        const colors = typeColors as { bg: string, border: string, shadow: string };
        bg = colors.bg;
        border = `1.5px solid ${colors.border}`;
        shadow = `0 0 ${Math.max(8, node.size * 0.35)}px ${colors.shadow}`;
      }
    }

    return {
      left: node.x,
      top: node.y,
      width: node.size,
      height: node.size,
      background: bg,
      border,
      boxShadow: shadow,
      transform: 'translate(-50%, -50%)', // center on x, y
      opacity: isReady ? 1 : 0,
      transition: `opacity 600ms ease-in-out ${index * 60}ms`,
      zIndex: isSelected ? 50 : 10
    };
  }, [node, isDark, isSelected, isReady, index]);

  const labelSize = Math.max(9, Math.min(13, (1.2 / zoom) * 10));

  return (
    <div
      className="absolute rounded-full cursor-pointer transition-transform hover:scale-110"
      style={style as React.CSSProperties}
      onClick={() => onClick(node.id)}
    >
      <span
        className="absolute top-full left-1/2 -translate-x-1/2 mt-[6px] text-center whitespace-nowrap overflow-hidden text-ellipsis max-w-[100px] pointer-events-none font-sans"
        style={{
          fontSize: `${labelSize}px`,
          color: isDark ? COSMOS_COLORS.text : PAPER_COLORS.text,
          textShadow: isDark ? '0 1px 3px rgba(0,0,0,0.8)' : 'none'
        }}
      >
        {node.label}
      </span>
    </div>
  );
});

NodeItem.displayName = 'NodeItem';
