import React from 'react';
import { OrbitalNode, SkillDomainData, ThemeType } from '../types';
import { THEME_COLORS } from '../constants';
import type { CertificationAchievementDto, ExperienceDto, ProjectDto, SkillDto } from '@/lib/portfolio.types';
import type { PortfolioData } from '../../shared/types';

interface DetailPanelProps {
  node: OrbitalNode | null;
  theme: ThemeType;
  onClose: () => void;
}

type IdentityPanelData = PortfolioData['identity'] & {
  email?: string | null;
  github?: string | null;
  linkedin?: string | null;
};

export const DetailPanel: React.FC<DetailPanelProps> = ({ node, theme, onClose }) => {
  if (!node) return null;

  const tColors = THEME_COLORS[theme];
  const isCosmos = theme === 'cosmos';

  const renderContent = () => {
    switch (node.type) {
      case 'experience': {
        const exp = node.data as ExperienceDto;
        return (
          <div>
            <h2 className="text-2xl font-bold">{exp.roleTitle || 'Experience'}</h2>
            <div className="text-lg mt-1" style={{ color: tColors.textMuted }}>{exp.company || exp.institute || ''}</div>
            <div className="text-xs uppercase tracking-wider mt-2 mb-4 opacity-70">
              {exp.duration || 'Experience'}
            </div>
            {exp.responsibilities && exp.responsibilities.length > 0 && (
              <ul className="list-disc pl-5 space-y-2 text-sm max-h-[20vh] overflow-y-auto pr-2">
                {exp.responsibilities.slice(0, 6).map((r: string, i: number) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            )}
          </div>
        );
      }
      case 'project': {
        const proj = node.data as ProjectDto;
        const projectName = proj.name || 'Project';
        return (
          <div>
            <h2 className="text-2xl font-bold">
              {proj.liveLink ? (
                <a href={proj.liveLink} target="_blank" rel="noreferrer" className="hover:underline">{projectName}</a>
              ) : projectName}
            </h2>
            <div className="text-xs mt-1" style={{ color: tColors.textMuted }}>{proj.year || ''}</div>
            <p className="text-sm mt-4 leading-relaxed">{proj.overview}</p>
            
            {proj.techStack && proj.techStack.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {proj.techStack.map((tech: string, i: number) => (
                  <span key={i} className="px-2 py-1 text-xs rounded-full" style={{ background: isCosmos ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
            
            <div className="mt-6 flex gap-4">
              {proj.liveLink && (
                <a href={proj.liveLink} target="_blank" rel="noreferrer" className="text-sm font-medium hover:opacity-80 underline">
                  Live Site
                </a>
              )}
              {proj.sourceLink && (
                <a href={proj.sourceLink} target="_blank" rel="noreferrer" className="text-sm font-medium hover:opacity-80 underline">
                  Source Code
                </a>
              )}
            </div>
          </div>
        );
      }
      case 'education': {
        const edu = node.data as ExperienceDto;
        return (
          <div>
            <h2 className="text-xl font-bold">{edu.degree || 'Education'}</h2>
            <div className="text-[15px] mt-1" style={{ color: tColors.textMuted }}>{edu.institute || ''}</div>
            <div className="flex gap-4 mt-3 text-sm opacity-80">
              <span>{edu.duration || 'Education'}</span>
              {edu.scoreValue && <span>{edu.scoreLabel || 'Score'}: {edu.scoreValue}</span>}
              {edu.location && <span>{edu.location}</span>}
            </div>
          </div>
        );
      }
      case 'skill': {
        const skill = node.data as SkillDomainData;
        const groupedSkills = Array.isArray(skill.skills) ? skill.skills : [skill];
        return (
          <div>
            <h2 className="text-2xl font-bold">{skill.domain || skill.name || 'Skills'}</h2>
            <div className="text-sm mt-1" style={{ color: tColors.textMuted }}>
              {groupedSkills.length} {groupedSkills.length === 1 ? 'skill' : 'skills'}
            </div>
            <div className="flex flex-wrap gap-2 mt-5">
              {groupedSkills.map((item: SkillDto, i: number) => (
                <span
                  key={item.id || `${item.name}-${i}`}
                  className="px-3 py-1.5 text-sm rounded-full"
                  style={{
                    background: isCosmos ? 'rgba(245,158,11,0.16)' : 'rgba(245,158,11,0.12)',
                    border: `1px solid ${isCosmos ? 'rgba(245,158,11,0.35)' : 'rgba(180,83,9,0.24)'}`,
                    color: isCosmos ? '#fde68a' : '#92400e'
                  }}
                >
                  {item.name || 'Skill'}
                </span>
              ))}
            </div>
          </div>
        );
      }
      case 'certification': {
        const cert = node.data as CertificationAchievementDto;
        return (
          <div>
            <h2 className="text-xl font-bold">{cert.title || 'Certification'}</h2>
            <div className="text-sm mt-2 opacity-80">Issued by: {cert.issuer || ''}</div>
            <div className="text-sm mt-1 opacity-80">Date: {cert.issuedOn || ''}</div>
            {cert.referenceUrl && (
              <a href={cert.referenceUrl} target="_blank" rel="noreferrer" className="inline-block mt-4 text-sm font-medium hover:underline">
                View Credential
              </a>
            )}
          </div>
        );
      }
      case 'sun': {
        const id = node.data as IdentityPanelData;
        return (
          <div>
            <h2 className="text-xl font-bold">{id.name || 'Identity'}</h2>
            <div className="text-base italic mt-1" style={{ color: tColors.textMuted }}>{id.roleTitle || ''}</div>
            <p className="text-sm mt-4 leading-relaxed max-w-2xl">{id.roleTitle || ''}</p>
            <div className="flex gap-4 mt-6">
              {id.email && <a href={`mailto:${id.email}`} className="text-sm hover:underline">Email</a>}
              {id.github && <a href={id.github} target="_blank" rel="noreferrer" className="text-sm hover:underline">GitHub</a>}
              {id.linkedin && <a href={id.linkedin} target="_blank" rel="noreferrer" className="text-sm hover:underline">LinkedIn</a>}
            </div>
          </div>
        );
      }
      case 'contact': {
        const contactData = node.data as unknown as { contact: any; resume: any };
        const contact = contactData?.contact;
        const resume = contactData?.resume;
        if (!contact) return <div><h2 className="text-xl font-bold">Contact</h2><p className="text-sm mt-4 opacity-70">No contact info available.</p></div>;
        return (
          <div>
            <h2 className="text-xl font-bold">Get In Touch</h2>
            <div className="flex flex-col gap-3 mt-4">
              {contact.primaryEmail && (
                <a href={`mailto:${contact.primaryEmail}`} className="text-sm hover:underline flex items-center gap-2" style={{ color: isCosmos ? '#22d3ee' : '#0891b2' }}>
                  <span>✉</span> {contact.primaryEmail}
                </a>
              )}
              {contact.professionalLinks?.map((link: any, i: number) => (
                <a key={`prof-${i}`} href={link.url} target="_blank" rel="noreferrer" className="text-sm hover:underline flex items-center gap-2" style={{ color: isCosmos ? '#22d3ee' : '#0891b2' }}>
                  <span>◈</span> {link.label}
                </a>
              ))}
              {contact.socialLinks?.map((link: any, i: number) => (
                <a key={`soc-${i}`} href={link.url} target="_blank" rel="noreferrer" className="text-sm hover:underline flex items-center gap-2">
                  <span>◇</span> {link.label}
                </a>
              ))}
              {resume?.resumeUrl && (
                <a href={resume.resumeUrl} target="_blank" rel="noreferrer" className="inline-block mt-2 px-4 py-2 rounded-lg text-sm font-semibold text-white" style={{ background: isCosmos ? '#06b6d4' : '#0891b2', width: 'fit-content' }}>
                  View Resume
                </a>
              )}
            </div>
          </div>
        );
      }
      default:
        return null;
    }
  };

  return (
    <>
      {/* Invisible overlay to handle click outside */}
      <div className="fixed inset-0 z-40" onClick={onClose} />
      
      {/* The Panel */}
      <div 
        className="fixed bottom-0 left-0 right-0 z-50 transition-transform duration-400 ease-out shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: 'translateY(0)',
          animation: 'slideUp 400ms ease-out',
          background: tColors.panelBg,
          color: tColors.text,
          borderTop: `1px solid ${isCosmos ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
          borderRadius: '20px 20px 0 0',
          padding: '24px 32px',
          maxHeight: '45vh',
          overflowY: 'auto'
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-6 text-4xl cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
        >
          &times;
        </button>
        {renderContent()}
      </div>
      
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </>
  );
};
