import React from 'react';
import { EDITORIAL_CLASSES, EDITORIAL_COPY } from '../constants';
import type { EditorialDataProps } from '../types';
import { SectionPlaceholder } from './SectionPlaceholder';

export const EducationSection = React.memo(function EducationSection({ data, isPreview, tokens }: EditorialDataProps) {
  if (data.education.length === 0 && !isPreview) return null;

  return (
    <section id="education" className={`${EDITORIAL_CLASSES.section} ${tokens.borderCol}`}>
      <h3 className={`${EDITORIAL_CLASSES.sectionTitle} ${tokens.accent}`}>{EDITORIAL_COPY.sectionLabels.education}</h3>
      {data.education.length > 0 ? (
        <div className="space-y-12">
          {data.education.map((education, index) => (
            <article key={index} className={EDITORIAL_CLASSES.educationArticle}>
              <div className="w-32 shrink-0">
                <p className={`${EDITORIAL_CLASSES.educationDate} ${tokens.textMuted}`}>{education.duration}</p>
              </div>
              <div>
                <h4 className={EDITORIAL_CLASSES.educationTitle}>{education.degree || education.roleTitle}</h4>
                <h5 className={`text-base italic mb-2 ${tokens.accent}`}>{education.institute || education.company}</h5>
                {(education.scoreLabel || education.location) && (
                  <div className={`${EDITORIAL_CLASSES.educationMeta} ${tokens.textMuted}`}>
                    {education.scoreLabel && education.scoreValue && <span className="mr-4">{education.scoreLabel}: {education.scoreValue}</span>}
                    {education.location && <span>{education.location}</span>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : <SectionPlaceholder title="Education" desc={EDITORIAL_COPY.placeholders.education} tokens={tokens} />}
    </section>
  );
});
