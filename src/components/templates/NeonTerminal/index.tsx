'use client';

import React from 'react';
import { ThemeToggle } from '../shared/ThemeToggle';
import type { NeonTerminalProps } from './types';
import { useNeonTheme } from './hooks/useNeonTheme';
import { useNeonSections } from './hooks/useNeonSections';
import { NT } from './constants';
import { Sidebar } from './components/Sidebar';
import { Content } from './components/Content';

export default function NeonTerminal({ data, isPreview }: NeonTerminalProps) {
  const { theme, toggleTheme, tokens } = useNeonTheme();
  const visibleSections = useNeonSections(data, isPreview);

  return (
    <div
      className={`${NT.root} ${tokens.bg} ${tokens.text}`}
      data-theme={theme}
    >
      {/* Scanline overlay — pure CSS, zero JS */}
      <div
        className="pointer-events-none fixed inset-0 z-50 select-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)',
          mixBlendMode: 'multiply',
        }}
      />

      {/* Subtle radial glow in dark mode */}
      {theme === 'dark' && (
        <div
          className="pointer-events-none fixed inset-0 z-0 select-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 60% 40%, rgba(57,255,20,0.03) 0%, transparent 70%)',
          }}
        />
      )}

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
      />

      <Content
        data={data}
        isPreview={isPreview}
        tokens={tokens}
      />
    </div>
  );
}
