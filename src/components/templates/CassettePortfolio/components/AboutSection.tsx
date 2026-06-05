import React from 'react';
import { CC, CASSETTE_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { NeonDataProps } from '../types';

// Re-export with correct type name
export const AboutSection = React.memo(function AboutSection({
  data, isPreview, tokens, theme,
}: NeonDataProps & { theme: 'light' | 'dark' }) {
  const bio = data.about?.bio || data.about?.summary;
  if (!bio && !isPreview) return null;

  return (
    <section id="about" className={`${CC.section} ${tokens.border}`}>
      <SectionHeader
        title="BIOGRAPHY"
        side="A"
        index={1}
        tokens={tokens}
        isDark={theme === 'dark'}
      />
      {bio ? (
        <div className="max-w-3xl">
          <blockquote className={`${CC.aboutQuote} ${tokens.text}`}>
            "{bio}"
          </blockquote>
          <div className={`${CC.aboutAttrib} ${tokens.textMuted}`}>
            <div className={`${CC.aboutLine} ${tokens.trackLine}`} />
            <span>{data.identity?.name ?? ''}</span>
          </div>
        </div>
      ) : (
        <SectionPlaceholder label={CASSETTE_COPY.placeholders.about} tokens={tokens} />
      )}
    </section>
  );
});
