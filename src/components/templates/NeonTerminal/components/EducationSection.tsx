import React from 'react';
import { NT, NEON_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { NeonDataProps } from '../types';

export const EducationSection = React.memo(function EducationSection({ data, isPreview, tokens }: NeonDataProps) {
  const education = data.education ?? [];
  if (education.length === 0 && !isPreview) return null;

  return (
    <section id="education" className={`${NT.section} ${tokens.border}`}>
      <SectionHeader cmd={NEON_COPY.sectionCmds.education} index={3} tokens={tokens} />

      {education.length > 0 ? (
        <div className={NT.eduList}>
          {education.map((edu, i) => (
            <article key={i} className={NT.eduItem}>
              <div className={`${NT.eduDate} ${tokens.textFaint}`}>
                {edu.duration}
              </div>
              <div className={NT.eduBody}>
                <h4 className={`${NT.eduDegree} ${tokens.text}`}>{edu.roleTitle}</h4>
                <p className={`${NT.eduSchool} ${tokens.accentDim}`}>{edu.company}</p>
                {edu.grade && (
                  <span className={`${NT.eduGrade} ${tokens.border} ${tokens.textFaint}`}>
                    GPA / Grade: {edu.grade}
                  </span>
                )}
                {edu.description && (
                  <p className={`text-sm mt-3 leading-relaxed ${tokens.textDim}`}>
                    {edu.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <SectionPlaceholder
          cmd={NEON_COPY.sectionCmds.education}
          desc={NEON_COPY.placeholders.education}
          tokens={tokens}
        />
      )}
    </section>
  );
});
