import React from 'react';
import { EDITORIAL_CLASSES, EDITORIAL_COPY } from '../constants';
import type { EditorialDataProps } from '../types';
import { SectionPlaceholder } from './SectionPlaceholder';

export const ExperienceSection = React.memo(function ExperienceSection({ data, isPreview, tokens }: EditorialDataProps) {
  if (data.experience.length === 0 && !isPreview) return null;

  return (
    <section id="experience" className={`${EDITORIAL_CLASSES.section} ${tokens.borderCol}`}>
      <h3 className={`${EDITORIAL_CLASSES.sectionTitle} ${tokens.accent}`}>{EDITORIAL_COPY.sectionLabels.experience}</h3>
      {data.experience.length > 0 ? (
        <div className="space-y-16">
          {data.experience.map((experience, index) => (
            <article key={index} className={EDITORIAL_CLASSES.experienceGrid}>
              <div className="md:col-span-3">
                <p className={`${EDITORIAL_CLASSES.experienceDate} ${tokens.textMuted}`}>{experience.duration}</p>
              </div>
              <div className={EDITORIAL_CLASSES.experienceContent}>
                <h4 className={EDITORIAL_CLASSES.experienceTitle}>{experience.roleTitle}</h4>
                <h5 className={`${EDITORIAL_CLASSES.experienceCompany} ${tokens.accent}`}>{experience.company}</h5>
                <div className={EDITORIAL_CLASSES.experienceBody}>
                  {(experience.responsibilities ?? []).map((responsibility, itemIndex) => <p key={itemIndex}>{responsibility}</p>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : <SectionPlaceholder title="Experience" desc={EDITORIAL_COPY.placeholders.experience} tokens={tokens} />}
    </section>
  );
});
