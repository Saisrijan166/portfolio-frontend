import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useTemplateTheme } from '../../shared/useTemplateTheme';
import { BRUTALIST_COLORS, BRUTALIST_THEME_KEY } from '../constants';
import type { BrutalistTokens } from '../types';

interface UseBrutalistThemeResult {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  tokens: BrutalistTokens;
}

export function useBrutalistTheme(): UseBrutalistThemeResult {
  const { theme, toggleTheme } = useTemplateTheme(BRUTALIST_THEME_KEY);
  const tokens = useMemo<BrutalistTokens>(() => {
    const isDark = theme === 'dark';
    const bg = isDark ? BRUTALIST_COLORS.darkBg : BRUTALIST_COLORS.lightBg;
    const fg = isDark ? BRUTALIST_COLORS.lightBg : BRUTALIST_COLORS.darkBg;
    const invBg = isDark ? BRUTALIST_COLORS.lightBg : BRUTALIST_COLORS.darkBg;
    const invFg = isDark ? BRUTALIST_COLORS.darkBg : BRUTALIST_COLORS.lightBg;

    return {
      bg,
      fg,
      accent: BRUTALIST_COLORS.accent,
      muted: fg,
      invBg,
      invFg,
      border: `2px solid ${fg}`,
      borderHv: `8px solid ${fg}`,
      borderXl: `16px solid ${fg}`,
      cssVars: {
        '--bg': bg,
        '--fg': fg,
        '--accent': BRUTALIST_COLORS.accent,
        '--invBg': invBg,
        '--invFg': invFg,
      } as CSSProperties,
    };
  }, [theme]);

  return { theme, toggleTheme, tokens };
}
