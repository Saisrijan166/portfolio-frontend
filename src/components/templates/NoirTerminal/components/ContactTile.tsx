import React from 'react';

export function ContactTile({ label, href, value }: { label: string; href: string; value: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="nt-contact-tile">
      <div className="nt-contact-label">{label}</div>
      <div className="nt-contact-value">{value}</div>
    </a>
  );
}
