import React from 'react';
import { BRUTALIST_CLASSES, BRUTALIST_COPY } from '../constants';
import type { PlaceholderProps } from '../types';

export const Placeholder = React.memo(function Placeholder({ label, inverted = false, tokens }: PlaceholderProps) {
  const color = inverted ? tokens.invFg : tokens.fg;

  return (
    <div style={{ border: `2px dashed ${color}`, opacity: 0.4 }} className={BRUTALIST_CLASSES.placeholder}>
      <p className={BRUTALIST_CLASSES.placeholderText} style={inverted ? { color } : undefined}>
        {label} — {BRUTALIST_COPY.noData}
      </p>
    </div>
  );
});
