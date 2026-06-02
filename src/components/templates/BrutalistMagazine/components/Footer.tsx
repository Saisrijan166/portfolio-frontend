import React from 'react';
import { BRUTALIST_CLASSES, BRUTALIST_COPY } from '../constants';
import { getCopyrightYear } from '../utils/date';
import type { BrutalistDataProps } from '../types';

export const Footer = React.memo(function Footer({ data, tokens }: BrutalistDataProps) {
  return (
    <footer style={{ borderTop: tokens.borderHv, color: tokens.fg }} className={BRUTALIST_CLASSES.footer}>
      <span>© {getCopyrightYear()} {data.identity.name}</span>
      <span style={{ color: tokens.accent }}>{BRUTALIST_COPY.edition}</span>
    </footer>
  );
});
