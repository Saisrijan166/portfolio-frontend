import React from 'react';
import type { PortfolioData } from '../../shared/types';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection({ projects }: { projects: PortfolioData['projects'] }) {
  return (
    <section className="nt-section">
      <SectionHeader label="PROJECTS" />
      <div className="nt-projects-grid">
        {projects.filter(p => !p.research).map((proj, i) => (
          <div key={`proj-${i}`} className="nt-project-card">
            <span className="nt-project-index">{String(i + 1).padStart(2, '0')}</span>
            <div className="nt-project-top">
              <h4 className="nt-project-name">
                {(proj.liveLink || proj.sourceLink) ? (
                  <a href={(proj.liveLink || proj.sourceLink)} target="_blank" rel="noreferrer" className="hover:underline">
                    {proj.name} ↗
                  </a>
                ) : (
                  proj.name
                )}
              </h4>
              {proj.year && <span className="nt-project-year">{proj.year}</span>}
            </div>
            <p className="nt-project-desc">{proj.overview}</p>
            {proj.techStack && proj.techStack.length > 0 && (
              <div className="nt-project-tags">
                {proj.techStack.map((tag: string, j: number) => (
                  <span key={j} className="nt-tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {projects.filter(p => p.research).length > 0 && (
        <>
          <br />
          <SectionHeader label="RESEARCH PAPERS" />
          <div className="nt-projects-grid">
            {projects.filter(p => p.research).map((proj, i) => (
              <div key={`res-${i}`} className="nt-project-card">
                <span className="nt-project-index">{String(i + 1).padStart(2, '0')}</span>
                <div className="nt-project-top">
                  <h4 className="nt-project-name">
                    {(proj.liveLink || proj.sourceLink) ? (
                      <a href={(proj.liveLink || proj.sourceLink)} target="_blank" rel="noreferrer" className="hover:underline">
                        {proj.name} ↗
                      </a>
                    ) : (
                      proj.name
                    )}
                  </h4>
                  {proj.year && <span className="nt-project-year">{proj.year}</span>}
                </div>
                <p className="nt-project-desc">{proj.overview}</p>
                {proj.techStack && proj.techStack.length > 0 && (
                  <div className="nt-project-tags">
                    {proj.techStack.map((tag: string, j: number) => (
                      <span key={j} className="nt-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
