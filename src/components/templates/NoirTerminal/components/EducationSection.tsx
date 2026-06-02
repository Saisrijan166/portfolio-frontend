import React from 'react';
import type { PortfolioData } from '../../shared/types';
import { SectionHeader } from './SectionHeader';

export function EducationSection({ education }: { education: PortfolioData['education'] }) {
  return (
    <section className="nt-section">
      <SectionHeader label="EDUCATION" />
      <div className="nt-edu-list">
        {education.map((edu, i) => (
          <div key={i} className="nt-edu-item">
            <div className="nt-edu-left">
              <div className="nt-edu-degree">{edu.degree || edu.roleTitle}</div>
              <div className="nt-edu-institute">{edu.institute || edu.company}</div>
              {(edu.scoreLabel || edu.location) && (
                <div className="nt-edu-meta">
                  {edu.scoreLabel && edu.scoreValue && (
                    <span className="nt-edu-score">{edu.scoreLabel}: {edu.scoreValue}</span>
                  )}
                  {edu.location && (
                    <span className="nt-edu-loc">📍 {edu.location}</span>
                  )}
                </div>
              )}
            </div>
            <div className="nt-edu-duration">{edu.duration}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
