import React from 'react';
import type { PortfolioData } from '../../shared/types';
import { ThemeType } from '../types';
import { THEME_COLORS } from '../constants';
import { ThemeToggle } from '../../shared/ThemeToggle'; // Adjust path based on your setup

interface UIChromeProps {
  identity: PortfolioData['identity'];
  theme: ThemeType;
  isPaused: boolean;
  onTogglePause: () => void;
  isFocused: boolean;
  isMobile: boolean;
  baseTheme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const UIChrome: React.FC<UIChromeProps> = ({
  identity,
  theme,
  isPaused,
  onTogglePause,
  isFocused,
  isMobile,
  baseTheme,
  onToggleTheme
}) => {
  const tColors = THEME_COLORS[theme];
  const isCosmos = theme === 'cosmos';

  return (
    <>
      {/* Top Left: Name & Role */}
      <div 
        className="fixed top-6 left-6 z-50 pointer-events-none transition-opacity duration-300"
        style={{ opacity: isFocused ? 0 : 1 }}
      >
        <div className="text-[14px] font-bold" style={{ color: tColors.text }}>
          {identity.name}
        </div>
        <div className="text-[12px]" style={{ color: tColors.textMuted }}>
          {identity.roleTitle}
        </div>
      </div>

      {/* Top Right: Theme Toggle & Play/Pause */}
      <div 
        className="fixed top-6 right-6 z-50 flex items-center gap-4 transition-opacity duration-300"
        style={{ opacity: isFocused ? 0 : 1, pointerEvents: isFocused ? 'none' : 'auto' }}
        aria-hidden={isFocused}
      >
        <button
          onClick={onTogglePause}
          className="w-8 h-8 flex items-center justify-center rounded-full transition-colors"
          style={{ 
            background: isCosmos ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            color: tColors.text
          }}
          aria-label={isPaused ? "Play animation" : "Pause animation"}
        >
          {isPaused ? '▶' : '⏸'}
        </button>
        <ThemeToggle theme={baseTheme} onToggle={onToggleTheme} variant="constellation" />
      </div>

      {/* Bottom Right: Legend (Hidden on Mobile or Focused) */}
      {!isMobile && (
        <div 
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2 rounded-full text-[10px] uppercase tracking-wider transition-opacity duration-300"
          style={{ 
            background: isCosmos ? 'rgba(0,0,0,0.5)' : '#ffffff',
            boxShadow: isCosmos ? 'none' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            border: `1px solid ${isCosmos ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`,
            color: tColors.text,
            opacity: isFocused ? 0 : 1
          }}
        >
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: tColors.skillBorder }}></span> Skills
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: tColors.projectBorder }}></span> Projects
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: tColors.expBorder }}></span> Experience
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: tColors.eduBorder }}></span> Education
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: tColors.certBorder}}></span> Certs/Achv
          </span>
        </div>
      )}
    </>
  );
};
