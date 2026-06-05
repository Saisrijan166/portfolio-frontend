import React from 'react';
import { CC } from '../constants';
import type { CassettePlaceholderProps } from '../types';

export function SectionPlaceholder({ label, tokens }: CassettePlaceholderProps) {
  return (
    <div className={`${CC.placeholder} ${tokens.border} ${tokens.textFaint}`}>
      <p className={CC.placeholderText}>{label}</p>
    </div>
  );
}
