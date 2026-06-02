import React, { useMemo } from 'react';
import { OrbitalNode, Position, ThemeType } from '../types';
import { THEME_COLORS } from '../constants';

interface PlanetProps {
  node: OrbitalNode;
  position: Position;
  theme: ThemeType;
  isFocused: boolean;
  isActiveFocus: boolean; // Is THIS planet the focused one?
  onClick: (node: OrbitalNode) => void;
  isMoon?: boolean;
}

export const Planet: React.FC<PlanetProps> = React.memo(({
  node,
  position,
  theme,
  isFocused,
  isActiveFocus,
  onClick,
  isMoon = false
}) => {
  const tColors = THEME_COLORS[theme];

  // Get style configs based on node type
  const styleConfig = useMemo(() => {
    switch (node.type) {
      case 'skill': return { bg: tColors.skillBg, border: tColors.skillBorder, glow: tColors.skillGlow, labelSize: '8px' };
      case 'project': return { bg: tColors.projectBg, border: tColors.projectBorder, glow: tColors.projectGlow, labelSize: '9px' };
      case 'experience': return { bg: tColors.expBg, border: tColors.expBorder, glow: tColors.expGlow, labelSize: '10px' };
      case 'education': return { bg: tColors.eduBg, border: tColors.eduBorder, glow: 'none', labelSize: '9px' };
      case 'certification': return { bg: tColors.certBg, border: tColors.certBorder, glow: 'none', labelSize: '9px' };
      default: return { bg: tColors.text, border: tColors.text, glow: 'none', labelSize: '8px' };
    }
  }, [node.type, tColors]);

  // CSS for focused state: scale 1.5, position to top center
  let transformStr = `translate(-50%, -50%) scale(1)`;
  let currentX = position?.x || 0;
  let currentY = position?.y || 0;

  if (isActiveFocus) {
    const minDim = Math.min(window.innerWidth, window.innerHeight);
    currentX = window.innerWidth / 2;
    currentY = window.innerHeight / 2 - (minDim * 0.25);
    transformStr = `translate(-50%, -50%) scale(1.5)`;
  }

  // Opacity: if something is focused and it's not this, dim it
  const opacity = isFocused && !isActiveFocus ? 0.3 : 1;

  if (!position) return null; // Don't render until position is calculated

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        if (!isMoon) onClick(node);
      }}
      className={`absolute ${!isMoon ? 'cursor-pointer' : 'pointer-events-none'}`}
      style={{
        left: `${currentX}px`,
        top: `${currentY}px`,
        transform: transformStr,
        transition: isFocused ? 'all 600ms ease-in-out' : 'none',
        opacity,
        zIndex: isActiveFocus ? 50 : 5,
      }}
    >
      {/* The Planet Body */}
      <div
        className="rounded-full relative"
        style={{
          width: `${node.size}px`,
          height: `${node.size}px`,
          background: styleConfig.bg,
          border: `${isMoon ? '1px' : '1.5px'} solid ${styleConfig.border}`,
          boxShadow: styleConfig.glow !== 'none' ? styleConfig.glow : 'none',
        }}
      >
        {/* Rings for projects */}
        {node.hasRings && (
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: `${node.size * 1.5}px`,
              height: `${node.size * 1.5}px`,
              border: `1px solid ${styleConfig.border}`,
              opacity: 0.4,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) rotateX(70deg)'
            }}
          />
        )}
      </div>

      {/* Label */}
      {!isMoon && !isFocused && (
        <div
          className="absolute whitespace-nowrap text-center pointer-events-none"
          style={{
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '4px',
            fontSize: styleConfig.labelSize,
            color: tColors.text,
            maxWidth: '60px',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {node.label}
        </div>
      )}
    </div>
  );
});

Planet.displayName = 'Planet';
