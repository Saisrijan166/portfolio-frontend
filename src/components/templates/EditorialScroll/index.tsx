'use client';

import React from 'react';
import { ThemeToggle } from '../shared/ThemeToggle';
import type { EditorialScrollProps } from './types';
import { useEditorialTheme } from './hooks/useEditorialTheme';
import { useEditorialSections } from './hooks/useEditorialSections';
import { EDITORIAL_CLASSES } from './constants';
import { Sidebar } from './components/Sidebar';
import { Content } from './components/Content';

export default function EditorialScroll({ data, isPreview }: EditorialScrollProps) {
  const { theme, toggleTheme, tokens } = useEditorialTheme();
  const visibleSections = useEditorialSections(data, isPreview);
  return (
    <div className={`${EDITORIAL_CLASSES.root} ${tokens.bgMain} ${tokens.textMain}`} data-theme={theme}>
      <ThemeToggle theme={theme} onToggle={toggleTheme} variant="editorial" className="z-50" />
      <Sidebar data={data} sections={visibleSections} tokens={tokens} />
      <Content data={data} isPreview={isPreview} tokens={tokens} />
    </div>
  );
}
