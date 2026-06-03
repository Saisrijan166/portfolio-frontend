import React from 'react';
import { BRUTALIST_CLASSES, BRUTALIST_COPY } from '../constants';
import type { BrutalistDataProps } from '../types';
import { Placeholder } from './Placeholder';

export const ExperienceEducationPanel = React.memo(function ExperienceEducationPanel({ data, isPreview, tokens }: BrutalistDataProps) {
  return (
    <div style={{ borderRight: tokens.borderHv, borderBottom: tokens.borderHv }} className={BRUTALIST_CLASSES.panel}>
      <section style={{ borderBottom: tokens.borderHv }} className={BRUTALIST_CLASSES.aboutSection}>
        <h3 style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.majorTitle}>{BRUTALIST_COPY.experience}</h3>
        {data.experience.length > 0 || isPreview ? (
          data.experience.length > 0 ? (
            <div className="space-y-10">
              {data.experience.map((exp, index) => (
                <article key={index}>
                  <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                    <span style={{ background: tokens.fg, color: tokens.bg }} className={BRUTALIST_CLASSES.durationBadge}>
                      {exp.duration}
                    </span>
                  </div>
                  <h4 style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.expTitle}>{exp.roleTitle}</h4>
                  <h5 style={{ color: tokens.accent }} className={BRUTALIST_CLASSES.expCompany}>{exp.company}</h5>
                  <ul style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.expList}>
                    {(exp.responsibilities ?? []).map((responsibility, itemIndex) => (
                      <li key={itemIndex} className="flex gap-2">
                        <span style={{ color: tokens.accent }} className="flex-shrink-0 font-black">—</span>
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : <Placeholder label={BRUTALIST_COPY.experience} tokens={tokens} />
        ) : null}
      </section>

      {(data.education.length > 0 || isPreview) && (
        <section>
          <h3 style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.educationTitle}>{BRUTALIST_COPY.education}</h3>
          {data.education.length > 0 ? (
            <div className="space-y-8">
              {data.education.map((education, index) => (
                <article key={index}>
                  <span style={{ color: tokens.muted, opacity: 0.5 }} className={BRUTALIST_CLASSES.educationMeta}>{education.duration}</span>
                  <h4 style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.educationItemTitle}>{education.degree || education.roleTitle}</h4>
                  <h5 style={{ color: tokens.accent }} className="font-serif italic font-bold mt-1">{education.institute || education.company}</h5>
                  {(education.scoreLabel || education.location) && (
                    <div style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.educationDetails}>
                      {education.scoreLabel && education.scoreValue && <span>{education.scoreLabel}: {education.scoreValue}</span>}
                      {education.location && <span>{education.location}</span>}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : <Placeholder label={BRUTALIST_COPY.education} tokens={tokens} />}
        </section>
      )}
    </div>
  );
});
