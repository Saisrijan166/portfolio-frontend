import React from 'react';

export function SectionHeader({ label }: { label: string }) {
  return (
    <div className="nt-section-header">
      <span className="nt-section-label">-- {label}</span>
      <div className="nt-section-line" />
      <span className="nt-section-end">■</span>
    </div>
  );
}
