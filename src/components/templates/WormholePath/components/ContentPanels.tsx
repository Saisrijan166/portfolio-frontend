import React, { useEffect, useMemo, useState } from 'react';
import { PortfolioData } from '../../shared/types';
import { PANEL_WIDTH, PANEL_PADDING } from '../constants';
import type { WormholeLayout, WormholeSectionLayout } from '../types';

interface ContentPanelsProps {
  data: PortfolioData;
  theme: string;
  layout: WormholeLayout;
  isPreview?: boolean;
}

function getExternalHref(url?: string | null) {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export const ContentPanels: React.FC<ContentPanelsProps> = React.memo(({ data, theme, layout, isPreview }) => {
  const isCosmos = theme === 'cosmos';
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth <= 768);

    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const sectionsById = useMemo(() => {
    return layout.sections.reduce<Record<string, WormholeSectionLayout>>((acc, section) => {
      acc[section.id] = section;
      return acc;
    }, {});
  }, [layout.sections]);

  const panelBaseStyle = useMemo(() => ({
    width: isMobile ? 'min(86vw, 360px)' : `${PANEL_WIDTH}px`,
    maxHeight: isMobile ? 'min(68vh, 540px)' : 'min(72vh, 620px)',
    padding: `${PANEL_PADDING}px`,
    backgroundColor: isCosmos ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255,255,255,0.94)',
    borderRadius: '12px',
    color: isCosmos ? '#f8fafc' : '#0f172a',
    overflowY: 'auto' as const,
    overflowX: 'hidden' as const,
    overflowWrap: 'anywhere' as const,
    WebkitOverflowScrolling: 'touch' as const,
    scrollbarGutter: 'stable' as const,
    userSelect: 'text' as const,
    touchAction: 'pan-y' as const
  }), [isCosmos, isMobile]);

  const getPanelZ = (sectionId: string, index = 0) => {
    const section = sectionsById[sectionId];
    return section ? section.panelStartZ - (index * section.panelSpacing) : -200;
  };

  const renderPanel = (content: React.ReactNode, z: number, side: 'left' | 'right' | 'center', color: string, key: string) => {
    const tX = side === 'center' ? 0 : side === 'left' ? (isMobile ? -155 : -280) : (isMobile ? 155 : 280);
    const rY = side === 'center' ? 0 : side === 'left' ? (isMobile ? 8 : 25) : (isMobile ? -8 : -25);

    return (
      <div
        key={key}
        className="content-panel absolute top-1/2 left-1/2 shadow-lg no-scrollbar"
        data-z={z}
        style={{
          ...panelBaseStyle,
          border: `1px solid ${color}${isCosmos ? '66' : '99'}`,
          transform: `translate(-50%, -50%) translateZ(${z}px) translateX(${tX}px) rotateY(${rY}deg)`,
          transformStyle: 'preserve-3d',
          opacity: isPreview ? 1 : 0,
          transition: isPreview ? 'none' : 'opacity 0.1s linear',
          pointerEvents: 'auto',
          position: 'absolute',
          zIndex: 20
        }}
      >
        {content}
      </div>
    );
  };

  const panels: React.ReactNode[] = [];

  if (data.about?.bio) {
    panels.push(renderPanel(
      <p className="whitespace-pre-wrap text-[13px] leading-relaxed">{data.about.bio}</p>,
      getPanelZ('about'), 'left', '#6366f1', 'about-panel'
    ));
  }

  data.experience.forEach((exp, i) => {
    const side = i % 2 === 0 ? 'left' : 'right';
    panels.push(renderPanel(
      <div className="flex flex-col gap-1.5">
        <div className="text-[16px] font-bold leading-tight">{exp.roleTitle}</div>
        <div className="text-[13px]" style={{ color: '#3b82f6' }}>{exp.company}</div>
        <div className={`text-[11px] ${isCosmos ? 'text-slate-400' : 'text-slate-500'}`}>{exp.duration}</div>
        {exp.location && <div className={`text-[10px] ${isCosmos ? 'text-slate-500' : 'text-slate-400'}`}>{exp.location}</div>}
        {exp.responsibilities.length > 0 && (
          <ul className="mt-2 list-disc space-y-1 pl-4 text-[12px] leading-relaxed">
            {exp.responsibilities.map((r, idx) => (
              <li key={idx}>{r}</li>
            ))}
          </ul>
        )}
      </div>,
      getPanelZ('experience', i), side, '#3b82f6', `exp-${exp.id}`
    ));
  });

  data.education.forEach((edu, i) => {
    const side = i % 2 === 0 ? 'right' : 'left';
    panels.push(renderPanel(
      <div className="flex flex-col gap-1.5">
        <div className="text-[15px] font-bold leading-tight">{edu.roleTitle || edu.degree}</div>
        <div className="text-[12px]">{edu.company || edu.institute}</div>
        <div className={`text-[11px] ${isCosmos ? 'text-slate-400' : 'text-slate-500'}`}>{edu.duration}</div>
        {(edu.scoreLabel || edu.scoreValue) && (
          <div className="text-[11px] font-medium" style={{ color: '#10b981' }}>
            {edu.scoreLabel ? `${edu.scoreLabel}: ` : ''}{edu.scoreValue || ''}
          </div>
        )}
        {edu.location && <div className={`text-[10px] ${isCosmos ? 'text-slate-500' : 'text-slate-400'}`}>{edu.location}</div>}
        {edu.responsibilities.length > 0 && (
          <ul className="mt-2 list-disc space-y-1 pl-4 text-[12px] leading-relaxed">
            {edu.responsibilities.map((r, idx) => <li key={idx}>{r}</li>)}
          </ul>
        )}
      </div>,
      getPanelZ('education', i), side, '#10b981', `edu-${edu.id}`
    ));
  });

  if (data.skills.length > 0) {
    const categories = Array.from(new Set(data.skills.map(s => s.domain || 'Other')));

    panels.push(renderPanel(
      <div className="flex flex-col gap-3">
        <div className="text-[13px] font-bold">Skills</div>
        {categories.map(cat => (
          <div key={cat}>
            <div className="mb-1 text-[10px] uppercase tracking-wider opacity-70">{cat}</div>
            <div className="flex flex-wrap gap-1">
              {data.skills.filter(s => (s.domain || 'Other') === cat).map(s => (
                <span key={s.id} className="rounded px-2 py-0.5 text-[10px] z-[9999]" style={{
                  backgroundColor: isCosmos ? 'rgba(245,158,11,0.15)' : 'rgba(245,158,11,0.1)',
                  color: '#f59e0b',
                  border: '1px solid rgba(245,158,11,0.2)'
                }}>{s.name}</span>
              ))}
            </div>
          </div>
        ))}
      </div>,
      getPanelZ('skills'), 'left', '#f59e0b', 'skills-left'
    ));

    const leveledSkills = data.skills.filter(s => s.level > 0);
    if (leveledSkills.length > 0) {
      panels.push(renderPanel(
        <div className="flex flex-col gap-2">
          <div className="mb-1 text-[11px] font-bold opacity-80">Proficiency</div>
          {leveledSkills.map(s => {
            const maxLevel = 5;
            const normalizedPct = Math.min(100, (s.level / maxLevel) * 100);
            return (
              <div key={s.id} className="grid grid-cols-[minmax(5rem,1fr)_minmax(5rem,1.4fr)_1.5rem] items-center gap-2">
                <div className="text-[10px] leading-tight z-[9999]">{s.name}</div>
                <div className="h-1.5 overflow-hidden rounded bg-slate-500/20">
                  <div className="h-full rounded" style={{ width: `${normalizedPct}%`, backgroundColor: '#f59e0b' }} />
                </div>
                <div className="text-right text-[9px] opacity-50">{s.level}</div>
              </div>
            );
          })}
        </div>,
        getPanelZ('skills', 1), 'right', '#f59e0b', 'skills-right'
      ));
    }
  }

  data.certifications.forEach((cert, i) => {
    const side = i % 2 === 0 ? 'left' : 'right';
    const referenceHref = getExternalHref(cert.referenceUrl);
    panels.push(renderPanel(
      <div className="flex flex-col gap-1">
        <div className="text-[14px] font-bold leading-tight">{cert.title}</div>
        <div className="text-[11px] text-[#8b5cf6]">{cert.issuer}</div>
        <div className={`text-[10px] ${isCosmos ? 'text-slate-400' : 'text-slate-500'}`}>{cert.issuedOn}</div>
        {referenceHref && (
          <button type="button" onClick={() => window.open(referenceHref, '_blank', 'rel=noreferrer')} className="mt-2 text-[10px] underline opacity-75 transition-opacity hover:opacity-100 z-[9999]">
            View Credential
          </button>
        )}
      </div>,
      getPanelZ('certifications', i), side, '#8b5cf6', `cert-${cert.id}`
    ));
  });

  data.projects.forEach((proj, i) => {
    const isResearch = proj.research;
    const labelColor = isResearch ? '#8b5cf6' : '#ec4899';
    const liveHref = getExternalHref(proj.liveLink);
    const sourceHref = getExternalHref(proj.sourceLink);
    const primaryHref = liveHref || sourceHref;

    panels.push(renderPanel(
      <div className="flex flex-col gap-1.5">
        {isResearch && <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: labelColor }}>Research Paper</div>}
        {primaryHref ? (
          <button type="button" onClick={() => window.open(primaryHref, '_blank', 'rel=noreferrer')} className="text-[16px] font-bold leading-tight hover:underline z-[9999]" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: labelColor }}>
            {proj.name}
          </button>
        ) : (
          <div className="text-[16px] font-bold leading-tight" style={{ color: labelColor }}>{proj.name}</div>
        )}
        <div className="text-[10px] opacity-70">{proj.year}</div>
        <div className="whitespace-pre-wrap text-[12px] leading-relaxed">{proj.overview}</div>
      </div>,
      getPanelZ('projects', i * 2), 'left', labelColor, `proj-${proj.id}-left`
    ));

    panels.push(renderPanel(
      <div className="flex flex-col gap-2">
        {proj.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {proj.techStack.map(t => (
              <span key={t} className="rounded px-2 py-0.5 text-[10px]" style={{ backgroundColor: `${labelColor}1a`, color: labelColor }}>{t}</span>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-3 pt-2">
          {liveHref && <button type="button" onClick={() => window.open(liveHref, '_blank', 'rel=noreferrer')} className="text-[11px] underline opacity-75 transition-opacity hover:opacity-100 z-[9999]">Live Demo</button>}
          {sourceHref && <button type="button" onClick={() => window.open(sourceHref, '_blank', 'rel=noreferrer')} className="text-[11px] underline opacity-75 transition-opacity hover:opacity-100 z-[9999]">Source Code</button>}
        </div>
      </div>,
      getPanelZ('projects', (i * 2) + 1), 'right', labelColor, `proj-${proj.id}-right`
    ));
  });

  if (data.contact) {
    const contactZ = getPanelZ('contact');
    const emailHref = data.contact.primaryEmail ? `mailto:${data.contact.primaryEmail}` : undefined;
    panels.push(renderPanel(
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-xl font-bold" style={{ color: '#06b6d4' }}>Get In Touch</h2>
        {emailHref && (
          <button type="button" onClick={() => window.location.href = emailHref} className="text-[16px] hover:underline z-[9999]">
            {data.contact.primaryEmail}
          </button>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          {[...(data.contact.professionalLinks || []), ...(data.contact.socialLinks || [])].map(link => {
            const href = getExternalHref(link.url);
            if (!href) return null;
            return (
              <button
                key={`${link.label}-${link.url}`}
                type="button"
                onClick={() => window.open(href, '_blank', 'rel=noreferrer')}
                className="rounded-full border px-3 py-1 text-[13px] transition-all hover:scale-105 z-[9999]"
                style={{ borderColor: '#06b6d4', color: '#06b6d4', background: 'none' }}
              >
                {link.label}
              </button>
            );
          })}
        </div>
        {data.resume?.resumeUrl && (
          (() => {
            const resumeHref = getExternalHref(data.resume.resumeUrl);
            return resumeHref ? (
              <button
                type="button"
                onClick={() => window.open(resumeHref, '_blank', 'rel=noreferrer')}
                className="mt-2 rounded-full px-6 py-2 text-sm font-semibold transition-transform hover:scale-105 z-[9999]"
                style={{ backgroundColor: '#06b6d4', color: '#fff' }}
              >
                View Resume
              </button>
            ) : null;
          })()
        )}
      </div>,
      contactZ, 'center', '#06b6d4', 'contact-panel'
    ));
  }

  panels.push(
    <div
      key="wormhole-exit"
      className="absolute top-1/2 left-1/2 rounded-full pointer-events-none"
      style={{
        width: '300px',
        height: '300px',
        transform: `translate(-50%, -50%) translateZ(${layout.exitZ}px)`,
        background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(6,182,212,0.8) 40%, rgba(0,0,0,0) 70%)',
        opacity: isCosmos ? 0.8 : 0.4,
        boxShadow: '0 0 100px 50px rgba(6,182,212,0.5)'
      }}
    />
  );

  return <>{panels}</>;
});

ContentPanels.displayName = 'ContentPanels';