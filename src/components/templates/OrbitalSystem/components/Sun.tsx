import React, { useState } from 'react';
import type { PortfolioData } from '../../shared/types';
import { ThemeType } from '../types';
import { THEME_COLORS } from '../constants';

interface SunProps {
  identity: PortfolioData['identity'];
  theme: ThemeType;
  onClick: () => void;
  isFocused: boolean;
}

export const Sun: React.FC<SunProps> = React.memo(({ identity, theme, onClick, isFocused }) => {
  const tColors = THEME_COLORS[theme];
  const [showTooltip, setShowTooltip] = useState(false);

  // Get initials
  const names = (identity.name || '').split(' ');
  const initials = names.length > 1 
    ? `${names[0][0] || ''}${names[names.length - 1][0] || ''}`.toUpperCase()
    : (names[0] || '').substring(0, 2).toUpperCase();

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center cursor-pointer rounded-full transition-all duration-300 ${theme === 'cosmos' ? 'sun-pulse' : ''}`}
      style={{
        width: '80px',
        height: '80px',
        transform: 'translate(-50%, -50%)',
        background: tColors.sunBg,
        border: `2px solid ${tColors.sunBorder}`,
        boxShadow: tColors.sunGlow,
        zIndex: 10,
        opacity: isFocused ? 0.3 : 1
      }}
    >
      <span className="text-base font-bold" style={{ color: theme === 'cosmos' ? '#000' : '#fff' }}>
        {initials}
      </span>
      {identity.name && identity.name.length <= 12 && (
        <span className="text-[9px] mt-1 font-medium opacity-80" style={{ color: theme === 'cosmos' ? '#000' : '#fff' }}>
          {identity.name}
        </span>
      )}

      {/* Tooltip */}
      {showTooltip && !isFocused && (
        <div
          className="absolute pointer-events-none transition-all duration-200"
          style={{
            bottom: 'calc(100% + 12px)',
            left: '50%',
            transform: 'translateX(-50%)',
            whiteSpace: 'nowrap',
            zIndex: 100,
          }}
        >
          <div
            className="px-3 py-2 rounded-lg text-xs font-semibold shadow-lg"
            style={{
              background: theme === 'cosmos' ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255,255,255,0.97)',
              color: theme === 'cosmos' ? '#e2e8f0' : '#0f172a',
              border: `1px solid ${theme === 'cosmos' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'}`,
              backdropFilter: 'blur(8px)',
            }}
          >
            <div className="font-bold text-[13px]">{identity.name || 'Identity'}</div>
            {identity.roleTitle && (
              <div className="text-[10px] mt-0.5 opacity-70">{identity.roleTitle}</div>
            )}
            <div className="text-[9px] mt-1 opacity-50">Click to view details</div>
          </div>
          {/* Arrow */}
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: '100%',
              width: 0, height: 0,
              borderLeft: '5px solid transparent',
              borderRight: '5px solid transparent',
              borderTop: `5px solid ${theme === 'cosmos' ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255,255,255,0.97)'}`,
            }}
          />
        </div>
      )}
    </div>
  );
});

Sun.displayName = 'Sun';
