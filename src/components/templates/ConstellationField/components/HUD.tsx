import React from 'react';
import type { PortfolioData } from '../../shared/types';
import { RefreshCw } from 'lucide-react';
import { SECTION_COLORS } from '../constants';

interface HUDProps {
  data: PortfolioData;
  theme: 'light' | 'dark';
  zoom: number;
  resetView: () => void;
}

export const HUD: React.FC<HUDProps> = ({ data, theme, zoom, resetView }) => {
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
        className={`fixed cursor-pointer top-4 right-[160px] sm:top-6 sm:right-[180px] z-[50] px-3 py-2 rounded-full border transition-all font-mono text-xs uppercase tracking-wider backdrop-blur-md shadow-lg flex items-center gap-2 ${
          isDark
            ? 'border-white/20 bg-[#0f172a]/80 text-white hover:bg-[#0f172a]'
            : 'border-black/20 bg-white/80 text-black hover:bg-white shadow-black/5'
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

      <div className={`absolute bottom-6 right-2 sm:right-16 z-[90] rounded-lg border px-3 py-2 backdrop-blur-md shadow-lg ${
        isDark ? 'border-white/10 bg-[#0f172a]/70 text-white/70' : 'border-black/10 bg-white/80 text-black/70'
      }`}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-1.5 text-[8px] lg:text-[10px] font-mono uppercase tracking-wider">
          {[
            ['Experience', SECTION_COLORS.experience],
            ['Education', SECTION_COLORS.education],
            ['Skills', SECTION_COLORS.skill],
            ['Projects', SECTION_COLORS.project],
            ['Certs', SECTION_COLORS.cert],
            ['Contact', SECTION_COLORS.contact],
          ].map(([label, color]) => (
            <div key={label} className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
