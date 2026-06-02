import React from 'react';
import { OrbitalNode, ThemeType } from '../types';
import { THEME_COLORS } from '../constants';

interface DetailPanelProps {
  node: OrbitalNode | null;
  theme: ThemeType;
  onClose: () => void;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({ node, theme, onClose }) => {
  if (!node) return null;

  const tColors = THEME_COLORS[theme];
  const isCosmos = theme === 'cosmos';

  const renderContent = () => {
    switch (node.type) {
      case 'experience': {
        const exp = node.data as any; // Cast for simplicity, properly it should be Experience type
        return (
          <div>
            <h2 className="text-2xl font-bold">{exp.roleTitle}</h2>
            <div className="text-lg mt-1" style={{ color: tColors.textMuted }}>{exp.company}</div>
            <div className="text-xs uppercase tracking-wider mt-2 mb-4 opacity-70">
              {exp.startDate} — {exp.isCurrent ? 'Present' : exp.endDate}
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
        const proj = node.data as any;
        return (
          <div>
            <h2 className="text-2xl font-bold">
              {proj.link ? (
                <a href={proj.link} target="_blank" rel="noreferrer" className="hover:underline">{proj.title}</a>
              ) : proj.title}
            </h2>
            <div className="text-xs mt-1" style={{ color: tColors.textMuted }}>{proj.year || ''}</div>
            <p className="text-sm mt-4 leading-relaxed">{proj.description}</p>
            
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
              {proj.link && (
                <a href={proj.link} target="_blank" rel="noreferrer" className="text-sm font-medium hover:opacity-80 underline">
                  Live Site
                </a>
              )}
              {proj.github && (
                <a href={proj.github} target="_blank" rel="noreferrer" className="text-sm font-medium hover:opacity-80 underline">
                  Source Code
                </a>
              )}
            </div>
          </div>
        );
      }
      case 'education': {
        const edu = node.data as any;
        return (
          <div>
            <h2 className="text-xl font-bold">{edu.degree}</h2>
            <div className="text-[15px] mt-1" style={{ color: tColors.textMuted }}>{edu.institution}</div>
            <div className="flex gap-4 mt-3 text-sm opacity-80">
              <span>{edu.startDate} — {edu.endDate || 'Present'}</span>
              {edu.score && <span>Score: {edu.score}</span>}
              {edu.location && <span>{edu.location}</span>}
            </div>
          </div>
        );
      }
      case 'skill': {
        const skill = node.data as any;
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold">{skill.name}</h2>
            <div className="text-sm mt-1" style={{ color: tColors.textMuted }}>{skill.category || 'Skill'}</div>
            {/* Siblings could be rendered here if passed down, omitted for simplicity */}
          </div>
        );
      }
      case 'certification': {
        const cert = node.data as any;
        return (
          <div>
            <h2 className="text-xl font-bold">{cert.title}</h2>
            <div className="text-sm mt-2 opacity-80">Issued by: {cert.issuer}</div>
            <div className="text-sm mt-1 opacity-80">Date: {cert.date}</div>
            {cert.link && (
              <a href={cert.link} target="_blank" rel="noreferrer" className="inline-block mt-4 text-sm font-medium hover:underline">
                View Credential
              </a>
            )}
          </div>
        );
      }
      case 'sun': {
        const id = node.data as any;
        return (
          <div>
            <h2 className="text-xl font-bold">{id.fullName}</h2>
            <div className="text-base italic mt-1" style={{ color: tColors.textMuted }}>{id.roleTitle}</div>
            <p className="text-sm mt-4 leading-relaxed max-w-2xl">{id.bio}</p>
            <div className="flex gap-4 mt-6">
              {id.email && <a href={`mailto:${id.email}`} className="text-sm hover:underline">Email</a>}
              {id.github && <a href={id.github} target="_blank" rel="noreferrer" className="text-sm hover:underline">GitHub</a>}
              {id.linkedin && <a href={id.linkedin} target="_blank" rel="noreferrer" className="text-sm hover:underline">LinkedIn</a>}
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
          onClick={onClose}
          className="absolute top-4 right-6 text-2xl opacity-50 hover:opacity-100 transition-opacity"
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
