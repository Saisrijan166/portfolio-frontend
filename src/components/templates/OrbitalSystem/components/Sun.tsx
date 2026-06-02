import React from 'react';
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
    </div>
  );
});

Sun.displayName = 'Sun';
