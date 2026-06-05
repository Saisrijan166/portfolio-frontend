import React from 'react';
import { NT, NEON_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { NeonDataProps } from '../types';

export const ProjectsSection = React.memo(function ProjectsSection({ data, isPreview, tokens }: NeonDataProps) {
  const projects = data.projects ?? [];
  if (projects.length === 0 && !isPreview) return null;

  const regular  = projects.filter(p => !p.research);
  const research = projects.filter(p => p.research);

  const renderProject = (project: typeof projects[0], i: number, prefix = '') => (
    <article key={`${prefix}${i}`} className={NT.projItem}>
      <div className={`${NT.projHdr} ${tokens.border}`}>
        <h4 className={`${NT.projTitle} ${tokens.text}`}>
          {(project.liveLink || project.sourceLink) ? (
            <a
              href={project.liveLink || project.sourceLink}
              target="_blank"
              rel="noreferrer"
              className={`hover:${tokens.accent.replace('text-','')} transition-colors`}
            >
              {project.name} <span className={tokens.accentDim}>↗</span>
            </a>
          ) : project.name}
        </h4>
        <span className={`${NT.projYear} ${tokens.textFaint}`}>{project.year}</span>
      </div>

      {project.overview && (
        <p className={`${NT.projOverview} ${tokens.textDim}`}>{project.overview}</p>
      )}

      {project.techStack && project.techStack.length > 0 && (
        <div className={NT.projTags}>
          {project.techStack.map((tag, ti) => (
            <span key={ti} className={`${NT.projTag} ${tokens.border} ${tokens.textFaint}`}>
              #{tag}
            </span>
          ))}
        </div>
      )}

      {(project.liveLink || project.sourceLink) && (
        <div className={NT.projLinks}>
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noreferrer"
              className={`${NT.projLink} ${tokens.accentDim}`}>
              Live Demo ↗
            </a>
          )}
          {project.sourceLink && (
            <a href={project.sourceLink} target="_blank" rel="noreferrer"
              className={`${NT.projLink} ${tokens.textDim}`}>
              Source ↗
            </a>
          )}
        </div>
      )}
    </article>
  );

  return (
    <section id="projects" className={`${NT.section} ${tokens.border}`}>
      <SectionHeader cmd={NEON_COPY.sectionCmds.projects} index={6} tokens={tokens} />

      {regular.length > 0 || isPreview ? (
        regular.length > 0 ? (
          <div className={NT.projList}>{regular.map((p, i) => renderProject(p, i))}</div>
        ) : (
          <SectionPlaceholder
            cmd={NEON_COPY.sectionCmds.projects}
            desc={NEON_COPY.placeholders.projects}
            tokens={tokens}
          />
        )
      ) : null}

      {research.length > 0 && (
        <div className="mt-16">
          <p className={`text-xs uppercase tracking-widest font-bold mb-8 ${tokens.textFaint}`}>
            # Research Papers
          </p>
          <div className={NT.projList}>{research.map((p, i) => renderProject(p, i, 'r'))}</div>
        </div>
      )}
    </section>
  );
});
