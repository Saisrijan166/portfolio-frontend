import React, { useEffect, useRef, useState } from 'react';
import { X, ExternalLink, Download } from 'lucide-react';
import { SECTION_COLORS } from '../constants';
import type { ConstellationNode, ViewportState } from '../types';

interface DetailCardProps {
  node: ConstellationNode;
  theme: 'light' | 'dark';
  viewport: ViewportState;
  onClose: () => void;
}

interface ContactLink {
  label?: string;
  url: string;
}

export const DetailCard: React.FC<DetailCardProps> = ({ node, theme, viewport, onClose }) => {
  const [position, setPosition] = useState({ left: 0, top: 0, originX: '0%', originY: '0%' });
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Calculate screen position
    const screenX = node.x * viewport.zoom + viewport.panX;
    const screenY = node.y * viewport.zoom + viewport.panY;

    // Default positioning: to the right and slightly down
    let left = screenX + (node.size * viewport.zoom) / 2 + 10;
    const top = screenY - 20;
    let originX = '0%';
    const originY = '0%';

    // Adjust if card would overflow viewport right
    const cardWidth = 320;
    if (left + cardWidth > window.innerWidth) {
      left = screenX - (node.size * viewport.zoom) / 2 - cardWidth - 10;
      originX = '100%';
    }

    queueMicrotask(() => setPosition({ left, top, originX, originY }));
  }, [node, viewport]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const isDark = theme === 'dark';
  const bgColor = isDark ? '#0f172a' : '#ffffff';
  
  // Determine border color based on node type
  let borderColor = isDark ? '#334155' : '#e2e8f0';
  switch (node.type) {
    case 'identity': borderColor = SECTION_COLORS.identity; break;
    case 'experience': borderColor = SECTION_COLORS.experience; break;
    case 'education': borderColor = SECTION_COLORS.education; break;
    case 'project': borderColor = SECTION_COLORS.project; break;
    case 'skill': borderColor = SECTION_COLORS.skill; break;
    case 'cert': borderColor = SECTION_COLORS.cert; break;
    case 'contact': borderColor = SECTION_COLORS.contact; break;
  }

  const textColor = isDark ? 'text-slate-200' : 'text-slate-800';
  const mutedColor = isDark ? 'text-slate-400' : 'text-slate-500';

  const renderContent = () => {
    switch (node.type) {
      case 'identity':
        return (
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold">{node.data.name}</h2>
            <p className={`text-base italic ${mutedColor}`}>{node.data.roleTitle}</p>
            {node.data.bio && <p className="text-sm line-clamp-3 mt-2">{node.data.bio}</p>}
          </div>
        );
      
      case 'experience':
        return (
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">{node.data.roleTitle}</h2>
            <p className={`text-[15px]`} style={{ color: borderColor }}>{node.data.company}</p>
            <p className={`text-xs ${mutedColor}`}>{node.data.duration}</p>
            {node.data.responsibilities && (
              <ul className="list-disc list-inside text-[13px] mt-2 flex flex-col gap-1">
                {node.data.responsibilities.slice(0, 5).map((resp: string, i: number) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            )}
          </div>
        );

      case 'education':
        return (
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-bold">{node.data.degree}</h2>
            <p className={`text-[14px]`} style={{ color: borderColor }}>{node.data.institute || node.data.company}</p>
            <p className={`text-xs ${mutedColor}`}>{node.data.duration}</p>
            <div className="text-[13px] flex justify-between mt-2">
              <span>{node.data.score}</span>
              <span>{node.data.location}</span>
            </div>
          </div>
        );

      case 'project':
        return (
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {node.data.name}
                {(node.data.liveLink || node.data.sourceLink || node.data.liveUrl || node.data.sourceUrl) && <ExternalLink size={14} className={mutedColor} />}
              </h2>
            </div>
            <p className={`text-xs ${mutedColor}`}>{node.data.year || 'Project'}</p>
            <p className="text-[13px] mt-2">{node.data.overview}</p>
            {node.data.techStack && (
              <div className="flex flex-wrap gap-1 mt-3">
                {node.data.techStack.map((tech: string, i: number) => (
                  <span key={i} className={`text-[10px] px-2 py-1 rounded-full bg-black/10 dark:bg-white/10 ${mutedColor}`}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
            {(node.data.liveLink || node.data.sourceLink || node.data.liveUrl || node.data.sourceUrl) && (
              <div className="flex gap-3 mt-4">
                {(node.data.liveLink || node.data.liveUrl) && (
                  <a href={node.data.liveLink || node.data.liveUrl} target="_blank" rel="noreferrer" className="text-sm underline hover:opacity-80" style={{ color: borderColor }}>Live Demo</a>
                )}
                {(node.data.sourceLink || node.data.sourceUrl) && (
                  <a href={node.data.sourceLink || node.data.sourceUrl} target="_blank" rel="noreferrer" className="text-sm underline hover:opacity-80" style={{ color: borderColor }}>Source Code</a>
                )}
              </div>
            )}
          </div>
        );

      case 'skill':
        return (
          <div className="flex flex-col gap-2 items-center text-center">
            <h2 className="text-[22px] font-bold">{node.data.name}</h2>
            <p className={`text-xs ${mutedColor}`}>{node.data.domain || node.data.category || 'Skill'}</p>
            {node.data.proficiency && (
              <div className="w-full bg-black/10 dark:bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
                <div 
                  className="h-full rounded-full" 
                  style={{ 
                    width: `${node.data.proficiency}%`,
                    backgroundColor: borderColor 
                  }} 
                />
              </div>
            )}
          </div>
        );

      case 'cert':
        return (
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-bold">{node.data.title}</h2>
            <p className={`text-[13px]`} style={{ color: borderColor }}>{node.data.issuer}</p>
            <p className={`text-xs ${mutedColor}`}>{node.data.issuedOn}</p>
            {node.data.url && (
              <a href={node.data.url} target="_blank" rel="noreferrer" className="text-sm flex items-center gap-1 mt-2 hover:opacity-80" style={{ color: borderColor }}>
                <ExternalLink size={14} /> View Credential
              </a>
            )}
          </div>
        );

      case 'contact':
        return (
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold">Get in Touch</h2>
            {node.data.primaryEmail && (
              <a href={`mailto:${node.data.primaryEmail}`} className="text-lg font-medium hover:opacity-80 break-all" style={{ color: borderColor }}>
                {node.data.primaryEmail}
              </a>
            )}
            <div className="flex flex-col gap-2">
              {[...(node.data.professionalLinks || []), ...(node.data.socialLinks || [])].map((link: ContactLink) => (
                <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="text-sm flex items-center gap-2 hover:opacity-80">
                  <ExternalLink size={14} /> {link.label || 'Profile'}
                </a>
              ))}
            </div>
            {(node.data.resumeUrl || node.data.resume?.resumeUrl) && (
              <a 
                href={node.data.resumeUrl || node.data.resume?.resumeUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="mt-2 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium text-sm transition-opacity hover:opacity-90"
                style={{ backgroundColor: borderColor, color: isDark ? '#fff' : '#fff' }}
              >
                <Download size={16} /> Preview Resume
              </a>
            )}
          </div>
        );
    }
  };

  return (
    <div
      ref={cardRef}
      className={`detail-card absolute z-[100] w-[320px] max-h-[60vh] overflow-y-auto rounded-xl p-5 shadow-2xl transition-all font-sans ${textColor}`}
      style={{
        left: position.left,
        top: position.top,
        backgroundColor: bgColor,
        border: `1px solid ${borderColor}`,
        transformOrigin: `${position.originX} ${position.originY}`,
        animation: 'cardEnter 200ms cubic-bezier(0.34,1.56,0.64,1) forwards',
      }}
      onClick={(e) => e.stopPropagation()} // Prevent pan drag start
    >
      <button 
        className={`absolute top-4 right-4 p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors ${mutedColor}`}
        onClick={onClose}
      >
        <X size={16} />
      </button>
      
      <div className="mt-2">
        {renderContent()}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes cardEnter {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}} />
    </div>
  );
};
