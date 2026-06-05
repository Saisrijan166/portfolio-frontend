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
        <div className="flex flex-col gap-6">
          {(() => {
            const grouped = data.skills.reduce<Record<string, typeof data.skills>>((acc, skill) => {
              const domain = skill.domain || 'Other';
              if (!acc[domain]) acc[domain] = [];
              acc[domain].push(skill);
              return acc;
            }, {});
            return Object.entries(grouped).map(([domain, domainSkills]) => (
              <div key={domain}>
                <h4 className={`text-xs font-bold uppercase tracking-widest mb-3 opacity-60 ${tokens.textMain}`}>{domain}</h4>
                <div className="flex flex-wrap gap-3">
                  {domainSkills.map((skill, index) => <span key={index} className={`${EDITORIAL_CLASSES.skillTag} ${tokens.borderCol}`}>{skill.name}</span>)}
                </div>
              </div>
            ));
          })()}
        </div>
      ) : <SectionPlaceholder title="Skills" desc={EDITORIAL_COPY.placeholders.skills} tokens={tokens} />}
    </section>
  );
});
