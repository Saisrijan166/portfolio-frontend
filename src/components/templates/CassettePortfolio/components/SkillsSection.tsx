import React from 'react';
import { CC, CASSETTE_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { CassetteDataProps } from '../types';

export const SkillsSection = React.memo(function SkillsSection({
  data, isPreview, tokens, theme,
}: CassetteDataProps & { theme: 'light' | 'dark' }) {
  const skills = data.skills ?? [];
  if (skills.length === 0 && !isPreview) return null;

  const isDark = theme === 'dark';

  const grouped = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    const cat = skill.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  const tagBase = isDark
    ? 'bg-[#1f1c16] border-[#3a3020] text-[#a09070] hover:border-[#e8864a] hover:text-[#e8864a]'
    : 'bg-[#faf6ee] border-[#d8cdb8] text-[#6a5a40] hover:border-[#c8522a] hover:text-[#c8522a]';

  return (
    <section id="skills" className={`${CC.section} ${tokens.border}`}>
      <SectionHeader title="SKILLS" side="B" index={4} tokens={tokens} isDark={isDark} />

      {skills.length > 0 ? (
        <div className={CC.skillGroups}>
          {Object.entries(grouped).map(([cat, items], gi) => (
            <div key={cat}>
              <div className={CC.skillGroupHdr}>
                <span className={`${CC.skillGroupNum} ${tokens.textFaint}`}>
                  {String(gi + 1).padStart(2, '0')}
                </span>
                <span className={`${CC.skillGroupName} ${tokens.textMuted}`}>{cat}</span>
                <div className={`${CC.skillGroupRule} ${tokens.trackLine}`} />
              </div>
              <div className={CC.skillTags}>
                {items.map((skill, si) => (
                  <span
                    key={si}
                    className={`${CC.skillTag} ${tagBase} cursor-default`}
                    title={skill.proficiency ? `${skill.proficiency}%` : undefined}
                  >
                    {skill.name}
                    {skill.proficiency != null && (
                      <span className={CC.skillLevel}>{skill.proficiency}%</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <SectionPlaceholder label={CASSETTE_COPY.placeholders.skills} tokens={tokens} />
      )}
    </section>
  );
});
