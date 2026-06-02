import React, { useRef, useState, useEffect } from 'react';
import type { PortfolioData } from '../shared/types';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useTemplateTheme } from '../shared/useTemplateTheme';

interface Props {
  data: PortfolioData;
  isPreview?: boolean;
}

export default function SpatialCard({ data, isPreview }: Props) {
  const { theme, toggleTheme } = useTemplateTheme('spatial-card-theme');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isDark = theme === 'dark';

  // ── Consistent token maps ──────────────────────────────────────────────────
  const tokens = {
    pageBg:        isDark ? 'bg-[#0a0f1e]'           : 'bg-[#f0f2f8]',
    cardBg:        isDark ? 'bg-[#111827]'            : 'bg-white',
    cardBorder:    isDark ? 'border-white/10'         : 'border-slate-200',
    textPrimary:   isDark ? 'text-slate-100'          : 'text-slate-900',
    textSecondary: isDark ? 'text-slate-400'          : 'text-slate-500',
    textTertiary:  isDark ? 'text-slate-500'          : 'text-slate-400',
    accentText:    isDark ? 'text-violet-400'         : 'text-violet-600',
    accentBg:      isDark ? 'bg-violet-500/10'        : 'bg-violet-50',
    accentBorder:  isDark ? 'border-violet-500/30'    : 'border-violet-200',
    tagBg:         isDark ? 'bg-white/8'              : 'bg-slate-100',
    tagText:       isDark ? 'text-slate-300'          : 'text-slate-700',
    pillBg:        isDark ? 'bg-white/5'              : 'bg-slate-50',
    pillBorder:    isDark ? 'border-white/10'         : 'border-slate-200',
    divider:       isDark ? 'border-white/8'          : 'border-slate-100',
    timelineDot:   isDark ? 'bg-violet-400'           : 'bg-violet-600',
    timelineLine:  isDark ? 'border-white/10'         : 'border-slate-200',
    hoverCard:     isDark ? 'hover:bg-white/5'        : 'hover:bg-slate-50',
    btnPrimary:    isDark
      ? 'bg-white text-slate-900 hover:bg-slate-200'
      : 'bg-slate-900 text-white hover:bg-slate-700',
    scrollbarThumb: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)',
    ambientA:      isDark ? 'bg-violet-900/25'        : 'bg-violet-200/40',
    ambientB:      isDark ? 'bg-indigo-900/20'        : 'bg-indigo-100/60',
    navBg:         isDark ? 'bg-[#0a0f1e]/80'         : 'bg-[#f0f2f8]/80',
    navDotActive:  isDark ? 'bg-violet-400'           : 'bg-violet-600',
    navDot:        isDark ? 'bg-white/20'             : 'bg-slate-300',
  };

  // Track which card is in view for the dot nav
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / el.offsetWidth);
      setActiveIndex(idx);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (i: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.offsetWidth, behavior: 'smooth' });
  };

  // ── Card wrapper ────────────────────────────────────────────────────────────
  const Card = ({
    index, title, emoji, hasData, children,
  }: {
    index: number; title: string; emoji: string; hasData: boolean; children: React.ReactNode;
  }) => {
    if (!hasData && !isPreview) return null;
    return (
      <div
        className={`
          flex-shrink-0 w-[88vw] md:w-[72vw] lg:w-[68vw]
          snap-center h-[72vh] flex flex-col
          rounded-3xl mr-4 md:mr-8
          border ${tokens.cardBorder}
          ${tokens.cardBg}
          overflow-hidden
          transition-all duration-500
          shadow-lg
        `}
      >
        {/* Card header */}
        <div className={`flex-shrink-0 px-8 pt-8 pb-5 border-b ${tokens.divider}`}>
          <div className="flex items-center gap-3">
            <span
              className={`
                text-xs font-bold tracking-[0.18em] uppercase
                px-2.5 py-1 rounded-full
                ${tokens.accentBg} ${tokens.accentText}
                border ${tokens.accentBorder}
              `}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className={`text-lg ${tokens.textTertiary}`}>{emoji}</span>
            <h3 className={`text-sm font-semibold tracking-widest uppercase ${tokens.accentText}`}>
              {title}
            </h3>
          </div>
        </div>

        {/* Card body */}
        <div className={`flex-1 overflow-y-auto px-8 py-6 custom-scroll ${tokens.textPrimary}`}>
          {hasData
            ? children
            : (
              <div className={`h-full flex items-center justify-center rounded-2xl border-2 border-dashed ${tokens.cardBorder} opacity-30`}>
                <p className={`italic text-sm ${tokens.textSecondary}`}>
                  No {title.toLowerCase()} data yet — update in admin.
                </p>
              </div>
            )}
        </div>
      </div>
    );
  };

  // Section count for dot nav
  const sections = [
    { title: 'About',                  emoji: '👤', hasData: !!data.about?.bio },
    { title: 'Experience',             emoji: '💼', hasData: data.experience.length > 0 },
    { title: 'Education',              emoji: '🎓', hasData: data.education.length > 0 },
    { title: 'Skills & Certs',         emoji: '⚡', hasData: data.skills.length > 0 || data.certifications.length > 0 },
    { title: 'Projects',               emoji: '🚀', hasData: data.projects.length > 0 },
    { title: 'Contact',                emoji: '✉️', hasData: !!data.contact || !!data.resume },
  ].filter(s => s.hasData || isPreview);

  return (
    <div
      className={`min-h-screen ${tokens.pageBg} ${tokens.textPrimary} font-sans overflow-hidden relative flex flex-col`}
      data-theme={theme}
    >
      {/* ── Theme Toggle ── */}
      <ThemeToggle theme={theme} onToggle={toggleTheme} className="z-50" />

      {/* ── Ambient Background ── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className={`absolute -top-1/4 -right-1/4 w-[70vw] h-[70vw] rounded-full filter blur-[120px] opacity-60 ${tokens.ambientA}`}
        />
        <div
          className={`absolute -bottom-1/3 -left-1/4 w-[60vw] h-[60vw] rounded-full filter blur-[100px] opacity-50 ${tokens.ambientB}`}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, ${isDark ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.04)'} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* ── Header ── */}
      <header className="relative z-10 pt-14 md:pt-20 px-8 md:px-16 flex-shrink-0">
        <div className="max-w-3xl">
          {data.identity.image && (
            <img
              src={data.identity.image}
              alt={data.identity.name || ''}
              className="w-14 h-14 rounded-2xl object-cover mb-6 shadow-md"
            />
          )}
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-3 ${tokens.textPrimary}`}>
            {data.identity.name}
          </h1>
          <h2 className={`text-xl md:text-2xl font-light ${tokens.accentText} mb-6`}>
            {data.identity.roleTitle}
          </h2>
          {/* Scroll hint */}
          <div className={`flex items-center gap-2 text-xs font-medium ${tokens.textTertiary}`}>
            <span>Swipe or scroll horizontally</span>
            <span className="animate-bounce-x inline-block">→</span>
          </div>
        </div>
      </header>

      {/* ── Horizontal Scroll ── */}
      <main
        ref={scrollRef}
        className="relative z-10 flex-1 flex items-center overflow-x-auto overflow-y-hidden snap-x snap-mandatory py-8 pl-[4vw] pr-[4vw] scroll-smooth custom-scroll-x"
        style={{ scrollbarWidth: 'none' }}
      >
        <div className="flex items-stretch h-[72vh]">

          {/* 01 — About */}
          <Card index={0} title="About" emoji="👤" hasData={!!data.about?.bio}>
            <div className="flex flex-col gap-7">
              <p className={`text-lg md:text-xl leading-relaxed font-light ${tokens.textPrimary}`}>
                {data.about?.bio}
              </p>
              {data.contact?.primaryEmail && (
                <a
                  href={`mailto:${data.contact.primaryEmail}`}
                  className={`
                    inline-flex items-center gap-2 text-sm font-semibold
                    px-4 py-2.5 rounded-xl w-fit
                    border ${tokens.accentBorder} ${tokens.accentBg} ${tokens.accentText}
                    hover:scale-[1.02] transition-transform duration-200
                  `}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {data.contact.primaryEmail}
                </a>
              )}
            </div>
          </Card>

          {/* 02 — Experience */}
          <Card index={1} title="Experience" emoji="💼" hasData={data.experience.length > 0}>
            <div className="space-y-10">
              {data.experience.map((exp, i) => (
                <div key={i} className="relative pl-5">
                  {/* Timeline line */}
                  {i < data.experience.length - 1 && (
                    <div className={`absolute left-[5px] top-5 bottom-0 w-px border-l border-dashed ${tokens.timelineLine}`} />
                  )}
                  {/* Dot */}
                  <div className={`absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full ${tokens.timelineDot} ring-4 ${isDark ? 'ring-[#111827]' : 'ring-white'}`} />

                  <span className={`text-xs font-semibold tracking-widest uppercase block mb-1.5 ${tokens.textTertiary}`}>
                    {exp.duration}
                  </span>
                  <h4 className={`text-xl font-bold mb-0.5 ${tokens.textPrimary}`}>{exp.roleTitle}</h4>
                  <h5 className={`text-base font-medium mb-4 ${tokens.accentText}`}>{exp.company}</h5>
                  <ul className={`space-y-2 ${tokens.textSecondary}`}>
                    {exp.responsibilities.map((r, idx) => (
                      <li key={idx} className="flex gap-2 text-sm leading-relaxed">
                        <span className={`mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full ${tokens.timelineDot} opacity-70`} />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          {/* 03 — Education */}
          <Card index={2} title="Education" emoji="🎓" hasData={data.education.length > 0}>
            <div className="space-y-5">
              {data.education.map((edu, i) => (
                <div
                  key={i}
                  className={`p-5 rounded-2xl border ${tokens.pillBorder} ${tokens.pillBg} transition-colors duration-200 ${tokens.hoverCard}`}
                >
                  <span className={`text-xs font-semibold tracking-widest uppercase block mb-2 ${tokens.textTertiary}`}>
                    {edu.duration}
                  </span>
                  <h4 className={`text-lg font-bold mb-1 ${tokens.textPrimary}`}>
                    {edu.degree || edu.roleTitle}
                  </h4>
                  <h5 className={`text-sm font-medium mb-3 ${tokens.accentText}`}>
                    {edu.institute || edu.company}
                  </h5>
                  {(edu.scoreLabel || edu.location) && (
                    <div className={`flex flex-wrap gap-3 text-xs ${tokens.textSecondary}`}>
                      {edu.scoreLabel && edu.scoreValue && (
                        <span className={`px-2.5 py-1 rounded-lg ${tokens.tagBg} ${tokens.tagText}`}>
                          {edu.scoreLabel}: {edu.scoreValue}
                        </span>
                      )}
                      {edu.location && (
                        <span className={`px-2.5 py-1 rounded-lg ${tokens.tagBg} ${tokens.tagText}`}>
                          📍 {edu.location}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* 04 — Skills & Certifications */}
          <Card index={3} title="Skills & Certs" emoji="⚡" hasData={data.skills.length > 0 || data.certifications.length > 0}>
            <div className="flex flex-col gap-8">
              {data.skills.length > 0 && (
                <div>
                  <h4 className={`text-xs font-bold tracking-[0.16em] uppercase mb-4 ${tokens.textTertiary}`}>
                    Core Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {data.skills.map((skill, i) => (
                      <span
                        key={i}
                        className={`
                          px-3 py-1.5 text-sm font-medium rounded-xl
                          border ${tokens.pillBorder}
                          ${tokens.tagBg} ${tokens.tagText}
                          transition-colors duration-200 ${tokens.hoverCard}
                        `}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {data.certifications.length > 0 && (
                <div>
                  <h4 className={`text-xs font-bold tracking-[0.16em] uppercase mb-4 ${tokens.textTertiary}`}>
                    Certifications
                  </h4>
                  <div className="space-y-3">
                    {data.certifications.map((cert, i) => (
                      <div
                        key={i}
                        className={`
                          flex items-start gap-4 p-4 rounded-2xl
                          border ${tokens.pillBorder} ${tokens.pillBg}
                          transition-colors duration-200 ${tokens.hoverCard}
                        `}
                      >
                        <div className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${tokens.accentBg} ${tokens.accentText} text-base`}>
                          🏅
                        </div>
                        <div>
                          <h5 className={`font-semibold text-sm leading-snug mb-0.5 ${tokens.textPrimary}`}>
                            {cert.title}
                          </h5>
                          <p className={`text-xs ${tokens.textSecondary}`}>
                            {cert.issuer} · {cert.issuedOn}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* 05 — Projects */}
          <Card index={4} title="Projects" emoji="🚀" hasData={data.projects.length > 0}>
            <div className="space-y-5">
              {data.projects.map((proj, i) => (
                <div
                  key={i}
                  className={`
                    group p-5 rounded-2xl border
                    ${tokens.pillBorder} ${tokens.pillBg}
                    hover:border-violet-500/40
                    transition-all duration-300
                  `}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h4 className={`text-base font-bold leading-snug ${tokens.textPrimary}`}>
                      {(proj.liveLink || proj.sourceLink) ? <a href={(proj.liveLink || proj.sourceLink)} target="_blank" rel="noreferrer" className="hover:underline">{proj.name} ↗</a> : proj.name}
                    </h4>
                    <span className={`flex-shrink-0 text-xs font-bold tracking-widest uppercase ${tokens.textTertiary}`}>
                      {proj.year}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed mb-4 ${tokens.textSecondary}`}>
                    {proj.overview}
                  </p>
                  {proj.techStack && proj.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.map((tag: string, j: number) => (
                        <span
                          key={j}
                          className={`
                            text-xs px-2.5 py-1 rounded-lg font-medium
                            ${tokens.accentBg} ${tokens.accentText}
                            border ${tokens.accentBorder}
                          `}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* 06 — Contact */}
          <Card index={5} title="Contact" emoji="✉️" hasData={!!data.contact || !!data.resume}>
            <div className="flex flex-col justify-center h-full gap-8">
              {data.contact?.primaryEmail && (
                <div>
                  <p className={`text-xs font-semibold tracking-widest uppercase mb-2 ${tokens.textTertiary}`}>
                    Email
                  </p>
                  <a
                    href={`mailto:${data.contact.primaryEmail}`}
                    className={`text-2xl md:text-3xl font-black break-all ${tokens.textPrimary} hover:${tokens.accentText} transition-colors`}
                  >
                    {data.contact.primaryEmail}
                  </a>
                </div>
              )}

              {data.contact?.professionalLinks && data.contact.professionalLinks.length > 0 && (
                <div>
                  <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${tokens.textTertiary}`}>
                    Links
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {data.contact.professionalLinks.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`
                          inline-flex items-center gap-2
                          px-5 py-2.5 rounded-xl
                          text-sm font-semibold
                          border ${tokens.pillBorder} ${tokens.pillBg} ${tokens.textPrimary}
                          hover:border-violet-500/40 hover:${tokens.accentText}
                          transition-all duration-200 hover:scale-[1.02]
                        `}
                      >
                        {link.label}
                        <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {data.resume && (
                <a
                  href={data.resume.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`
                    inline-flex items-center justify-center gap-2
                    px-8 py-4 rounded-2xl w-full
                    text-sm font-bold tracking-wide
                    ${tokens.btnPrimary}
                    transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
                    shadow-sm
                  `}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  View Full Resume
                </a>
              )}
            </div>
          </Card>

        </div>
      </main>

      {/* ── Dot Navigation ── */}
      <nav className={`relative z-10 flex-shrink-0 pb-6 flex items-center justify-center gap-2 backdrop-blur-sm`} aria-label="Card navigation">
        {sections.map((s, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-label={`Go to ${s.title}`}
            className={`
              rounded-full transition-all duration-300
              ${activeIndex === i
                ? `w-8 h-2 ${tokens.navDotActive}`
                : `w-2 h-2 ${tokens.navDot} hover:opacity-70`
              }
            `}
          />
        ))}
      </nav>

      {/* ── Styles ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scroll::-webkit-scrollbar { width: 4px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: ${tokens.scrollbarThumb};
          border-radius: 10px;
        }
        .custom-scroll-x::-webkit-scrollbar { display: none; }
        .custom-scroll-x { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes bounceX {
          0%, 100% { transform: translateX(0); }
          50%       { transform: translateX(5px); }
        }
        .animate-bounce-x { animation: bounceX 1.4s ease-in-out infinite; }
      ` }} />
    </div>
  );
}