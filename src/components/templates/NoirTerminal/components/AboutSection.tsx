import React from 'react';
import { SectionHeader } from './SectionHeader';

export function AboutSection({ bio }: { bio: string }) {
  return (
    <section className="nt-section">
      <SectionHeader label="ABOUT" />
      <div className="nt-about">
        <div className="nt-about-bar" />
        <p className="nt-about-text">{bio}</p>
      </div>
    </section>
  );
}
