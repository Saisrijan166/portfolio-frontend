import { useMemo } from 'react';
import { useTemplateTheme } from '../../shared/useTemplateTheme';
import { SPATIAL_THEME_KEY } from '../constants';
import type { SpatialTokens } from '../types';

interface UseSpatialThemeResult {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  tokens: SpatialTokens;
}

export function useSpatialTheme(): UseSpatialThemeResult {
  const { theme, toggleTheme } = useTemplateTheme(SPATIAL_THEME_KEY);
  const tokens = useMemo<SpatialTokens>(() => {
    const isDark = theme === 'dark';

    return {
      pageBg: isDark ? 'bg-[#0a0f1e]' : 'bg-[#f0f2f8]',
      cardBg: isDark ? 'bg-[#111827]' : 'bg-white',
      cardBorder: isDark ? 'border-white/10' : 'border-slate-200',
      textPrimary: isDark ? 'text-slate-100' : 'text-slate-900',
      textSecondary: isDark ? 'text-slate-400' : 'text-slate-500',
      textTertiary: isDark ? 'text-slate-500' : 'text-slate-400',
      accentText: isDark ? 'text-violet-400' : 'text-violet-600',
      hoverAccentText: isDark ? 'hover:text-violet-400' : 'hover:text-violet-600',
      accentBg: isDark ? 'bg-violet-500/10' : 'bg-violet-50',
      accentBorder: isDark ? 'border-violet-500/30' : 'border-violet-200',
      tagBg: isDark ? 'bg-white/8' : 'bg-slate-100',
      tagText: isDark ? 'text-slate-300' : 'text-slate-700',
      pillBg: isDark ? 'bg-white/5' : 'bg-slate-50',
      pillBorder: isDark ? 'border-white/10' : 'border-slate-200',
      divider: isDark ? 'border-white/8' : 'border-slate-100',
      timelineDot: isDark ? 'bg-violet-400' : 'bg-violet-600',
      timelineLine: isDark ? 'border-white/10' : 'border-slate-200',
      hoverCard: isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50',
      btnPrimary: isDark ? 'bg-white text-slate-900 hover:bg-slate-200' : 'bg-slate-900 text-white hover:bg-slate-700',
      scrollbarThumb: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)',
      ambientA: isDark ? 'bg-violet-900/25' : 'bg-violet-200/40',
      ambientB: isDark ? 'bg-indigo-900/20' : 'bg-indigo-100/60',
      navDotActive: isDark ? 'bg-violet-400' : 'bg-violet-600',
      navDot: isDark ? 'bg-white/20' : 'bg-slate-300',
      gridDotColor: isDark ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.04)',
      timelineRing: isDark ? 'ring-[#111827]' : 'ring-white',
    };
  }, [theme]);

  return { theme, toggleTheme, tokens };
}
