import React from 'react';
import { CC, CASSETTE_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { CassetteDataProps } from '../types';

export const EducationSection = React.memo(function EducationSection({
  data, isPreview, tokens, theme,
}: CassetteDataProps & { theme: 'light' | 'dark' }) {
  const education = data.education ?? [];
  if (education.length === 0 && !isPreview) return null;

  const isDark = theme === 'dark';
  const badgeBg = isDark ? 'bg-[#2e2820] border-[#4a3c28]' : 'bg-[#f0e8d5] border-[#b8a880]';

  return (
    <section id="education" className={`${CC.section} ${tokens.border}`}>
      <SectionHeader title="EDUCATION" side="A" index={3} tokens={tokens} isDark={isDark} />

      {education.length > 0 ? (
        <div className={CC.eduList}>
          {education.map((edu, i) => {
            const degree   = edu.degree || edu.roleTitle || '';
            const school   = edu.institute || edu.company || '';
            const initials = school.split(' ').map((w: string) => w[0]).join('').substring(0, 3).toUpperCase();

            return (
              <article key={i} className={CC.eduItem}>
                {/* Initials badge */}
                <div className={`${CC.eduBadge} ${badgeBg} ${tokens.accentText}`}>
                  {initials}
                </div>

                <div className={CC.eduBody}>
                  <h4 className={`${CC.eduDegree} ${tokens.text}`}>{degree}</h4>
                  <p className={`${CC.eduSchool} ${tokens.accentText}`}>{school}</p>
                  <p className={`${CC.eduMeta} ${tokens.textFaint}`}>
                    {edu.duration}
                    {edu.location ? ` · ${edu.location}` : ''}
                    {(edu.scoreLabel && edu.scoreValue) ? ` · ${edu.scoreLabel}: ${edu.scoreValue}` : ''}
                  </p>
                  {edu.description && (
                    <p className={`text-sm mt-2 leading-relaxed ${tokens.textMuted}`}>{edu.description}</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <SectionPlaceholder label={CASSETTE_COPY.placeholders.education} tokens={tokens} />
      )}
    </section>
  );
});
