import React, { useMemo } from 'react';
import type { ConstellationNode } from '../types';
import { WORLD_WIDTH, WORLD_HEIGHT, COSMOS_COLORS, PAPER_COLORS } from '../constants';

interface ConnectorsProps {
  nodes: ConstellationNode[];
  theme: 'light' | 'dark';
  isReady: boolean;
}

export const Connectors: React.FC<ConnectorsProps> = React.memo(({ nodes, theme, isReady }) => {
  const isDark = theme === 'dark';

  const lines = useMemo(() => {
    const identityNode = nodes.find(n => n.type === 'identity');
    if (!identityNode) return [];

    const expNodes = nodes.filter(n => n.type === 'experience');
    const contactNode = nodes.find(n => n.type === 'contact');
    const skillNodes = nodes.filter(n => n.type === 'skill');

    const result = [];

    // Identity -> Experience
    expNodes.forEach((exp, i) => {
      result.push({
        id: `conn-id-exp-${i}`,
        x1: identityNode.x,
        y1: identityNode.y,
        x2: exp.x,
        y2: exp.y,
        color: isDark ? COSMOS_COLORS.lines.experience : PAPER_COLORS.lines.default,
        opacity: isDark ? 0.15 : 0.1,
        strokeWidth: 1
      });
    });

    // Identity -> Contact
    if (contactNode) {
      result.push({
        id: 'conn-id-contact',
        x1: identityNode.x,
        y1: identityNode.y,
        x2: contactNode.x,
        y2: contactNode.y,
        color: isDark ? COSMOS_COLORS.lines.contact : PAPER_COLORS.lines.default,
        opacity: isDark ? 0.2 : 0.15,
        strokeWidth: 1.5
      });
    }

    // Experience -> Skills (nearest 2 skills per experience)
    expNodes.forEach((exp, i) => {
      const sortedSkills = [...skillNodes].sort((a, b) => {
        const distA = Math.hypot(a.x - exp.x, a.y - exp.y);
        const distB = Math.hypot(b.x - exp.x, b.y - exp.y);
        return distA - distB;
      });

      const nearestTwo = sortedSkills.slice(0, 2);
      nearestTwo.forEach((skill, j) => {
        result.push({
          id: `conn-exp-skill-${i}-${j}`,
          x1: exp.x,
          y1: exp.y,
          x2: skill.x,
          y2: skill.y,
          color: isDark ? COSMOS_COLORS.lines.skill : PAPER_COLORS.lines.default,
          opacity: isDark ? 0.08 : 0.05,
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
