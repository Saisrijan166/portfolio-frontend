import React from 'react';
import { BRUTALIST_CLASSES, BRUTALIST_COPY, BRUTALIST_COLORS } from '../constants';
import { getIssueDate } from '../utils/date';
import type { BrutalistDataProps } from '../types';

export const Masthead = React.memo(function Masthead({ data, tokens }: BrutalistDataProps) {
  return (
    <header style={{ borderBottom: tokens.borderXl }}>
      <div style={{ borderBottom: tokens.border, background: tokens.invBg, color: tokens.invFg }} className={BRUTALIST_CLASSES.mastheadMeta}>
        <span>{BRUTALIST_COPY.volume}</span>
        <span className="hidden sm:inline">{getIssueDate()}</span>
        <span>{BRUTALIST_COPY.issue}</span>
      </div>

      <div className={BRUTALIST_CLASSES.mastheadNameWrap}>
        <h1 className={BRUTALIST_CLASSES.mastheadName} style={{ color: tokens.fg }}>
          {data.identity.name}
        </h1>
      </div>

      <div className={BRUTALIST_CLASSES.mastheadRoleWrap}>
        <h2 className={BRUTALIST_CLASSES.mastheadRole} style={{ color: tokens.accent }}>
          {data.identity.roleTitle}
        </h2>
        <div className={BRUTALIST_CLASSES.mastheadBars}>
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              style={{
                background: index % 2 === 0 ? tokens.fg : BRUTALIST_COLORS.accent,
                width: 10,
                height: 10 + index * 8,
              }}
            />
          ))}
        </div>
      </div>
    </header>
  );
});
