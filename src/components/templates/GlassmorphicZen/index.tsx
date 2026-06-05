import React, { useState, useEffect, useRef } from 'react';
import type { PortfolioData } from '../shared/types';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useTemplateTheme } from '../shared/useTemplateTheme';

interface Props {
  data: PortfolioData;
  isPreview?: boolean;
}

export default function GlassmorphicZen({ data, isPreview }: Props) {
  const { theme, toggleTheme } = useTemplateTheme('glassmorphic-zen-theme');
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        containerRef.current?.style.setProperty('--mouse-x', x.toString());
        containerRef.current?.style.setProperty('--mouse-y', y.toString());
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const isDark = theme === 'dark';

  // ── Color tokens ──────────────────────────────────────────────────────────
  const bg        = isDark ? '#03040a' : '#f4f3f7';
  const textPri   = isDark ? 'text-[#e8e6f0]'   : 'text-[#0f0d1a]';
  const textSec   = isDark ? 'text-[#9b8ec4]'   : 'text-[#5b3fa8]';
  const textMut   = isDark ? 'text-[#5a566e]'   : 'text-[#8e89a4]';

  // ── Glass surface ─────────────────────────────────────────────────────────
  const glass = isDark
    ? 'bg-white/[0.04] backdrop-blur-2xl border border-white/[0.07] shadow-[0_2px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)]'
    : 'bg-white/50 backdrop-blur-2xl border border-white/70 shadow-[0_2px_40px_rgba(80,60,180,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]';

  // ── Tag/pill ──────────────────────────────────────────────────────────────
  const pill = isDark
    ? 'bg-violet-500/10 border border-violet-500/20 text-violet-300'
    : 'bg-violet-500/8 border border-violet-400/30 text-violet-700';

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className={`min-h-screen relative overflow-hidden font-sans selection:bg-violet-500/30 ${textPri}`}
      style={{ background: bg }}
      data-theme={theme}
    >

      {/* ─── AMBIENT BACKGROUND ──────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">

        {/* Cursor orb */}
        <div
          className="absolute w-[55vw] h-[55vw] rounded-full blur-[130px] opacity-30 transition-transform duration-[1800ms] ease-out"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(139,92,246,0.55) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(167,139,250,0.7) 0%, transparent 70%)',
            transform: 'translate(calc(var(--mouse-x, 0) * 28vw - 27.5vw), calc(var(--mouse-y, 0) * 28vh - 27.5vh))',
          }}
        />

        {/* Static ambient orbs */}
        <div className={`absolute top-[-15%] left-[-5%] w-[60vw] h-[60vw] rounded-full blur-[110px] opacity-50 animate-orb-1 ${isDark ? 'bg-indigo-900/80' : 'bg-rose-200'}`} />
        <div className={`absolute top-[5%] right-[-15%] w-[55vw] h-[55vw] rounded-full blur-[130px] opacity-40 animate-orb-2 ${isDark ? 'bg-fuchsia-900/80' : 'bg-sky-200'}`} />
        <div className={`absolute bottom-[-25%] left-[15%] w-[70vw] h-[70vw] rounded-full blur-[150px] opacity-40 animate-orb-3 ${isDark ? 'bg-violet-950/80' : 'bg-amber-100'}`} />

        {/* Grain */}
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }}
        />

        {/* Floating micro-spheres */}
        <div
          className="absolute top-[18%] right-[8%] w-28 h-28 rounded-full backdrop-blur-xl bg-white/[0.04] border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.12)] animate-float-a"
          style={{ transform: 'translate(calc(var(--mouse-x, 0) * -18px), calc(var(--mouse-y, 0) * -18px))' }}
        />
        <div
          className="absolute bottom-[22%] left-[4%] w-20 h-20 rounded-full backdrop-blur-xl bg-white/[0.04] border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.12)] animate-float-b"
          style={{ transform: 'translate(calc(var(--mouse-x, 0) * 22px), calc(var(--mouse-y, 0) * 22px))' }}
        />
        <div
          className="absolute top-[55%] right-[3%] w-14 h-14 rounded-full backdrop-blur-xl bg-white/[0.03] border border-white/10 animate-float-c"
          style={{ transform: 'translate(calc(var(--mouse-x, 0) * -12px), calc(var(--mouse-y, 0) * 12px))' }}
        />
      </div>

      {/* ─── THEME TOGGLE ────────────────────────────────────────────────── */}
      <ThemeToggle theme={theme} onToggle={toggleTheme} variant="glass" className="z-50 border border-white/20 shadow-[0_0_20px_rgba(0,0,0,0.2)]" />

      {/* ─── MAIN CONTENT ────────────────────────────────────────────────── */}
      <main className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10 xl:px-16 pt-20 md:pt-32 pb-16 md:pb-24">

        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className="min-h-[85vh] flex flex-col justify-center items-center mb-16 sm:mb-24 md:mb-32">

          {/* Bento hero card */}
          <div
            className={`w-full max-w-4xl ${glass} rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 md:p-16 relative overflow-hidden transition-transform duration-300 ease-out`}
            style={{
              transform: 'perspective(1000px) rotateX(calc(var(--mouse-y, 0) * -1.5deg)) rotateY(calc(var(--mouse-x, 0) * 1.5deg))',
            }}
          >
            {/* Shimmer sweep */}
            <div className="absolute top-0 left-[-100%] w-[200%] h-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-12 animate-sweep pointer-events-none" />

            {/* Accent corner glow */}
            <div className={`absolute top-0 right-0 w-72 h-72 rounded-full blur-[80px] opacity-20 pointer-events-none ${isDark ? 'bg-violet-500' : 'bg-violet-300'}`} />

            <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 relative z-10">

              {/* Avatar */}
              {data.identity.image && (
                <div className="relative shrink-0 self-center md:self-start">
                  <div className="absolute inset-[-25%] rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 opacity-25 blur-2xl animate-pulse-slow" />
                  <div className={`w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-2xl sm:rounded-3xl overflow-hidden ring-2 ${isDark ? 'ring-white/10' : 'ring-violet-300/40'} shadow-2xl relative z-10`}>
                    <img
                      src={data.identity.image}
                      alt={data.identity.name || ''}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Status dot */}
                  {data.identity.availability && (
                    <span className="absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-400 border-2 border-[#03040a] flex items-center justify-center z-20">
                      <span className="absolute w-full h-full rounded-full bg-emerald-400 animate-ping opacity-60" />
                    </span>
                  )}
                </div>
              )}

              {/* Identity text */}
              <div className="flex flex-col gap-4 flex-1">
                {/* Label row */}
                <div className="flex flex-wrap gap-2">
                  {data.identity.availability && (
                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase ${pill}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {data.identity.availability}
                    </span>
                  )}
                  {data.identity.location && (
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase ${pill}`}>
                      <svg className="w-3 h-3 opacity-70" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                      {data.identity.location}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-black tracking-tight leading-[1.05]">
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage: isDark
                        ? 'linear-gradient(135deg, #e8e6f0 0%, #c4b5fd 45%, #818cf8 100%)'
                        : 'linear-gradient(135deg, #0f0d1a 0%, #5b3fa8 55%, #7c3aed 100%)',
                    }}
                  >
                    {data.identity.name}
                  </span>
                </h1>

                <p className={`text-base sm:text-lg md:text-xl font-medium tracking-wide ${textSec}`}>
                  {data.identity.roleTitle}
                </p>

                {/* Quick CTA links */}
                {data.contact && (
                  <div className="flex flex-wrap gap-3 pt-1">
                    {data.contact.primaryEmail && (
                      <a
                        href={`mailto:${data.contact.primaryEmail}`}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03] ${isDark ? 'bg-violet-500/15 hover:bg-violet-500/25 text-violet-300 border border-violet-500/25' : 'bg-violet-600/10 hover:bg-violet-600/20 text-violet-700 border border-violet-400/30'}`}
                      >
                        <svg className="w-3.5 h-3.5 opacity-80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        Mail
                      </a>
                    )}
                    {data.contact?.professionalLinks?.find(l => l.label.toLowerCase() === 'github')?.url && (
                      <a
                        href={data.contact.professionalLinks.find(l => l.label.toLowerCase() === 'github')!.url}
                        target="_blank" rel="noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03] ${isDark ? 'bg-white/5 hover:bg-white/10 text-[#e8e6f0] border border-white/10' : 'bg-black/5 hover:bg-black/10 text-[#0f0d1a] border border-black/10'}`}
                      >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                        GitHub
                      </a>
                    )}
                    {data.contact?.professionalLinks?.find(l => l.label.toLowerCase() === 'linkedin')?.url && (
                      <a
                        href={data.contact.professionalLinks.find(l => l.label.toLowerCase() === 'linkedin')!.url}
                        target="_blank" rel="noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03] ${isDark ? 'bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/20' : 'bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 border border-sky-400/30'}`}
                      >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                        LinkedIn
                      </a>
                    )}
                    {data.resume && (
                      <a
                        href={data.resume.resumeUrl}
                        target="_blank" rel="noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 hover:scale-[1.03] ${isDark ? 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-900/40' : 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-400/30'}`}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        Resume
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <div className={`mt-10 flex flex-col items-center gap-2 animate-bounce-slow ${textMut}`}>
            <span className="text-[10px] tracking-[0.3em] uppercase font-semibold opacity-60">Scroll</span>
            <svg className="w-4 h-4 opacity-40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </section>

        {/* ─── CONTENT SECTIONS ────────────────────────────────────────── */}
        <div className="space-y-12 sm:space-y-16 md:space-y-24">

          {/* ABOUT ──────────────────────────────────────────────────────── */}
          {data.about?.bio ? (
            <section>
              <SectionLabel number="01" label="About" isDark={isDark} textSec={textSec} />
              <div className={`${glass} rounded-[1.75rem] sm:rounded-[2rem] p-7 sm:p-10 md:p-12 relative overflow-hidden group hover:scale-[1.005] transition-transform duration-500`}>
                <div className={`absolute top-0 left-0 w-1 h-full rounded-full ${isDark ? 'bg-gradient-to-b from-violet-500/60 via-fuchsia-500/40 to-transparent' : 'bg-gradient-to-b from-violet-400/80 via-violet-300/40 to-transparent'}`} />
                <p className={`text-base sm:text-lg md:text-xl leading-relaxed md:leading-[1.8] font-light pl-5 ${textPri}`}>
                  {data.about.bio}
                </p>
              </div>
            </section>
          ) : isPreview && (
            <EmptySection number="01" label="About" isDark={isDark} textSec={textSec} textMut={textMut} />
          )}

          {/* EXPERIENCE ─────────────────────────────────────────────────── */}
          {data.experience.length > 0 ? (
            <section>
              <SectionLabel number="02" label="Experience" isDark={isDark} textSec={textSec} />
              <div className="relative space-y-4 sm:space-y-5">
                {/* Timeline rail */}
                <div className={`absolute left-5 top-0 bottom-0 w-px ${isDark ? 'bg-gradient-to-b from-violet-500/40 via-violet-500/20 to-transparent' : 'bg-gradient-to-b from-violet-400/60 via-violet-300/30 to-transparent'}`} />

                {data.experience.map((exp, i) => (
                  <div key={i} className="relative flex gap-5 sm:gap-8 group">
                    {/* Node */}
                    <div className="relative shrink-0 flex flex-col items-center pt-8">
                      <div className={`w-2.5 h-2.5 rounded-full ring-2 ring-offset-2 ${isDark ? 'bg-violet-400 ring-violet-400/40 ring-offset-[#03040a]' : 'bg-violet-600 ring-violet-400/60 ring-offset-[#f4f3f7]'} shadow-[0_0_12px_rgba(139,92,246,0.6)] z-10`} />
                    </div>

                    <div className={`flex-1 pb-4 ${glass} rounded-[1.5rem] sm:rounded-[1.75rem] p-6 sm:p-8 group-hover:scale-[1.01] transition-transform duration-400 overflow-hidden relative`}>
                      {/* Hover accent */}
                      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                        <div>
                          <h4 className={`text-lg sm:text-xl font-black tracking-tight mb-0.5 ${textPri}`}>{exp.roleTitle}</h4>
                          <h5 className={`text-sm sm:text-base font-semibold ${textSec}`}>{exp.company}</h5>
                        </div>
                        <span className={`self-start shrink-0 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase ${pill}`}>
                          {exp.duration}
                        </span>
                      </div>

                      <ul className={`space-y-2 ${textMut} text-sm sm:text-[0.95rem] leading-relaxed`}>
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start">
                            <span className={`mt-2 w-1 h-1 rounded-full shrink-0 ${isDark ? 'bg-violet-400/60' : 'bg-violet-600/50'}`} />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : isPreview && (
            <EmptySection number="02" label="Experience" isDark={isDark} textSec={textSec} textMut={textMut} />
          )}

          {/* PROJECTS ───────────────────────────────────────────────────── */}
          {(data.projects.filter(p => !p.research).length > 0 || data.projects.filter(p => p.research).length > 0) ? (
            <section className="space-y-12 sm:space-y-16 md:space-y-24">
              {data.projects.filter(p => !p.research).length > 0 && (
                <div>
                  <SectionLabel number="03" label="Projects" isDark={isDark} textSec={textSec} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                    {data.projects.filter(p => !p.research).map((proj, i) => (
                      <div
                        key={`proj-${i}`}
                        className={`${glass} rounded-[1.5rem] sm:rounded-[1.75rem] p-6 sm:p-8 flex flex-col h-full group hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(139,92,246,0.2)] transition-all duration-500 relative overflow-hidden`}
                      >
                        {/* Corner gradient */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[1.75rem] pointer-events-none" />

                        <div className="relative z-10 flex flex-col h-full">
                          <div className={`flex justify-between items-start mb-4 pb-4 border-b ${isDark ? 'border-white/[0.07]' : 'border-black/[0.06]'}`}>
                            <h4 className={`text-base sm:text-lg font-black tracking-tight group-hover:text-violet-400 transition-colors duration-300 leading-tight ${textPri}`}>
                              {(proj.liveLink || proj.sourceLink) ? <a href={(proj.liveLink || proj.sourceLink)} target="_blank" rel="noreferrer" className="hover:underline">{proj.name} ↗</a> : proj.name}
                            </h4>
                            {proj.year && (
                              <span className={`text-xs font-bold tracking-widest opacity-40 group-hover:opacity-70 transition-opacity shrink-0 ml-3 mt-0.5 ${textMut}`}>
                                {proj.year}
                              </span>
                            )}
                          </div>

                          <p className={`text-sm sm:text-[0.9rem] leading-relaxed mb-5 flex-1 ${textMut}`}>
                            {proj.overview}
                          </p>

                          {proj.techStack && (
                            <div className="flex flex-wrap gap-1.5 mt-auto">
                              {proj.techStack.map((tag: string, j: number) => (
                                <span key={j} className={`text-[10px] sm:text-xs font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full ${pill}`}>
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {data.projects.filter(p => p.research).length > 0 && (
                <div>
                  <SectionLabel number="03.R" label="Research Papers" isDark={isDark} textSec={textSec} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                    {data.projects.filter(p => p.research).map((proj, i) => (
                      <div
                        key={`res-${i}`}
                        className={`${glass} rounded-[1.5rem] sm:rounded-[1.75rem] p-6 sm:p-8 flex flex-col h-full group hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(139,92,246,0.2)] transition-all duration-500 relative overflow-hidden`}
                      >
                        {/* Corner gradient */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[1.75rem] pointer-events-none" />

                        <div className="relative z-10 flex flex-col h-full">
                          <div className={`flex justify-between items-start mb-4 pb-4 border-b ${isDark ? 'border-white/[0.07]' : 'border-black/[0.06]'}`}>
                            <h4 className={`text-base sm:text-lg font-black tracking-tight group-hover:text-violet-400 transition-colors duration-300 leading-tight ${textPri}`}>
                              {(proj.liveLink || proj.sourceLink) ? <a href={(proj.liveLink || proj.sourceLink)} target="_blank" rel="noreferrer" className="hover:underline">{proj.name} ↗</a> : proj.name}
                            </h4>
                            {proj.year && (
                              <span className={`text-xs font-bold tracking-widest opacity-40 group-hover:opacity-70 transition-opacity shrink-0 ml-3 mt-0.5 ${textMut}`}>
                                {proj.year}
                              </span>
                            )}
                          </div>

                          <p className={`text-sm sm:text-[0.9rem] leading-relaxed mb-5 flex-1 ${textMut}`}>
                            {proj.overview}
                          </p>

                          {proj.techStack && (
                            <div className="flex flex-wrap gap-1.5 mt-auto">
                              {proj.techStack.map((tag: string, j: number) => (
                                <span key={j} className={`text-[10px] sm:text-xs font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full ${pill}`}>
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          ) : isPreview && (
            <EmptySection number="03" label="Projects" isDark={isDark} textSec={textSec} textMut={textMut} />
          )}

          {/* EDUCATION ──────────────────────────────────────────────────── */}
          {data.education.length > 0 ? (
            <section>
              <SectionLabel number="04" label="Education" isDark={isDark} textSec={textSec} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {data.education.map((edu, i) => (
                  <div key={i} className={`${glass} rounded-[1.5rem] p-6 sm:p-8 hover:-translate-y-1 transition-transform duration-400 relative overflow-hidden group`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 ${pill}`}>
                      {edu.duration}
                    </span>
                    <h4 className={`text-base sm:text-lg font-black mb-1.5 leading-tight ${textPri}`}>{edu.degree || edu.roleTitle}</h4>
                    <h5 className={`text-sm sm:text-base font-semibold ${textSec}`}>{edu.institute || edu.company}</h5>
                  </div>
                ))}
              </div>
            </section>
          ) : isPreview && (
            <EmptySection number="04" label="Education" isDark={isDark} textSec={textSec} textMut={textMut} />
          )}

          {/* SKILLS & CERTS ─────────────────────────────────────────────── */}
          {(data.skills.length > 0 || data.certifications.length > 0) ? (
            <section>
              <SectionLabel number="05" label="Expertise" isDark={isDark} textSec={textSec} />
              <div className={`${glass} rounded-[1.75rem] sm:rounded-[2rem] p-7 sm:p-10 md:p-12`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                  {data.skills.length > 0 && (
                    <div>
                      <h4 className={`text-xs font-bold tracking-[0.25em] uppercase mb-5 ${textSec}`}>Skills</h4>
                      {(() => {
                        const grouped = data.skills.reduce<Record<string, typeof data.skills>>((acc, skill) => {
                          const domain = skill.domain || 'Other';
                          if (!acc[domain]) acc[domain] = [];
                          acc[domain].push(skill);
                          return acc;
                        }, {});
                        return Object.entries(grouped).map(([domain, domainSkills]) => (
                          <div key={domain} className="mb-4 last:mb-0">
                            <div className={`text-[10px] font-semibold tracking-[0.2em] uppercase mb-2 ${textMut}`}>{domain}</div>
                            <div className="flex flex-wrap gap-2">
                              {domainSkills.map((skill, i) => (
                                <span key={i} className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide ${pill} hover:scale-105 transition-transform cursor-default`}>
                                  {skill.name}
                                </span>
                              ))}
                            </div>
                          </div>
                        ));
                      })()}
                    </div>
                  )}
                  {data.certifications.length > 0 && (
                    <div>
                      <h4 className={`text-xs font-bold tracking-[0.25em] uppercase mb-5 ${textSec}`}>Certifications</h4>
                      <div className="space-y-4">
                        {data.certifications.map((cert, i) => (
                          <div key={i} className={`pb-4 border-b ${isDark ? 'border-white/[0.07] last:border-0' : 'border-black/[0.06] last:border-0'}`}>
                            <h5 className={`font-bold text-sm sm:text-base mb-1 ${textPri}`}>{cert.title}</h5>
                            <p className={`text-xs tracking-widest uppercase ${textMut}`}>{cert.issuer} · {cert.issuedOn}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          ) : isPreview && (
            <EmptySection number="05" label="Expertise" isDark={isDark} textSec={textSec} textMut={textMut} />
          )}

          {/* CONTACT ────────────────────────────────────────────────────── */}
          {(data.contact || data.resume) ? (
            <section>
              <SectionLabel number="06" label="Connect" isDark={isDark} textSec={textSec} />
              <div className={`${glass} rounded-[1.75rem] sm:rounded-[2rem] p-8 sm:p-12 md:p-14 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/5 pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center gap-6 text-center">
                  {data.contact?.primaryEmail && (
                    <a
                      href={`mailto:${data.contact.primaryEmail}`}
                      className={`text-lg sm:text-xl md:text-2xl font-black tracking-tight hover:text-violet-400 transition-colors duration-200 ${textPri}`}
                    >
                      {data.contact.primaryEmail}
                    </a>
                  )}
                  <div className="flex flex-wrap justify-center gap-3">
                    {data.contact?.professionalLinks?.find(l => l.label.toLowerCase() === 'github')?.url && (
                      <a
                        href={data.contact.professionalLinks.find(l => l.label.toLowerCase() === 'github')!.url}
                        target="_blank" rel="noreferrer"
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide hover:scale-105 transition-transform duration-200 ${isDark ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-[#e8e6f0]' : 'bg-black/5 hover:bg-black/10 border border-black/10 text-[#0f0d1a]'}`}
                      >
                        GitHub
                      </a>
                    )}
                    {data.contact?.professionalLinks?.find(l => l.label.toLowerCase() === 'linkedin')?.url && (
                      <a
                        href={data.contact.professionalLinks.find(l => l.label.toLowerCase() === 'linkedin')!.url}
                        target="_blank" rel="noreferrer"
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide hover:scale-105 transition-transform duration-200 ${isDark ? 'bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/20 text-sky-300' : 'bg-sky-500/10 hover:bg-sky-500/15 border border-sky-400/30 text-sky-700'}`}
                      >
                        LinkedIn
                      </a>
                    )}
                    {data.resume && (
                      <a
                        href={data.resume.resumeUrl}
                        target="_blank" rel="noreferrer"
                        className={`px-6 py-2.5 rounded-xl text-sm font-bold uppercase tracking-widest hover:scale-105 transition-all duration-200 ${isDark ? 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-900/40' : 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-400/30'}`}
                      >
                        View Resume
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>
          ) : isPreview && (
            <EmptySection number="06" label="Connect" isDark={isDark} textSec={textSec} textMut={textMut} />
          )}
        </div>
      </main>

      {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className={`relative z-10 mt-6 sm:mt-8 md:mt-10 py-10 sm:py-14 text-center border-t ${isDark ? 'border-white/[0.06] bg-black/10' : 'border-black/[0.05] bg-white/10'} backdrop-blur-md`}>
        <div className="w-10 h-0.5 mx-auto mb-6 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 opacity-60" />
        <h2 className={`text-xl sm:text-2xl font-black tracking-tight mb-2 ${textPri}`}>{data.identity.name}</h2>
        <p className={`text-[10px] tracking-[0.3em] uppercase font-bold ${textMut}`}>
          © {new Date().getFullYear()} · Immersive Zen
        </p>
      </footer>

      {/* ─── ANIMATIONS ──────────────────────────────────────────────────── */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes orb-1 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(8vw,-8vh) scale(1.08); }
          66%      { transform: translate(-6vw,6vh) scale(0.95); }
        }
        @keyframes orb-2 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(-8vw,8vh) scale(1.1); }
          66%      { transform: translate(6vw,-6vh) scale(0.9); }
        }
        @keyframes orb-3 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%      { transform: translate(4vw,-4vh) scale(1.06); }
        }
        @keyframes float-a {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-32px) rotate(8deg); }
        }
        @keyframes float-b {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-18px) rotate(-8deg); }
        }
        @keyframes float-c {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-24px) rotate(12deg); }
        }
        @keyframes sweep {
          0%   { left: -100%; }
          50%  { left: 200%; }
          100% { left: 200%; }
        }
        @keyframes pulse-slow {
          0%,100% { opacity: 0.25; }
          50%      { opacity: 0.45; }
        }
        @keyframes bounce-slow {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(6px); }
        }
        .animate-orb-1      { animation: orb-1 28s ease-in-out infinite; }
        .animate-orb-2      { animation: orb-2 34s ease-in-out infinite; }
        .animate-orb-3      { animation: orb-3 40s ease-in-out infinite; }
        .animate-float-a    { animation: float-a 9s ease-in-out infinite; }
        .animate-float-b    { animation: float-b 6s ease-in-out infinite; }
        .animate-float-c    { animation: float-c 7.5s ease-in-out infinite; }
        .animate-sweep      { animation: sweep 7s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        .animate-bounce-slow{ animation: bounce-slow 2.5s ease-in-out infinite; }
      `}} />
    </div>
  );
}

/* ── Reusable sub-components ─────────────────────────────────────────────── */

function SectionLabel({ number, label, isDark, textSec }: {
  number: string; label: string; isDark: boolean; textSec: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-5 sm:mb-7">
      <span className={`text-[10px] font-black tracking-[0.25em] uppercase opacity-50 ${textSec}`}>{number}</span>
      <div className={`flex-1 h-px ${isDark ? 'bg-white/[0.08]' : 'bg-black/[0.07]'}`} />
      <span className={`text-[10px] sm:text-xs font-black tracking-[0.25em] uppercase ${textSec}`}>{label}</span>
    </div>
  );
}

function EmptySection({ number, label, isDark, textSec, textMut }: {
  number: string; label: string; isDark: boolean; textSec: string; textMut: string;
}) {
  return (
    <section className={`rounded-[1.75rem] p-10 sm:p-14 border border-dashed ${isDark ? 'border-white/15' : 'border-violet-400/20'} text-center`}>
      <p className={`text-xs font-bold tracking-[0.25em] uppercase mb-3 ${textSec}`}>{number} / {label}</p>
      <p className={`${textMut} italic text-sm`}>Empty section. Provide details in the admin dashboard.</p>
    </section>
  );
}