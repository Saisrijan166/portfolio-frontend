import React from 'react';
import { NT, NEON_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { NeonDataProps } from '../types';

export const AboutSection = React.memo(function AboutSection({ data, isPreview, tokens }: NeonDataProps) {
  const bio = data.about?.bio || data.about?.summary;
  if (!bio && !isPreview) return null;

  // Split into paragraphs for the prompt-line treatment
  const paragraphs = bio ? bio.split(/\n+/).filter(Boolean) : [];

  return (
    <section id="about" className={`${NT.section} ${tokens.border}`}>
      <SectionHeader cmd={NEON_COPY.sectionCmds.about} index={1} tokens={tokens} />

      {bio ? (
        <div className="space-y-6 max-w-3xl">
          {paragraphs.map((para, i) => (
            <div key={i} className={NT.aboutLine}>
              <span className={`${NT.aboutPrompt} text-sm ${tokens.textFaint} select-none`}>
                {NEON_COPY.prompt}
              </span>
              <p className={`${NT.aboutText} ${tokens.text}`}>{para}</p>
            </div>
          ))}
        </div>
      ) : (
        <SectionPlaceholder
          cmd={NEON_COPY.sectionCmds.about}
          desc={NEON_COPY.placeholders.about}
          tokens={tokens}
        />
      )}
    </section>
  );
});
