import { useMemo } from 'react';
import { useTemplateTheme } from '../../shared/useTemplateTheme';
import { CASSETTE_THEME_KEY } from '../constants';
import type { CassetteThemeTokens } from '../types';

interface UseCassetteThemeResult {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  tokens: CassetteThemeTokens;
}

export function useCassetteTheme(): UseCassetteThemeResult {
  const { theme, toggleTheme } = useTemplateTheme(CASSETTE_THEME_KEY);

  const tokens = useMemo<CassetteThemeTokens>(() => {
    const isDark = theme === 'dark';

    if (isDark) {
      return {
        bg:           'bg-[#1a1610]',
        bgShell:      'bg-[#141210]',
        bgCard:       'bg-[#1f1c16]',
        bgLabel:      'bg-[#f5ecd5]',
        text:         'text-[#e8dfc8]',
        textMuted:    'text-[#a09070]',
        textFaint:    'text-[#6a5a40]',
        accent:       'bg-[#e8864a]',
        accentText:   'text-[#e8864a]',
        border:       'border-[#2e2820]',
        borderStrong: 'border-[#4a3c28]',
        stripe:       'bg-[#e8864a]',
        reel:         'border-[#3a3020]',
        reelCenter:   'bg-[#2a2418]',
        trackLine:    'bg-[#2e2820]',
      };
    }

    // Light: warm cream/tape paper aesthetic
    return {
      bg:           'bg-[#f5f0e8]',
      bgShell:      'bg-[#2a2418]',
      bgCard:       'bg-[#faf6ee]',
      bgLabel:      'bg-[#f5ecd5]',
      text:         'text-[#1a1410]',
      textMuted:    'text-[#6a5a40]',
      textFaint:    'text-[#a09070]',
      accent:       'bg-[#c8522a]',
      accentText:   'text-[#c8522a]',
      border:       'border-[#d8cdb8]',
      borderStrong: 'border-[#b8a888]',
      stripe:       'bg-[#c8522a]',
      reel:         'border-[#4a3c28]',
      reelCenter:   'bg-[#3a3020]',
      trackLine:    'bg-[#d8cdb8]',
    };
  }, [theme]);

  return { theme, toggleTheme, tokens };
}
