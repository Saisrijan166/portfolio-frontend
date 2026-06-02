import { useMemo } from 'react';
import { useTemplateTheme } from '../../shared/useTemplateTheme';
import { EDITORIAL_THEME_KEY } from '../constants';
import type { EditorialThemeTokens } from '../types';

interface UseEditorialThemeResult {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  tokens: EditorialThemeTokens;
}

export function useEditorialTheme(): UseEditorialThemeResult {
  const { theme, toggleTheme } = useTemplateTheme(EDITORIAL_THEME_KEY);
  const tokens = useMemo<EditorialThemeTokens>(() => {
    const isDark = theme === 'dark';

    return {
      bgMain: isDark ? 'bg-[#0f0f0f]' : 'bg-[#f4f4f0]',
      bgSide: isDark ? 'bg-[#151515]' : 'bg-[#ebebe5]',
      textMain: isDark ? 'text-[#e5e5e5]' : 'text-[#1a1a1a]',
      textMuted: isDark ? 'text-[#8a8a8a]' : 'text-[#6a6a6a]',
      accent: isDark ? 'text-[#f5d061]' : 'text-[#c63d2f]',
      hoverAccent: isDark ? 'hover:text-[#f5d061]' : 'hover:text-[#c63d2f]',
      borderCol: isDark ? 'border-[#333]' : 'border-[#ccc]',
      accentBg: isDark ? 'bg-[#f5d061]' : 'bg-[#c63d2f]',
      resumeHoverText: isDark ? 'hover:text-black' : 'hover:text-white',
    };
  }, [theme]);

  return { theme, toggleTheme, tokens };
}
