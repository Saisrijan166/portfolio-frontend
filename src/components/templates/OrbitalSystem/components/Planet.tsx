import React, { useMemo, useState } from 'react';
import { OrbitalNode, Position, ThemeType } from '../types';
import { THEME_COLORS } from '../constants';

interface PlanetProps {
  node: OrbitalNode;
  position: Position;
  theme: ThemeType;
  isFocused: boolean;
  isActiveFocus: boolean;
  onClick: (node: OrbitalNode) => void;
  onHover?: (hovering: boolean) => void;
  isMoon?: boolean;
  index?: number;
}

// Abbreviation helper: "Machine Learning" -> "ML", "React" -> "React"
function getAbbreviation(label?: string | null): string {
  if (!label) return '';
  if (label.length <= 6) return label;
  const words = label.split(/\s+/);
  if (words.length > 1) {
    return words.map(w => w[0]?.toUpperCase() || '').join('');
  }
  return label.substring(0, 4);
}

// Type emoji for quick visual recognition
function getTypeIcon(type: string): string {
  switch (type) {
    case 'skill': return '⚡';
    case 'project': return '🚀';
    case 'experience': return '💼';
    case 'education': return '🎓';
    case 'certification': return '🏆';
    case 'contact': return '📬';
    default: return '●';
  }
}

function getTypeLabel(type: string): string {
  switch (type) {
    case 'skill': return 'Skill';
    case 'project': return 'Project';
    case 'experience': return 'Experience';
    case 'education': return 'Education';
    case 'certification': return 'Certification';
    case 'contact': return 'Contact';
    default: return '';
  }
}

export const Planet: React.FC<PlanetProps> = React.memo(({
  node,
  position,
  theme,
  isFocused,
  isActiveFocus,
  onClick,
  onHover,
  isMoon = false,
  index = 0
}) => {
  const tColors = THEME_COLORS[theme];
  const [showTooltip, setShowTooltip] = useState(false);
  const isCosmos = theme === 'cosmos';

  const styleConfig = useMemo(() => {
    switch (node.type) {
      case 'skill': return { bg: tColors.skillBg, border: tColors.skillBorder, glow: tColors.skillGlow, color: tColors.skillColor };
      case 'project': return { bg: tColors.projectBg, border: tColors.projectBorder, glow: tColors.projectGlow, color: tColors.projectColor };
      case 'experience': return { bg: tColors.expBg, border: tColors.expBorder, glow: tColors.expGlow, color: tColors.expColor };
      case 'education': return { bg: tColors.eduBg, border: tColors.eduBorder, glow: tColors.eduGlow || 'none', color: tColors.eduColor };
      case 'certification': return { bg: tColors.certBg, border: tColors.certBorder, glow: tColors.certGlow || 'none', color: tColors.certColor };
      case 'contact': {
        const contactBg = isCosmos ? 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)' : '#0891b2';
        const contactBorder = isCosmos ? '#22d3ee' : '#0891b2';
        const contactGlow = isCosmos ? '0 0 14px rgba(34, 211, 238, 0.5)' : 'none';
        const contactColor = isCosmos ? '#22d3ee' : '#0891b2';
        return { bg: contactBg, border: contactBorder, glow: contactGlow, color: contactColor };
      }
      default: return { bg: tColors.text, border: tColors.text, glow: 'none', color: tColors.text };
    }
  }, [node.type, tColors, isCosmos]);

  let transformStr = `translate(-50%, -50%) scale(1)`;
  let currentX = position?.x || 0;
  let currentY = position?.y || 0;

  if (isActiveFocus) {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 0;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 0;
    const minDim = Math.min(vw, vh);
    currentX = vw / 2;
    currentY = vh / 2 - (minDim * 0.25);
    transformStr = `translate(-50%, -50%) scale(1.5)`;
  }

  const opacity = isFocused && !isActiveFocus ? 0.3 : 1;

  if (!position) return null;

  const label = node.label || getTypeLabel(node.type) || 'Item';
  const abbreviation = getAbbreviation(label);
  const serialNumber = index + 1;

  const handleMouseEnter = () => {
    setShowTooltip(true);
    onHover?.(true);
  };

  const handleMouseLeave = () => {
    setShowTooltip(false);
    onHover?.(false);
  };

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        if (!isMoon) onClick(node);
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`absolute ${!isMoon ? 'cursor-pointer' : 'pointer-events-none'} group`}
      style={{
        left: `${currentX}px`,
        top: `${currentY}px`,
        transform: transformStr,
        transition: isFocused ? 'all 600ms ease-in-out' : 'none',
        opacity,
        zIndex: isActiveFocus ? 50 : showTooltip ? 40 : 5,
      }}
    >
      {/* The Planet Body */}
      <div
        className="rounded-full relative flex items-center justify-center transition-transform duration-200"
        style={{
          width: `${node.size}px`,
          height: `${node.size}px`,
          background: styleConfig.bg,
          border: `${isMoon ? '1px' : '2px'} solid ${styleConfig.border}`,
          boxShadow: showTooltip
            ? `${styleConfig.glow !== 'none' ? styleConfig.glow + ',' : ''} 0 0 20px ${styleConfig.color}80`
            : (styleConfig.glow !== 'none' ? styleConfig.glow : 'none'),
          transform: showTooltip ? 'scale(1.2)' : 'scale(1)',
        }}
      >
        {/* Abbreviation text inside the planet */}
        {!isMoon && node.size >= 28 && (
          <span
            className="text-center font-bold select-none pointer-events-none"
            style={{
              fontSize: `${Math.max(8, node.size * 0.25)}px`,
              color: isCosmos ? '#fff' : '#fff',
              textShadow: '0 1px 2px rgba(0,0,0,0.5)',
              lineHeight: 1,
            }}
          >
            {abbreviation}
          </span>
        )}
        
        {/* Rings for projects */}
        {node.hasRings && (
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: `${node.size * 1.5}px`,
              height: `${node.size * 1.5}px`,
              border: `1.5px solid ${styleConfig.border}`,
              opacity: 0.5,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) rotateX(70deg)'
            }}
          />
        )}
      </div>

      {/* Short label below planet */}
      {!isMoon && !isFocused && (
        <div
          className="absolute whitespace-nowrap text-center pointer-events-none"
          style={{
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '6px',
            fontSize: `${Math.max(9, Math.min(11, node.size * 0.22))}px`,
            color: styleConfig.color,
            fontWeight: 600,
            maxWidth: '80px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            textShadow: isCosmos ? '0 1px 4px rgba(0,0,0,0.8)' : 'none',
          }}
        >
          {label}
        </div>
      )}

      {/* Global Tooltip on hover */}
      {showTooltip && !isMoon && !isActiveFocus && (
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginBottom: '12px',
            padding: '8px 14px',
            borderRadius: '10px',
            backgroundColor: isCosmos ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.97)',
            border: `1px solid ${styleConfig.border}`,
            boxShadow: isCosmos
              ? `0 4px 20px rgba(0,0,0,0.5), 0 0 10px ${styleConfig.color}40`
              : '0 4px 20px rgba(0,0,0,0.15)',
            whiteSpace: 'nowrap',
            zIndex: 999,
            animation: 'tooltipFadeIn 150ms ease-out',
          }}
        >
          <div className="flex items-center gap-2">
            <span style={{ fontSize: '14px' }}>{getTypeIcon(node.type)}</span>
            <div className="flex flex-col">
              <span style={{
                fontSize: '12px',
                fontWeight: 700,
                color: isCosmos ? '#fff' : '#0f172a',
              }}>
                {label}
              </span>
              <span style={{
                fontSize: '10px',
                color: styleConfig.color,
                fontWeight: 500,
              }}>
                #{serialNumber} · {getTypeLabel(node.type)}
              </span>
            </div>
          </div>
          {/* Tooltip arrow */}
          <div
            className="absolute"
            style={{
              bottom: '-5px',
              left: '50%',
              transform: 'translateX(-50%) rotate(45deg)',
              width: '10px',
              height: '10px',
              backgroundColor: isCosmos ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.97)',
              borderRight: `1px solid ${styleConfig.border}`,
              borderBottom: `1px solid ${styleConfig.border}`,
            }}
          />
        </div>
      )}
    </div>
  );
});

Planet.displayName = 'Planet';
