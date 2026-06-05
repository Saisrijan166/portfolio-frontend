import React from 'react';
import { NT, NEON_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { NeonDataProps } from '../types';

export const SkillsSection = React.memo(function SkillsSection({ data, isPreview, tokens }: NeonDataProps) {
  const skills = data.skills ?? [];
  if (skills.length === 0 && !isPreview) return null;

  // Group by category
  const grouped = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    const cat = skill.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  const categories = Object.entries(grouped);

  return (
    <section id="skills" className={`${NT.section} ${tokens.border}`}>
      <SectionHeader cmd={NEON_COPY.sectionCmds.skills} index={4} tokens={tokens} />

      {skills.length > 0 ? (
        <div className={NT.skillGroups}>
          {categories.map(([category, items]) => (
            <div key={category} className={NT.skillGroup}>
              <p className={`${NT.skillCat} ${tokens.textFaint}`}>
                # {category}
              </p>
              <div className={NT.skillTags}>
                {items.map((skill, i) => (
                  <span
                    key={i}
                    className={`${NT.skillTag} ${tokens.border} ${tokens.textDim} hover:${tokens.borderAccent.replace('border-', '')} cursor-default`}
                    title={skill.proficiency ? `Proficiency: ${skill.proficiency}%` : undefined}
                  >
                    {skill.name}
                    {skill.proficiency != null && (
                      <span className={`ml-1.5 text-[9px] ${tokens.textFaint}`}>
                        {skill.proficiency}%
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <SectionPlaceholder
          cmd={NEON_COPY.sectionCmds.skills}
          desc={NEON_COPY.placeholders.skills}
          tokens={tokens}
        />
      )}
    </section>
  );
});
