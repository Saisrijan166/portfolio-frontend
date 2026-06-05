import React from 'react';
import { NT } from '../constants';
import type { NeonThemeTokens } from '../types';

interface SectionHeaderProps {
  cmd: string;
  index: number;
  tokens: NeonThemeTokens;
}

export function SectionHeader({ cmd, index, tokens }: SectionHeaderProps) {
  return (
    <div className={NT.sectionHdr}>
      <span className={`${NT.sectionCmd} ${tokens.accent}`}>{cmd}</span>
      <span className={`${NT.sectionLn} ${tokens.border}`} />
      <span className={`${NT.sectionNum} ${tokens.textFaint}`}>
        {String(index).padStart(2, '0')}
      </span>
    </div>
  );
}
