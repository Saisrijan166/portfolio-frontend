import React from 'react';
import { NT, NEON_COPY } from '../constants';
import type { NeonPlaceholderProps } from '../types';

export function SectionPlaceholder({ cmd, desc, tokens }: NeonPlaceholderProps) {
  return (
    <div className={`border border-dashed rounded-sm p-6 ${tokens.border} ${tokens.textFaint}`}>
      <p className="text-xs font-bold mb-2">{NEON_COPY.prompt} {cmd}</p>
      <p className="text-sm italic">{desc}</p>
    </div>
  );
}
