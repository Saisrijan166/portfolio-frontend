import React from 'react';
import { CC } from '../constants';
import type { CassetteThemeTokens } from '../types';

interface Props {
  title: string;
  side: string;
  index: number;
  tokens: CassetteThemeTokens;
  isDark: boolean;
}

export function SectionHeader({ title, side, index, tokens, isDark }: Props) {
  const sideColor = isDark
    ? side === 'A' ? 'bg-[#e8864a] text-[#1a1410]' : 'bg-[#4a7ab8] text-white'
    : side === 'A' ? 'bg-[#c8522a] text-white'      : 'bg-[#2a5a9a] text-white';

  return (
    <div className={CC.sectionHdr}>
      {/* Side badge */}
      <span className={`${CC.sectionSide} ${sideColor} text-[10px] font-black tracking-[0.2em]`}>
        {side}
      </span>

      {/* Title */}
      <span className={`${CC.sectionTitle} ${tokens.textMuted}`}>{title}</span>

      {/* Rule */}
      <span className={`${CC.sectionRule} ${tokens.trackLine}`} />

      {/* Track number */}
      <span className={`${CC.sectionNum} ${tokens.textFaint}`}>
        T{String(index).padStart(2, '0')}
      </span>
    </div>
  );
}
