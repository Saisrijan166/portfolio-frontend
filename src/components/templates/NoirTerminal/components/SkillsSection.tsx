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

  // Group skills by domain
  const skillsByDomain = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    const domain = skill.domain || 'Other';
    if (!acc[domain]) acc[domain] = [];
    acc[domain].push(skill);
    return acc;
  }, {});
  const domainEntries = Object.entries(skillsByDomain);

  return (
    <section className="nt-section">
      <SectionHeader label="SKILLS & CERTIFICATIONS" />
      <div className={`nt-skills-grid ${hasBoth ? 'nt-skills-grid--two' : ''}`}>
        {skills.length > 0 && (
          <div>
            <div className="nt-skills-db-label">[SKILLS_DB] — {skills.length} LOADED</div>
            {domainEntries.map(([domain, domainSkills]) => (
              <div key={domain} style={{ marginBottom: '12px' }}>
                <div style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.5, marginBottom: '6px' }}>
                  {`// ${domain}`}
                </div>
                <div className="nt-skills-tags">
                  {domainSkills.map((skill, i) => (
                    <span key={i} className="nt-skill-tag">{skill.name}</span>
                  ))}
                </div>
              </div>
            ))}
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
