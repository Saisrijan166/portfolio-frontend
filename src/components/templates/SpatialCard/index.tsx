'use client';

import React from 'react';
import { ThemeToggle } from '../shared/ThemeToggle';
import type { SpatialCardProps } from './types';
import { useSpatialTheme } from './hooks/useSpatialTheme';
import { useSpatialScroll } from './hooks/useSpatialScroll';
import { useSpatialSections } from './hooks/useSpatialSections';
import { useSpatialStyles } from './hooks/useSpatialStyles';
import { SPATIAL_CLASSES } from './constants';
import { AmbientBackground } from './components/AmbientBackground';
import { Header } from './components/Header';
import { CardsRail } from './components/CardsRail';
import { DotNavigation } from './components/DotNavigation';

export default function SpatialCard({ data, isPreview }: SpatialCardProps) {
  const { theme, toggleTheme, tokens } = useSpatialTheme();
  const { scrollRef, activeIndex, scrollTo } = useSpatialScroll();
  const sections = useSpatialSections(data, isPreview);
  useSpatialStyles();

  return (
    <div
      className={`${SPATIAL_CLASSES.root} ${tokens.pageBg} ${tokens.textPrimary}`}
      style={{ '--spatial-scrollbar-thumb': tokens.scrollbarThumb } as React.CSSProperties}
      data-theme={theme}
    >
      <ThemeToggle theme={theme} onToggle={toggleTheme} variant="spatial" className="z-50" />
      <AmbientBackground tokens={tokens} />
      <Header data={data} tokens={tokens} isPreview={isPreview} />
      <CardsRail data={data} tokens={tokens} isPreview={isPreview} scrollRef={scrollRef} />
      <DotNavigation activeIndex={activeIndex} onScrollTo={scrollTo} sections={sections} tokens={tokens} />
    </div>
  );
}
