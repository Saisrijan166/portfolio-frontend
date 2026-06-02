import React from 'react';

export function PreviewPlaceholder({ label, msg }: { label: string; msg: string }) {
  return (
    <section className="nt-placeholder">
      <div className="nt-placeholder-label">-- {label}</div>
      <p className="nt-placeholder-msg">{msg}</p>
    </section>
  );
}
