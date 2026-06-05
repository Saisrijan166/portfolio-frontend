import { useMemo } from 'react';
import { useTemplateTheme } from '../../shared/useTemplateTheme';
import { NEON_THEME_KEY } from '../constants';
import type { NeonThemeTokens } from '../types';

interface UseNeonThemeResult {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  tokens: NeonThemeTokens;
}

export function useNeonTheme(): UseNeonThemeResult {
  const { theme, toggleTheme } = useTemplateTheme(NEON_THEME_KEY);

  const tokens = useMemo<NeonThemeTokens>(() => {
    const isDark = theme === 'dark';

    if (isDark) {
      return {
        bg:          'bg-[#0a0e0a]',
        bgPanel:     'bg-[#0d120d]',
        bgCard:      'bg-[#111811]',
        text:        'text-[#c8f0c8]',
        textDim:     'text-[#7ab87a]',
        textFaint:   'text-[#3a6a3a]',
        accent:      'text-[#39ff14]',
        accentDim:   'text-[#22cc00]',
        accentGlow:  'shadow-[0_0_12px_rgba(57,255,20,0.4)]',
        border:      'border-[#1e3a1e]',
        borderAccent:'border-[#39ff14]',
        scanline:    'opacity-[0.03]',
      };
    }

    // Light mode: ink-on-paper terminal
    return {
      bg:          'bg-[#f5f5f0]',
      bgPanel:     'bg-[#eeeee8]',
      bgCard:      'bg-[#e8e8e0]',
      text:        'text-[#1a2a1a]',
      textDim:     'text-[#3a5a3a]',
      textFaint:   'text-[#7a9a7a]',
      accent:      'text-[#006600]',
      accentDim:   'text-[#008800]',
      accentGlow:  'shadow-none',
      border:      'border-[#c0ccc0]',
      borderAccent:'border-[#006600]',
      scanline:    'opacity-0',
    };
  }, [theme]);

  return { theme, toggleTheme, tokens };
}
