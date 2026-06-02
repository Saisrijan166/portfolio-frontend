import React from 'react';
import { EDITORIAL_CLASSES, EDITORIAL_COPY } from '../constants';
import type { EditorialDataProps } from '../types';
import { SectionPlaceholder } from './SectionPlaceholder';

export const SkillsSection = React.memo(function SkillsSection({ data, isPreview, tokens }: EditorialDataProps) {
  if (data.skills.length === 0 && !isPreview) return null;

  return (
    <section id="skills" className={`${EDITORIAL_CLASSES.section} ${tokens.borderCol}`}>
      <h3 className={`${EDITORIAL_CLASSES.sectionTitle} ${tokens.accent}`}>{EDITORIAL_COPY.sectionLabels.skills}</h3>
      {data.skills.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {data.skills.map((skill, index) => <span key={index} className={`${EDITORIAL_CLASSES.skillTag} ${tokens.borderCol}`}>{skill.name}</span>)}
        </div>
      ) : <SectionPlaceholder title="Skills" desc={EDITORIAL_COPY.placeholders.skills} tokens={tokens} />}
    </section>
  );
});
