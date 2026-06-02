'use client';

import React from 'react';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useBrutalistTheme } from './hooks/useBrutalistTheme';
import { BRUTALIST_CLASSES } from './constants';
import type { BrutalistMagazineProps } from './types';
import { Masthead } from './components/Masthead';
import { MainGrid } from './components/MainGrid';
import { Footer } from './components/Footer';

export default function BrutalistMagazine({ data, isPreview }: BrutalistMagazineProps) {
  const { theme, toggleTheme, tokens } = useBrutalistTheme();
  return (
    <div
      style={{ ...tokens.cssVars, background: tokens.bg, color: tokens.fg, minHeight: '100vh' }}
      data-theme={theme}
      className={BRUTALIST_CLASSES.root}
    >
      <ThemeToggle
        theme={theme}
        onToggle={toggleTheme}
        variant="brutalist"
        className="z-50 rounded-none"
        style={{ border: `2px solid ${tokens.fg}` }}
      />
      <Masthead data={data} tokens={tokens} isPreview={isPreview} />
      <MainGrid data={data} tokens={tokens} isPreview={isPreview} />
      <Footer data={data} tokens={tokens} isPreview={isPreview} />
    </div>
  );
}
