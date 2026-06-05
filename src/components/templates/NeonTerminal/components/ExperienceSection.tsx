import React from 'react';
import { NT, NEON_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { NeonDataProps } from '../types';

export const ExperienceSection = React.memo(function ExperienceSection({ data, isPreview, tokens }: NeonDataProps) {
  const experience = data.experience ?? [];
  if (experience.length === 0 && !isPreview) return null;

  return (
    <section id="experience" className={`${NT.section} ${tokens.border}`}>
      <SectionHeader cmd={NEON_COPY.sectionCmds.experience} index={2} tokens={tokens} />

      {experience.length > 0 ? (
        <div className={NT.expList}>
          {experience.map((exp, i) => {
            const responsibilities = exp.responsibilities ?? [];
            return (
              <article key={i} className={NT.expItem}>
                {/* Date column */}
                <div className={`${NT.expMeta} ${tokens.textFaint}`}>
                  <p className={`${NT.expDuration} ${tokens.accentDim}`}>{exp.duration}</p>
                  {exp.location && (
                    <p className="mt-1">{exp.location}</p>
                  )}
                  {exp.current && (
                    <span className={`inline-block mt-2 text-[10px] px-1.5 py-0.5 border rounded-sm ${tokens.borderAccent} ${tokens.accent}`}>
                      CURRENT
                    </span>
                  )}
                </div>

                {/* Body column */}
                <div className={NT.expBody}>
                  <h4 className={`${NT.expRole} ${tokens.text}`}>{exp.roleTitle}</h4>
                  <h5 className={`${NT.expCompany} ${tokens.accentDim}`}>{exp.company}</h5>

                  {responsibilities.length > 0 && (
                    <div className={`${NT.expDesc} ${tokens.textDim}`}>
                      {responsibilities.map((line, j) => (
                        <p key={j} className="flex gap-2">
                          <span className={`${tokens.textFaint} select-none flex-shrink-0`}>—</span>
                          <span>{line}</span>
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
        <SectionPlaceholder
          cmd={NEON_COPY.sectionCmds.experience}
          desc={NEON_COPY.placeholders.experience}
          tokens={tokens}
        />
      )}
    </section>
  );
});
