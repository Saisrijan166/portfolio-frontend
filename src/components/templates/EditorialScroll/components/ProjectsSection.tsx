import React from 'react';
import { EDITORIAL_CLASSES, EDITORIAL_COPY } from '../constants';
import type { EditorialDataProps } from '../types';
import { SectionPlaceholder } from './SectionPlaceholder';

export const ProjectsSection = React.memo(function ProjectsSection({ data, isPreview, tokens }: EditorialDataProps) {
  if (data.projects.length === 0 && !isPreview) return null;

  return (
    <section id="projects" className={`${EDITORIAL_CLASSES.section} ${tokens.borderCol}`}>
      {(data.projects.filter(p => !p.research).length > 0 || isPreview) && (
        <>
          <h3 className={`${EDITORIAL_CLASSES.sectionTitle} ${tokens.accent}`}>{EDITORIAL_COPY.sectionLabels.projects}</h3>
          {data.projects.filter(p => !p.research).length > 0 ? (
            <div className="space-y-20 mb-20">
              {data.projects.filter(p => !p.research).map((project, index) => (
                <article key={index} className={EDITORIAL_CLASSES.projectArticle}>
                  <div className={EDITORIAL_CLASSES.projectHeader}>
                    <h4 className={EDITORIAL_CLASSES.projectTitle}>
                      {project.liveLink || project.sourceLink ? (
                        <a href={project.liveLink || project.sourceLink} target="_blank" rel="noreferrer" className="hover:underline">{project.name} ↗</a>
                      ) : project.name}
                    </h4>
                    <span className={EDITORIAL_CLASSES.projectYear}>{project.year}</span>
                  </div>
                  <p className={EDITORIAL_CLASSES.projectOverview}>{project.overview}</p>
                  {project.techStack && project.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tag, itemIndex) => <span key={itemIndex} className={`${EDITORIAL_CLASSES.projectTag} ${tokens.textMuted}`}>#{tag}</span>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : <SectionPlaceholder title="Projects" desc={EDITORIAL_COPY.placeholders.projects} tokens={tokens} />}
        </>
      )}

      {data.projects.filter(p => p.research).length > 0 && (
        <>
          <h3 className={`${EDITORIAL_CLASSES.sectionTitle} ${tokens.accent}`}>Research Papers</h3>
          <div className="space-y-20">
            {data.projects.filter(p => p.research).map((project, index) => (
              <article key={`res-${index}`} className={EDITORIAL_CLASSES.projectArticle}>
                <div className={EDITORIAL_CLASSES.projectHeader}>
                  <h4 className={EDITORIAL_CLASSES.projectTitle}>
                    {project.liveLink || project.sourceLink ? (
                      <a href={project.liveLink || project.sourceLink} target="_blank" rel="noreferrer" className="hover:underline">{project.name} ↗</a>
                    ) : project.name}
                  </h4>
                  <span className={EDITORIAL_CLASSES.projectYear}>{project.year}</span>
                </div>
                <p className={EDITORIAL_CLASSES.projectOverview}>{project.overview}</p>
                {project.techStack && (
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tag, itemIndex) => <span key={itemIndex} className={`${EDITORIAL_CLASSES.projectTag} ${tokens.textMuted}`}>#{tag}</span>)}
                  </div>
                )}
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
});
