import React from 'react';
import type { PortfolioData } from '../../shared/types';
import { SectionHeader } from './SectionHeader';

export function SkillsSection({
  skills,
  certifications,
}: {
  skills: PortfolioData['skills'];
  certifications: PortfolioData['certifications'];
}) {
  const hasBoth = skills.length > 0 && certifications.length > 0;
  return (
    <section className="nt-section">
      <SectionHeader label="SKILLS & CERTIFICATIONS" />
      <div className={`nt-skills-grid ${hasBoth ? 'nt-skills-grid--two' : ''}`}>
        {skills.length > 0 && (
          <div>
            <div className="nt-skills-db-label">[SKILLS_DB] — {skills.length} LOADED</div>
            <div className="nt-skills-tags">
              {skills.map((skill, i) => (
                <span key={i} className="nt-skill-tag">{skill.name}</span>
              ))}
            </div>
          </div>
        )}
        {certifications.length > 0 && (
          <div>
            <div className="nt-skills-db-label">[CERTS_DB] — {certifications.length} VERIFIED</div>
            <div className="nt-certs-list">
              {certifications.map((cert, i) => (
                <div key={i} className="nt-cert-item">
                  <div className="nt-cert-title">{cert.title}</div>
                  <div className="nt-cert-issuer">
                    {cert.issuer}
                    {cert.issuedOn && <span className="nt-cert-date">// {cert.issuedOn}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
