import React, { useMemo } from 'react';
import type { ConstellationNode } from '../types';
import { WORLD_WIDTH, WORLD_HEIGHT, COSMOS_COLORS, PAPER_COLORS, CLUSTERS } from '../constants';

interface ConnectorsProps {
  nodes: ConstellationNode[];
  theme: 'light' | 'dark';
  isReady: boolean;
}

interface ConnectorLine {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  opacity: number;
  strokeWidth: number;
}

export const Connectors: React.FC<ConnectorsProps> = React.memo(({ nodes, theme, isReady }) => {
  const isDark = theme === 'dark';

  const lines = useMemo(() => {
    const identityNode = nodes.find(n => n.type === 'identity');
    if (!identityNode) return [];

    const result: ConnectorLine[] = [];

    // Connect Identity to each Cluster center
    const clusters = [
      { name: 'experience', center: CLUSTERS.experience, color: isDark ? COSMOS_COLORS.lines.experience : PAPER_COLORS.lines.experience },
      { name: 'education', center: CLUSTERS.education, color: isDark ? COSMOS_COLORS.lines.education : PAPER_COLORS.lines.education },
      { name: 'project', center: CLUSTERS.projects, color: isDark ? COSMOS_COLORS.lines.project : PAPER_COLORS.lines.project },
      { name: 'skill', center: CLUSTERS.skills, color: isDark ? COSMOS_COLORS.lines.skill : PAPER_COLORS.lines.skill },
      { name: 'cert', center: CLUSTERS.certifications, color: isDark ? COSMOS_COLORS.lines.cert : PAPER_COLORS.lines.cert },
      { name: 'contact', center: CLUSTERS.contact, color: isDark ? COSMOS_COLORS.lines.contact : PAPER_COLORS.lines.contact }
    ];

    clusters.forEach((cluster) => {
      // Line from Identity to Cluster Center
      result.push({
        id: `conn-id-${cluster.name}`,
        x1: identityNode.x,
        y1: identityNode.y,
        x2: cluster.center.x,
        y2: cluster.center.y,
        color: cluster.color,
        opacity: isDark ? 0.3 : 0.2,
        strokeWidth: 2
      });

      // Line from Cluster Center to each Node in that cluster
      const clusterNodes = nodes.filter(n => n.type === cluster.name);
      clusterNodes.forEach((node, j) => {
        result.push({
          id: `conn-${cluster.name}-${j}`,
          x1: cluster.center.x,
          y1: cluster.center.y,
          x2: node.x,
          y2: node.y,
          color: cluster.color,
          opacity: isDark ? 0.15 : 0.1,
          strokeWidth: 1
        });
      });
    });

    return result;
  }, [nodes, isDark]);

  return (
    <div 
      className="absolute top-0 left-0 pointer-events-none transition-opacity duration-1000"
      style={{ 
        width: WORLD_WIDTH, 
        height: WORLD_HEIGHT,
        opacity: isReady ? 1 : 0 
      }}
    >
      <svg width="100%" height="100%" overflow="visible">
        {lines.map(line => (
          <line
            key={line.id}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={line.color}
            strokeWidth={line.strokeWidth}
            strokeOpacity={line.opacity}
          />
        ))}
      </svg>
    </div>
  );
});

Connectors.displayName = 'Connectors';
