import React from 'react';
import { OrbitalNode, Position, ThemeType } from '../types';
import { Planet } from './Planet';

interface PlanetSystemProps {
  nodes: OrbitalNode[];
  positions: Record<string, Position>;
  theme: ThemeType;
  focusedNode: OrbitalNode | null;
  onPlanetClick: (node: OrbitalNode) => void;
  onPlanetHover?: (hovering: boolean) => void;
  isMobile: boolean;
}

export const PlanetSystem: React.FC<PlanetSystemProps> = React.memo(({
  nodes,
  positions,
  theme,
  focusedNode,
  onPlanetClick,
  onPlanetHover,
  isMobile
}) => {
  return (
    <>
      {nodes.map((node, idx) => {
        // Hide skills on mobile
        if (isMobile && node.type === 'skill') return null;

        return (
          <React.Fragment key={node.id}>
            <Planet
              node={node}
              position={positions[node.id]}
              theme={theme}
              isFocused={!!focusedNode}
              isActiveFocus={focusedNode?.id === node.id}
              onClick={onPlanetClick}
              onHover={onPlanetHover}
              index={idx}
            />
            {/* Render Moons */}
            {!isMobile && node.children && node.children.map(moon => (
              <Planet
                key={moon.id}
                node={moon}
                position={positions[moon.id]}
                theme={theme}
                isFocused={!!focusedNode}
                isActiveFocus={false}
                onClick={() => {}}
                isMoon={true}
              />
            ))}
          </React.Fragment>
        );
      })}
    </>
  );
});

PlanetSystem.displayName = 'PlanetSystem';
