'use client';

import React from 'react';
import { ThemeToggle } from '../shared/ThemeToggle';
import type { CassettePortfolioProps } from './types';
import { useCassetteTheme }    from './hooks/useCassetteTheme';
import { useCassetteSections } from './hooks/useCassetteSections';
import { CC } from './constants';
import { Sidebar } from './components/Sidebar';
import { Content } from './components/Content';

export default function CassettePortfolio({ data, isPreview }: CassettePortfolioProps) {
  const { theme, toggleTheme, tokens } = useCassetteTheme();
  const visibleSections = useCassetteSections(data, isPreview);

  return (
    <div
      className={`${CC.root} ${tokens.bg} ${tokens.text}`}
      data-theme={theme}
    >
      {/* VHS scanline overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50 select-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.025) 3px, rgba(0,0,0,0.025) 4px)',
          mixBlendMode: 'multiply',
        }}
      />

      <ThemeToggle
        theme={theme}
        onToggle={toggleTheme}
        variant="editorial"
        className="z-50"
      />

      <Sidebar
        data={data}
        sections={visibleSections}
        tokens={tokens}
        theme={theme}
      />

      <Content
        data={data}
        isPreview={isPreview}
        tokens={tokens}
        theme={theme}
      />
    </div>
  );
}
