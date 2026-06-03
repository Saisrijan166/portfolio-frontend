import React from 'react';
import { BRUTALIST_CLASSES, BRUTALIST_COPY } from '../constants';
import type { BrutalistDataProps } from '../types';
import { Placeholder } from './Placeholder';
import { InvTag } from './Tag';

export const ProjectsCertificationsPanel = React.memo(function ProjectsCertificationsPanel({ data, isPreview, tokens }: BrutalistDataProps) {
  return (
    <div style={{ background: tokens.invBg, color: tokens.invFg, borderBottom: tokens.borderHv }} className={BRUTALIST_CLASSES.panel}>
      {(data.projects.filter(p => !p.research).length > 0 || isPreview) && (
        <section style={{ borderBottom: `8px solid ${tokens.invFg}` }} className={BRUTALIST_CLASSES.aboutSection}>
          <h3 style={{ color: tokens.accent }} className={BRUTALIST_CLASSES.majorTitle}>{BRUTALIST_COPY.projects}</h3>
          {data.projects.filter(p => !p.research).length > 0 ? (
            <div className="space-y-12">
              {data.projects.filter(p => !p.research).map((project, index) => (
                <article key={index} className="group">
                  <div className="flex items-start justify-between gap-2 flex-wrap mb-2">
                    <span style={{ color: tokens.invFg, opacity: 0.45 }} className={BRUTALIST_CLASSES.projectYear}>{project.year}</span>
                    {(project.liveLink || project.sourceLink) && (
                      <a href={project.liveLink || project.sourceLink} target="_blank" rel="noreferrer" style={{ color: tokens.accent }} className={BRUTALIST_CLASSES.projectLink}>
                        {BRUTALIST_COPY.viewProject}
                      </a>
                    )}
                  </div>
                  <h4 style={{ color: tokens.invFg }} className={BRUTALIST_CLASSES.projectTitle}>{project.name}</h4>
                  <p style={{ color: tokens.invFg }} className={BRUTALIST_CLASSES.projectOverview}>{project.overview}</p>
                  {project.techStack && (
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tag, itemIndex) => <InvTag key={itemIndex} tokens={tokens}>{tag}</InvTag>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : <Placeholder label={BRUTALIST_COPY.projects} inverted tokens={tokens} />}
        </section>
      )}

      {data.projects.filter(p => p.research).length > 0 && (
        <section style={{ borderBottom: `8px solid ${tokens.invFg}` }} className={BRUTALIST_CLASSES.aboutSection}>
          <h3 style={{ color: tokens.accent }} className={BRUTALIST_CLASSES.majorTitle}>RESEARCH</h3>
          <div className="space-y-12">
            {data.projects.filter(p => p.research).map((project, index) => (
              <article key={`res-${index}`} className="group">
                <div className="flex items-start justify-between gap-2 flex-wrap mb-2">
                  <span style={{ color: tokens.invFg, opacity: 0.45 }} className={BRUTALIST_CLASSES.projectYear}>{project.year}</span>
                  {(project.liveLink || project.sourceLink) && (
                    <a href={project.liveLink || project.sourceLink} target="_blank" rel="noreferrer" style={{ color: tokens.accent }} className={BRUTALIST_CLASSES.projectLink}>
                      {BRUTALIST_COPY.viewProject}
                    </a>
                  )}
                </div>
                <h4 style={{ color: tokens.invFg }} className={BRUTALIST_CLASSES.projectTitle}>{project.name}</h4>
                <p style={{ color: tokens.invFg }} className={BRUTALIST_CLASSES.projectOverview}>{project.overview}</p>
                {project.techStack && (
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tag, itemIndex) => <InvTag key={itemIndex} tokens={tokens}>{tag}</InvTag>)}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {(data.certifications.length > 0 || isPreview) && (
        <section>
          <h3 style={{ color: tokens.invFg }} className={BRUTALIST_CLASSES.sectionTitle}>
            {BRUTALIST_COPY.certifications}<br />{BRUTALIST_COPY.certificationsBreak}
          </h3>
          {data.certifications.length > 0 ? (
            <div className="space-y-6">
              {data.certifications.map((certification, index) => (
                <article key={index} style={{ borderLeft: `4px solid ${tokens.accent}` }} className={BRUTALIST_CLASSES.certArticle}>
                  <h4 style={{ color: tokens.invFg }} className={BRUTALIST_CLASSES.certTitle}>{certification.title}</h4>
                  <p style={{ color: tokens.invFg }} className={BRUTALIST_CLASSES.certMeta}>
                    {certification.issuer} // {certification.issuedOn}
                  </p>
                </article>
              ))}
            </div>
          ) : <Placeholder label={BRUTALIST_COPY.certificationsBreak} inverted tokens={tokens} />}
        </section>
      )}
    </div>
  );
});
