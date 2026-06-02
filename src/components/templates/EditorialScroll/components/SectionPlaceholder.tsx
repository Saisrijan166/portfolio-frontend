import React from 'react';
import { EDITORIAL_CLASSES } from '../constants';
import type { SectionPlaceholderProps } from '../types';

export const SectionPlaceholder = React.memo(function SectionPlaceholder({ title, desc, tokens }: SectionPlaceholderProps) {
  return (
    <div className={`${EDITORIAL_CLASSES.placeholder} ${tokens.borderCol}`}>
      <h3 className={EDITORIAL_CLASSES.placeholderTitle}>{title}</h3>
      <p className="italic">{desc}</p>
    </div>
  );
});
