import React from 'react';
import type { PortfolioData } from '../../shared/types';
import { ThemeToggle } from '../../shared/ThemeToggle';
import { RefreshCw } from 'lucide-react';

interface HUDProps {
  data: PortfolioData;
  theme: 'light' | 'dark';
  zoom: number;
  toggleTheme: () => void;
  resetView: () => void;
}

export const HUD: React.FC<HUDProps> = ({ data, theme, zoom, toggleTheme, resetView }) => {
  const isDark = theme === 'dark';
  
  return (
    <>
      {/* Top Left: Info */}
      <div className="absolute top-6 left-6 z-[90] pointer-events-none flex flex-col gap-1 font-sans">
        <h1 className={`text-sm font-medium ${isDark ? 'text-white/80' : 'text-black/80'}`}>
          {data.identity.name || 'Portfolio'}
        </h1>
        <p className={`text-xs ${isDark ? 'text-white/40' : 'text-black/40'}`}>
          {data.identity.roleTitle || 'Developer'}
        </p>
      </div>

      {/* Top Right Reset Button */}
      <button
        onClick={resetView}
        className={`fixed top-4 right-[160px] sm:top-6 sm:right-[180px] z-50 cursor-pointer px-3 py-2 rounded-full border border-white/20 transition-all font-mono text-xs uppercase tracking-wider backdrop-blur-md shadow-lg flex items-center gap-2 ${
          isDark
            ? 'bg-[#0f172a]/80 text-white hover:bg-[#0f172a]'
            : 'bg-white/80 text-black border-black/20 hover:bg-white shadow-black/5'
        }`}
        aria-label="Reset View"
      >
        <RefreshCw size={14} />
        <span className="hidden sm:inline">RESET</span>
      </button>
        
        {/* The ThemeToggle is absolutely positioned by default in its variants. 
            We need to override its absolute positioning since it's now in a flex container. 
            Wait, ThemeToggle uses `fixed` internally in the shared component. 
            We should adjust the shared ThemeToggle or pass custom className/style.
            Actually, the shared ThemeToggle has variant='constellation' which is fixed top-4 right-4.
            Let's change our HUD to just render ThemeToggle and let it handle its own position,
            but adjust our Reset button to be next to it. */}

      {/* Bottom Right: Zoom level */}
      <div className={`absolute bottom-6 right-6 z-[90] font-mono text-[11px] pointer-events-none ${isDark ? 'text-white/40' : 'text-black/40'}`}>
        {Math.round(zoom * 100)}%
      </div>
    </>
  );
};
