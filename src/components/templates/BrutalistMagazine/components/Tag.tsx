import React from 'react';
import { BRUTALIST_CLASSES } from '../constants';
import type { TagProps } from '../types';

export const Tag = React.memo(function Tag({ children, tokens }: TagProps) {
  return (
    <span
      style={{ border: `1.5px solid ${tokens.fg}`, color: tokens.fg, background: 'transparent' }}
      className={BRUTALIST_CLASSES.tag}
    >
      {children}
    </span>
  );
});

export const InvTag = React.memo(function InvTag({ children, tokens }: TagProps) {
  return (
    <span
      style={{ border: `1.5px solid ${tokens.invFg}`, color: tokens.invFg }}
      className={BRUTALIST_CLASSES.invTag}
    >
      {children}
    </span>
  );
});
