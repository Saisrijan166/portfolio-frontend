import React from 'react';
import type { PortfolioData } from '../../shared/types';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection({ experience }: { experience: PortfolioData['experience'] }) {
  return (
    <section className="nt-section">
      <SectionHeader label="EXPERIENCE" />
      <div className="nt-exp-list">
        {experience.map((exp, i) => (
          <div key={i} className={`nt-exp-item ${i < experience.length - 1 ? 'nt-exp-item--bordered' : ''}`}>
            <div className="nt-exp-timeline">
              <div className="nt-exp-dot" />
              {i < experience.length - 1 && <div className="nt-exp-spine" />}
            </div>
            <div className="nt-exp-content">
              <div className="nt-exp-top">
                <h3 className="nt-exp-role">{exp.roleTitle}</h3>
                <span className="nt-exp-duration">{exp.duration}</span>
              </div>
              <div className="nt-exp-company">@ {exp.company}</div>
              <ul className="nt-exp-resp">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="nt-exp-resp-item">
                    <span className="nt-resp-arrow">›</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
