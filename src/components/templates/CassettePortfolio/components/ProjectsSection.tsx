import React from 'react';
import { CC, CASSETTE_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { CassetteDataProps } from '../types';

export const ProjectsSection = React.memo(function ProjectsSection({
  data, isPreview, tokens, theme,
}: CassetteDataProps & { theme: 'light' | 'dark' }) {
  const projects = data.projects ?? [];
  if (projects.length === 0 && !isPreview) return null;

  const isDark   = theme === 'dark';
  const regular  = projects.filter(p => !p.research);
  const research = projects.filter(p => p.research);

  const tagBg = isDark
    ? 'border-[#3a3020] text-[#6a5a40]'
    : 'border-[#d8cdb8] text-[#a09070]';

  const renderProject = (project: typeof projects[0], i: number) => (
    <article key={i} className={CC.projItem}>
      <div className={`${CC.projHdr} ${tokens.border}`}>
        <div className="flex items-end gap-0 min-w-0">
          <span className={`${CC.projIndex} ${tokens.textFaint} font-serif`}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className={`${CC.projTitleWrap}`}>
            <h4 className={`${CC.projTitle} ${tokens.text}`}>
              {(project.liveLink || project.sourceLink) ? (
                <a
                  href={project.liveLink || project.sourceLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.name}{' '}
                  <span className={`text-base ${tokens.accentText}`}>↗</span>
                </a>
              ) : project.name}
            </h4>
          </div>
        </div>
        <span className={`${CC.projYear} ${tokens.textFaint}`}>{project.year}</span>
      </div>

      {project.overview && (
        <p className={`${CC.projOverview} ${tokens.textMuted}`}>{project.overview}</p>
      )}

      {project.techStack && project.techStack.length > 0 && (
        <div className={CC.projTags}>
          {project.techStack.map((tag, ti) => (
            <span key={ti} className={`${CC.projTag} ${tagBg}`}>#{tag}</span>
          ))}
        </div>
      )}

      {(project.liveLink || project.sourceLink) && (
        <div className={CC.projLinks}>
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noreferrer"
              className={`${CC.projLink} ${tokens.accentText}`}>
              Live ↗
            </a>
          )}
          {project.sourceLink && (
            <a href={project.sourceLink} target="_blank" rel="noreferrer"
              className={`${CC.projLink} ${tokens.textMuted}`}>
              Source ↗
            </a>
          )}
        </div>
      )}
    </article>
  );

  return (
    <section id="projects" className={`${CC.section} ${tokens.border}`}>
      <SectionHeader title="PROJECTS" side="B" index={6} tokens={tokens} isDark={isDark} />

      {regular.length > 0 ? (
        <div className={CC.projList}>{regular.map((p, i) => renderProject(p, i))}</div>
      ) : isPreview ? (
        <SectionPlaceholder label={CASSETTE_COPY.placeholders.projects} tokens={tokens} />
      ) : null}

      {research.length > 0 && (
        <div className="mt-16">
          <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-8 ${tokens.textFaint}`}>
            ── RESEARCH TRACKS ──
          </p>
          <div className={CC.projList}>{research.map((p, i) => renderProject(p, i))}</div>
        </div>
      )}
    </section>
  );
});
