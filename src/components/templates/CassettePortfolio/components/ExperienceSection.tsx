import React from 'react';
import { CC, CASSETTE_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { CassetteDataProps } from '../types';

export const ExperienceSection = React.memo(function ExperienceSection({
  data, isPreview, tokens, theme,
}: CassetteDataProps & { theme: 'light' | 'dark' }) {
  const experience = data.experience ?? [];
  if (experience.length === 0 && !isPreview) return null;

  const isDark = theme === 'dark';
  const dotAccent = isDark ? 'border-[#e8864a] bg-[#e8864a]' : 'border-[#c8522a] bg-[#c8522a]';
  const lineColor = isDark ? 'bg-[#2e2820]' : 'bg-[#d8cdb8]';

  return (
    <section id="experience" className={`${CC.section} ${tokens.border}`}>
      <SectionHeader title="EXPERIENCE" side="A" index={2} tokens={tokens} isDark={isDark} />

      {experience.length > 0 ? (
        <div className={CC.expList}>
          {experience.map((exp, i) => {
            const responsibilities = exp.responsibilities ?? [];
            return (
              <article key={i} className={CC.expItem}>
                {/* Timeline column */}
                <div className={CC.expTimeline}>
                  <div className={`${CC.expDot} ${dotAccent}`} />
                  <span className={`${CC.expDuration} ${tokens.textFaint}`}>{exp.duration}</span>
                  {i < experience.length - 1 && (
                    <div className={`${CC.expLine} ${lineColor}`} />
                  )}
                </div>

                {/* Body */}
                <div className={CC.expBody}>
                  <div className="flex flex-wrap items-start gap-2 mb-1">
                    <h4 className={`${CC.expRole} ${tokens.text}`}>{exp.roleTitle}</h4>
                    {exp.current && (
                      <span className={`${CC.expCurrent} ${tokens.border} ${tokens.accentText}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        NOW PLAYING
                      </span>
                    )}
                  </div>
                  <h5 className={`${CC.expCompany} ${tokens.accentText}`}>{exp.company}</h5>

                  {responsibilities.length > 0 && (
                    <div className={`${CC.expDesc} ${tokens.textMuted}`}>
                      {responsibilities.map((line, j) => (
                        <p key={j} className={CC.expDescLine}>
                          <span className={`${CC.expBullet} mt-2 flex-shrink-0 ${isDark ? 'bg-[#e8864a]' : 'bg-[#c8522a]'}`} />
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <SectionPlaceholder label={CASSETTE_COPY.placeholders.experience} tokens={tokens} />
      )}
    </section>
  );
});
