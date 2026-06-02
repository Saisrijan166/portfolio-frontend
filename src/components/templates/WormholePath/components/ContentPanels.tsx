import React, { useMemo } from 'react';
import { PortfolioData } from '../../shared/types';
import { PANEL_WIDTH, PANEL_PADDING } from '../constants';

interface ContentPanelsProps {
  data: PortfolioData;
  theme: string;
  isPreview?: boolean;
}

export const ContentPanels: React.FC<ContentPanelsProps> = React.memo(({ data, theme, isPreview }) => {
  const isCosmos = theme === 'cosmos';
  
  const panelBaseStyle = useMemo(() => ({
    width: `${PANEL_WIDTH}px`,
    padding: `${PANEL_PADDING}px`,
    backgroundColor: isCosmos ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255,255,255,0.92)',
    borderRadius: '12px',
    color: isCosmos ? '#f8fafc' : '#0f172a'
  }), [isCosmos]);

  // Create a helper for panel placement
  const renderPanel = (content: React.ReactNode, z: number, side: 'left' | 'right' | 'center', color: string, key: string) => {
    // Mobile adjustments
    const isMobile = window.innerWidth <= 768;
    const tX = side === 'center' ? 0 : side === 'left' ? (isMobile ? -200 : -280) : (isMobile ? 200 : 280);
    const rY = side === 'center' ? 0 : side === 'left' ? (isMobile ? 12 : 25) : (isMobile ? -12 : -25);
    
    // We add a class that handles opacity based on distance via CSS variables injected on scroll
    // But CSS var approach is complex to do accurately for fade in/out per element.
    // Instead we can just use CSS variable --scroll-depth-num
    // We'll calculate opacity via inline style if we can or use a custom hook for panels, but 
    // the instruction says "calculate distance from panel Z to current scene Z. If distance < 300 -> opacity increases...".
    // A CSS approach: we can use a small inline style custom var `--pz` and CSS `calc()`.
    // Actually, setting it in JS frame by frame would require refs to all panels.
    // Since we must use refs for per-frame animation, we can add a generic class `.content-panel`
    // and let Scene.tsx or useWormholeScroll.ts handle their opacities if we must, 
    // OR we use CSS `calc` if possible? CSS `calc` doesn't have `abs()`, making distance hard in pure CSS.
    // Let's use `data-z` attribute and update all panels in the RAF loop in useWormholeScroll.
    
    return (
      <div
        key={key}
        className="content-panel absolute top-1/2 left-1/2 pointer-events-auto shadow-lg"
        data-z={z}
        style={{
          ...panelBaseStyle,
          border: `1px solid ${color}${isCosmos ? '66' : '99'}`,
          transform: `translate(-50%, -50%) translateZ(${z}px) translateX(${tX}px) rotateY(${rY}deg)`,
          transformStyle: 'preserve-3d',
          opacity: isPreview ? 1 : 0, // start invisible unless preview
          transition: isPreview ? 'none' : 'opacity 0.1s linear'
        }}
      >
        {content}
      </div>
    );
  };

  const panels: React.ReactNode[] = [];

  // 1. About (-200)
  if (data.about?.bio) {
    const bioText = data.about.bio.length > 200 ? data.about.bio.substring(0, 200) + "..." : data.about.bio;
    panels.push(renderPanel(
      <p className="text-[13px] leading-relaxed">{bioText}</p>,
      -200, 'left', '#6366f1', 'about-panel'
    ));
  }

  // 2. Experience (-800)
  // Stagger along -700 to -1100
  data.experience.forEach((exp, i) => {
    const z = -700 - (i * 100);
    const side = i % 2 === 0 ? 'left' : 'right';
    panels.push(renderPanel(
      <div className="flex flex-col gap-1">
        <div className="text-[16px] font-bold">{exp.roleTitle}</div>
        <div className="text-[13px]" style={{ color: '#3b82f6' }}>{exp.company}</div>
        <div className={`text-[11px] ${isCosmos ? 'text-slate-400' : 'text-slate-500'}`}>{exp.duration}</div>
        <ul className="text-[12px] list-disc list-inside mt-2">
          {exp.responsibilities.slice(0, 2).map((r, idx) => (
            <li key={idx} className="truncate">{r}</li>
          ))}
        </ul>
      </div>,
      z, side, '#3b82f6', `exp-${exp.id}`
    ));
  });

  // 3. Education (-1400)
  data.education.forEach((edu, i) => {
    const z = -1300 - (i * 150);
    const side = i % 2 === 0 ? 'right' : 'left';
    panels.push(renderPanel(
      <div className="flex flex-col gap-1">
        <div className="text-[15px] font-bold">{edu.roleTitle}</div>
        <div className="text-[12px]">{edu.company}</div>
        <div className={`text-[11px] ${isCosmos ? 'text-slate-400' : 'text-slate-500'}`}>
          {edu.duration} {edu.scoreValue ? `• ${edu.scoreValue}` : ''}
        </div>
      </div>,
      z, side, '#10b981', `edu-${edu.id}`
    ));
  });

  // 4. Skills (-2000)
  if (data.skills.length > 0) {
    // Left panel: grouped skills
    const categories = Array.from(new Set(data.skills.map(s => s.domain || 'Other')));
    panels.push(renderPanel(
      <div className="flex flex-col gap-3">
        {categories.slice(0, 3).map(cat => (
          <div key={cat}>
            <div className="text-[10px] uppercase tracking-wider mb-1 opacity-70">{cat}</div>
            <div className="flex flex-wrap gap-1">
              {data.skills.filter(s => s.domain === cat).slice(0, 5).map(s => (
                <span key={s.id} className="text-[10px] bg-slate-500/20 px-2 py-0.5 rounded">{s.name}</span>
              ))}
            </div>
          </div>
        ))}
      </div>,
      -2000, 'left', '#f59e0b', 'skills-left'
    ));

    // Right panel: bar chart
    panels.push(renderPanel(
      <div className="flex flex-col gap-2">
        {data.skills.slice(0, 8).map((s, i, arr) => {
          const pct = Math.max(20, 100 - (i * (80/arr.length))); // just a visual representation
          return (
            <div key={s.id} className="flex items-center gap-2">
              <div className="text-[10px] w-16 truncate">{s.name}</div>
              <div className="flex-1 h-1.5 bg-slate-500/20 rounded overflow-hidden">
                <div className="h-full rounded" style={{ width: `${pct}%`, backgroundColor: '#f59e0b' }} />
              </div>
            </div>
          );
        })}
      </div>,
      -2000, 'right', '#f59e0b', 'skills-right'
    ));
  }

  // 5. Certifications (-2600)
  data.certifications.slice(0, 4).forEach((cert, i) => {
    const z = -2500 - (i * 100);
    const side = i % 2 === 0 ? 'left' : 'right';
    panels.push(renderPanel(
      <div className="flex flex-col">
        <div className="text-[14px] font-bold leading-tight">{cert.title}</div>
        <div className="text-[11px] mt-1 text-[#8b5cf6]">{cert.issuer}</div>
        <div className={`text-[10px] mt-1 ${isCosmos ? 'text-slate-400' : 'text-slate-500'}`}>{cert.issuedOn}</div>
      </div>,
      z, side, '#8b5cf6', `cert-${cert.id}`
    ));
  });

  // 6. Projects (-3200)
  data.projects.slice(0, 3).forEach((proj, i) => {
    const z = -3100 - (i * 200);
    // Left: overview
    panels.push(renderPanel(
      <div className="flex flex-col">
        <a href={proj.liveLink || '#'} target="_blank" rel="noreferrer" className="text-[16px] font-bold hover:underline" style={{ color: '#ec4899' }}>
          {proj.name}
        </a>
        <div className="text-[10px] opacity-70 mb-2">{proj.year}</div>
        <div className="text-[12px] line-clamp-2">{proj.overview}</div>
      </div>,
      z, 'left', '#ec4899', `proj-${proj.id}-left`
    ));
    // Right: tech
    panels.push(renderPanel(
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-1">
          {proj.techStack.slice(0, 6).map(t => (
            <span key={t} className="text-[10px] bg-[#ec4899]/10 text-[#ec4899] px-2 py-0.5 rounded">{t}</span>
          ))}
        </div>
        {proj.sourceLink && (
          <a href={proj.sourceLink} target="_blank" rel="noreferrer" className="text-[11px] underline opacity-70 mt-2">GitHub Repository</a>
        )}
      </div>,
      z, 'right', '#ec4899', `proj-${proj.id}-right`
    ));
  });

  // 7. Contact (-3800)
  if (data.contact) {
    panels.push(
      <div
        key="contact-panel"
        className="content-panel absolute top-1/2 left-1/2 pointer-events-auto shadow-lg flex flex-col items-center justify-center gap-4"
        data-z="-3800"
        style={{
          width: '320px',
          padding: '40px',
          backgroundColor: isCosmos ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255,255,255,0.95)',
          borderRadius: '16px',
          border: `1px solid #06b6d4`,
          color: isCosmos ? '#f8fafc' : '#0f172a',
          transform: `translate(-50%, -50%) translateZ(-3800px)`,
          transformStyle: 'preserve-3d',
          opacity: isPreview ? 1 : 0,
          transition: isPreview ? 'none' : 'opacity 0.1s linear',
          textAlign: 'center'
        }}
      >
        <h2 className="text-xl font-bold" style={{ color: '#06b6d4' }}>Get In Touch</h2>
        <a href={`mailto:${data.contact.primaryEmail}`} className="text-[16px] hover:underline">{data.contact.primaryEmail}</a>
        <div className="flex gap-4 mt-2">
          {data.contact.professionalLinks?.map(link => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="text-[13px] hover:text-[#06b6d4] transition-colors">{link.label}</a>
          ))}
          {data.contact.socialLinks?.map(link => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="text-[13px] hover:text-[#06b6d4] transition-colors">{link.label}</a>
          ))}
        </div>
        {data.resume?.resumeUrl && (
          <a 
            href={data.resume.resumeUrl} 
            target="_blank" 
            rel="noreferrer"
            className="mt-4 px-6 py-2 rounded-full text-sm font-semibold transition-transform hover:scale-105"
            style={{ backgroundColor: '#06b6d4', color: '#fff' }}
          >
            View Resume
          </a>
        )}
      </div>
    );
  }

  // Wormhole exit light at end
  panels.push(
    <div
      key="wormhole-exit"
      className="absolute top-1/2 left-1/2 rounded-full pointer-events-none"
      style={{
        width: '300px',
        height: '300px',
        transform: `translate(-50%, -50%) translateZ(-4100px)`,
        background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(6,182,212,0.8) 40%, rgba(0,0,0,0) 70%)',
        opacity: isCosmos ? 0.8 : 0.4,
        boxShadow: '0 0 100px 50px rgba(6,182,212,0.5)'
      }}
    />
  );

  return <>{panels}</>;
});

ContentPanels.displayName = 'ContentPanels';
