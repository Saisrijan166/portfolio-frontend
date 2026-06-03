import React, { useEffect, useState } from 'react';
import { ThemeToggle } from '../../shared/ThemeToggle';
import { PortfolioData } from '../../shared/types';
import type { WormholeSectionLayout } from '../types';

interface HUDProps {
  data: PortfolioData;
  activeSectionId: string;
  scrollProgress: number;
  scrollToSection: (id: string) => void;
  theme: string;
  onToggleTheme: () => void;
  sections: WormholeSectionLayout[];
}

export const HUD: React.FC<HUDProps> = React.memo(({ data, activeSectionId, scrollProgress, scrollToSection, theme, onToggleTheme, sections }) => {
  const activeSection = sections.find(s => s.id === activeSectionId) || sections[0];
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    if (scrollProgress > 0.05) {
      setShowScrollHint(false);
    }
  }, [scrollProgress]);

  const textColor = theme === 'cosmos' ? 'text-white' : 'text-slate-900';
  const mutedTextColor = theme === 'cosmos' ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="fixed inset-0 pointer-events-none z-[200]">
      {/* Top Left: Identity */}
      <div className={`absolute top-6 left-6 ${textColor}`}>
        <div className="text-[14px] font-bold">{data.identity.name || 'Portfolio'}</div>
        <div className={`text-[11px] ${mutedTextColor}`}>{data.identity.roleTitle || ''}</div>
      </div>

      {/* Top Center: Active Section */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2">
        <div 
          className="text-[12px] uppercase tracking-widest transition-colors duration-500"
          style={{ color: activeSection.color }}
        >
          {activeSection.label}
        </div>
      </div>

      {/* Top Right: Theme Toggle */}
      <div className="absolute top-6 right-6 pointer-events-auto">
        <ThemeToggle 
          theme={theme === 'cosmos' ? 'dark' : 'light'} 
          onToggle={onToggleTheme} 
          variant="constellation" 
        />
      </div>

      {/* Bottom Center: Progress and Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 pointer-events-auto">
        <div className="flex justify-between mb-4">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="w-2 h-2 rounded-full transition-all duration-300 hover:scale-150"
              style={{
                backgroundColor: activeSectionId === section.id ? section.color : theme === 'cosmos' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'
              }}
              aria-label={`Go to ${section.label}`}
            />
          ))}
        </div>
        <div className={`w-full h-[2px] ${theme === 'cosmos' ? 'bg-slate-800' : 'bg-slate-300'}`}>
          <div 
            className="h-full transition-all duration-300 ease-out"
            style={{ 
              width: `${scrollProgress * 100}%`,
              backgroundColor: activeSection.color
            }}
          />
        </div>
      </div>

      {/* Bottom Right: Scroll Hint */}
      <div 
        className={`absolute bottom-10 right-6 text-[11px] ${mutedTextColor} transition-opacity duration-1000 ${showScrollHint ? 'opacity-60' : 'opacity-0'}`}
      >
        ↓ Scroll to travel
      </div>
    </div>
  );
});

HUD.displayName = 'HUD';
