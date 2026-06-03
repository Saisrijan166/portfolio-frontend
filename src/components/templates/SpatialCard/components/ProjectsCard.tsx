import React from 'react';
import { SPATIAL_CLASSES } from '../constants';
import type { SpatialDataProps } from '../types';
import { Card } from './Card';

export const ProjectsCard = React.memo(function ProjectsCard({ data, isPreview, tokens }: SpatialDataProps) {
  return (
    <>
      <Card index={4} title="Projects" emoji="🚀" hasData={data.projects.filter(p => !p.research).length > 0} tokens={tokens} isPreview={isPreview}>
        <div className="space-y-5">
          {data.projects.filter(p => !p.research).map((project, index) => (
            <div key={index} className={`${SPATIAL_CLASSES.projectCard} ${tokens.pillBorder} ${tokens.pillBg}`}>
              <div className="flex items-start justify-between gap-4 mb-3">
                <h4 className={`text-base font-bold leading-snug ${tokens.textPrimary}`}>
                  {project.liveLink || project.sourceLink ? (
                    <a href={project.liveLink || project.sourceLink} target="_blank" rel="noreferrer" className="hover:underline">{project.name} ↗</a>
                  ) : project.name}
                </h4>
                <span className={`flex-shrink-0 text-xs font-bold tracking-widest uppercase ${tokens.textTertiary}`}>{project.year}</span>
              </div>
              <p className={`text-sm leading-relaxed mb-4 ${tokens.textSecondary}`}>{project.overview}</p>
              {project.techStack && project.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tag, itemIndex) => <span key={itemIndex} className={`${SPATIAL_CLASSES.projectTag} ${tokens.accentBg} ${tokens.accentText} ${tokens.accentBorder}`}>{tag}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
      
      {data.projects.filter(p => p.research).length > 0 && (
        <Card index={4.1} title="Research Papers" emoji="🔬" hasData={true} tokens={tokens} isPreview={isPreview}>
          <div className="space-y-5">
            {data.projects.filter(p => p.research).map((project, index) => (
              <div key={index} className={`${SPATIAL_CLASSES.projectCard} ${tokens.pillBorder} ${tokens.pillBg}`}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h4 className={`text-base font-bold leading-snug ${tokens.textPrimary}`}>
                    {project.liveLink || project.sourceLink ? (
                      <a href={project.liveLink || project.sourceLink} target="_blank" rel="noreferrer" className="hover:underline">{project.name} ↗</a>
                    ) : project.name}
                  </h4>
                  <span className={`flex-shrink-0 text-xs font-bold tracking-widest uppercase ${tokens.textTertiary}`}>{project.year}</span>
                </div>
                <p className={`text-sm leading-relaxed mb-4 ${tokens.textSecondary}`}>{project.overview}</p>
                {project.techStack && project.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tag, itemIndex) => <span key={itemIndex} className={`${SPATIAL_CLASSES.projectTag} ${tokens.accentBg} ${tokens.accentText} ${tokens.accentBorder}`}>{tag}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}
    </>
  );
});
