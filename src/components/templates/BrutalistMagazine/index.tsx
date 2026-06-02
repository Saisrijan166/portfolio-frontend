import React from 'react';
import type { PortfolioData } from '../shared/types';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useTemplateTheme } from '../shared/useTemplateTheme';

interface Props {
  data: PortfolioData;
  isPreview?: boolean;
}

export default function BrutalistMagazine({ data, isPreview }: Props) {
  const { theme, toggleTheme } = useTemplateTheme('brutalist-magazine-theme');
  const isDark = theme === 'dark';

  // ── Unified token system ─────────────────────────────────────────────────
  const bg       = isDark ? '#0d0d0d' : '#ece8e1';
  const fg       = isDark ? '#ece8e1' : '#0d0d0d';
  const accent   = '#ff2800';
  const muted    = isDark ? '#ece8e1' : '#0d0d0d';
  const invBg    = isDark ? '#ece8e1' : '#0d0d0d';
  const invFg    = isDark ? '#0d0d0d' : '#ece8e1';
  const border   = `2px solid ${fg}`;
  const borderHv = `8px solid ${fg}`;
  const borderXl = `16px solid ${fg}`;

  // ── CSS-variable injection ────────────────────────────────────────────────
  const cssVars = {
    '--bg':     bg,
    '--fg':     fg,
    '--accent': accent,
    '--invBg':  invBg,
    '--invFg':  invFg,
  } as React.CSSProperties;

  // ── Sub-components ────────────────────────────────────────────────────────
  const Placeholder = ({ label }: { label: string }) => (
    <div style={{ border: `2px dashed ${fg}`, opacity: 0.4 }}
         className="p-4 my-6 rounded-none">
      <p className="font-mono text-xs uppercase font-bold tracking-widest">{label} — no data</p>
    </div>
  );

  const Tag = ({ children }: { children: React.ReactNode }) => (
    <span
      style={{ border: `1.5px solid ${fg}`, color: fg, background: 'transparent' }}
      className="font-mono text-[10px] uppercase font-black tracking-widest px-2 py-1 
                 transition-all duration-150 cursor-crosshair
                 hover:bg-[var(--accent)]/40 hover:text-[var(--bg)]">
      {children}
    </span>
  );

  const InvTag = ({ children }: { children: React.ReactNode }) => (
    <span
      style={{ border: `1.5px solid ${invFg}`, color: invFg }}
      className="font-mono text-[10px] uppercase font-black tracking-widest px-2 py-1
                 transition-all duration-150 cursor-crosshair
                 hover:bg-[var(--invFg)]/40 hover:text-[var(--invBg)]">
      {children}
    </span>
  );

  return (
    <div
      style={{ ...cssVars, background: bg, color: fg, minHeight: '100vh' }}
      data-theme={theme}
      className="font-sans antialiased">

      {/* ── Theme Toggle ── */}
      <ThemeToggle
        theme={theme}
        onToggle={toggleTheme}
        className="z-50 rounded-none"
        style={{ border: `2px solid ${fg}` }}
      />

      {/* ══════════════════════════════════════════════════════════════════
          MASTHEAD
      ══════════════════════════════════════════════════════════════════ */}
      <header style={{ borderBottom: borderXl }}>
        {/* Vol / Date / Issue bar */}
        <div
          style={{ borderBottom: border, background: invBg, color: invFg }}
          className="px-6 md:px-12 py-2 flex justify-between items-center font-mono 
                     text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">
          <span>Vol. I</span>
          <span className="hidden sm:inline">
            {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
          <span>Issue 001</span>
        </div>

        {/* Giant name */}
        <div className="px-4 md:px-10 pt-10 pb-4 max-w-[1700px] mx-auto">
          <h1
            className="font-black uppercase leading-[0.82] tracking-[-0.04em] break-all 
                       text-[13vw] md:text-[11vw] lg:text-[10vw]"
            style={{ color: fg }}>
            {data.identity.name}
          </h1>
        </div>

        {/* Role + decorative stripe */}
        <div className="px-4 md:px-10 pb-8 max-w-[1700px] mx-auto flex flex-col 
                        sm:flex-row sm:items-end gap-4">
          <h2
            className="font-serif italic text-2xl md:text-4xl lg:text-5xl font-bold flex-1"
            style={{ color: accent }}>
            {data.identity.roleTitle}
          </h2>
          {/* Decorative rule */}
          <div className="flex gap-1 items-end pb-1 flex-shrink-0">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{ background: i % 2 === 0 ? fg : accent, width: 10, height: 10 + i * 8 }}
              />
            ))}
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════════
          MAIN GRID
      ══════════════════════════════════════════════════════════════════ */}
      <main className="max-w-[1700px] mx-auto grid grid-cols-1 md:grid-cols-12">

        {/* ── LEFT COLUMN (About · Skills · Contact) ───────────────────── */}
        <aside
          style={{ borderRight: borderHv, borderBottom: borderHv }}
          className="md:col-span-4 p-6 md:p-10 flex flex-col gap-0">

          {/* ── About ── */}
          {(data.about?.bio || isPreview) && (
            <section style={{ borderBottom: border }} className="pb-10 mb-10">
              <h3
                style={{ background: accent, color: '#fff' }}
                className="font-black uppercase tracking-[-0.03em] text-4xl md:text-5xl 
                           px-3 py-1 inline-block mb-6 -ml-1">
                About
              </h3>
              {data.about?.bio ? (
                <p className="font-serif text-base md:text-lg leading-relaxed" style={{ color: fg }}>
                  <span
                    className="float-left font-black text-[5rem] leading-[0.8] pr-3 select-none"
                    style={{ color: accent }}>
                    {data.about.bio.charAt(0)}
                  </span>
                  {data.about.bio.substring(1)}
                </p>
              ) : <Placeholder label="About" />}
            </section>
          )}

          {/* ── Skills ── */}
          {(data.skills.length > 0 || isPreview) && (
            <section style={{ borderBottom: border }} className="pb-10 mb-10">
              <h3
                style={{ color: fg }}
                className="font-black uppercase tracking-[-0.03em] text-3xl md:text-4xl mb-6">
                Skills
              </h3>
              {data.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((s, i) => <Tag key={i}>{s.name}</Tag>)}
                </div>
              ) : <Placeholder label="Skills" />}
            </section>
          )}

          {/* ── Contact ── */}
          {(data.contact || data.resume || isPreview) && (
            <section className="mt-auto">
              <h3
                style={{ color: fg }}
                className="font-black uppercase tracking-[-0.03em] text-3xl md:text-4xl mb-6">
                Contact
              </h3>
              {data.contact || data.resume ? (
                <div className="font-mono text-xs font-black uppercase space-y-3">
                  {data.contact?.primaryEmail && (
                    <div style={{ borderBottom: border }} className="pb-2 flex justify-between items-center gap-2 flex-wrap">
                      <span style={{ color: muted, opacity: 0.5 }}>Mail</span>
                      <a href={`mailto:${data.contact.primaryEmail}`}
                         style={{ color: fg }}
                         className="hover:text-[var(--accent)] transition-colors truncate">
                        {data.contact.primaryEmail}
                      </a>
                    </div>
                  )}
                  {data.contact?.professionalLinks?.map((link, i) => (
                    <div key={i} style={{ borderBottom: border }}
                         className="pb-2 flex justify-between items-center">
                      <span style={{ color: muted, opacity: 0.5 }}>{link.label}</span>
                      <a href={link.url} target="_blank" rel="noreferrer"
                         style={{ color: fg }}
                         className="hover:text-[var(--accent)] transition-colors">
                        Link ↗
                      </a>
                    </div>
                  ))}
                  {data.resume && (
                    <a
                      href={data.resume.resumeUrl}
                      target="_blank" rel="noreferrer"
                      style={{ background: fg, color: bg }}
                      className="mt-4 block w-full text-center py-3 tracking-widest
                                 hover:bg-[var(--accent)] transition-colors duration-150">
                      ↗ View Resume
                    </a>
                  )}
                </div>
              ) : <Placeholder label="Contact" />}
            </section>
          )}
        </aside>

        {/* ── RIGHT AREA (Experience · Education · Projects · Certs) ──── */}
        <div className="md:col-span-8 grid grid-cols-1 lg:grid-cols-2">

          {/* ── Experience + Education ── */}
          <div
            style={{ borderRight: borderHv, borderBottom: borderHv }}
            className="p-6 md:p-10 flex flex-col gap-0">

            {/* Experience */}
            <section style={{ borderBottom: borderHv }} className="pb-10 mb-10">
              <h3
                style={{ color: fg }}
                className="font-black uppercase tracking-[-0.04em] text-5xl md:text-6xl mb-10">
                Experience
              </h3>
              {(data.experience.length > 0 || isPreview) ? (
                data.experience.length > 0 ? (
                  <div className="space-y-10">
                    {data.experience.map((exp, i) => (
                      <article key={i}>
                        <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                          <span
                            style={{ background: fg, color: bg }}
                            className="font-mono text-[10px] font-black uppercase tracking-widest px-2 py-1">
                            {exp.duration}
                          </span>
                        </div>
                        <h4 style={{ color: fg }}
                            className="text-2xl md:text-3xl font-black uppercase leading-tight mb-1 tracking-tight">
                          {exp.roleTitle}
                        </h4>
                        <h5 style={{ color: accent }}
                            className="font-serif italic text-lg font-bold mb-3">
                          {exp.company}
                        </h5>
                        <ul style={{ color: fg }}
                            className="space-y-1 text-sm md:text-base leading-snug list-none pl-0">
                          {exp.responsibilities.map((r, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span style={{ color: accent }} className="flex-shrink-0 font-black">—</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                ) : <Placeholder label="Experience" />
              ) : null}
            </section>

            {/* Education */}
            {(data.education.length > 0 || isPreview) && (
              <section>
                <h3
                  style={{ color: fg }}
                  className="font-black uppercase tracking-[-0.03em] text-4xl md:text-5xl mb-8">
                  Education
                </h3>
                {data.education.length > 0 ? (
                  <div className="space-y-8">
                    {data.education.map((edu, i) => (
                      <article key={i}>
                        <span
                          style={{ color: muted, opacity: 0.5 }}
                          className="font-mono text-[10px] font-black uppercase tracking-widest">
                          {edu.duration}
                        </span>
                        <h4 style={{ color: fg }}
                            className="text-xl md:text-2xl font-black uppercase mt-1 leading-tight">
                          {edu.degree || edu.roleTitle}
                        </h4>
                        <h5 style={{ color: accent }}
                            className="font-serif italic font-bold mt-1">
                          {edu.institute || edu.company}
                        </h5>
                        {(edu.scoreLabel || edu.location) && (
                          <div style={{ color: fg }}
                               className="font-mono text-[10px] uppercase mt-2 opacity-60 flex gap-4 flex-wrap">
                            {edu.scoreLabel && edu.scoreValue && (
                              <span>{edu.scoreLabel}: {edu.scoreValue}</span>
                            )}
                            {edu.location && <span>{edu.location}</span>}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                ) : <Placeholder label="Education" />}
              </section>
            )}
          </div>

          {/* ── Projects + Certifications (INVERTED panel) ── */}
          <div
            style={{ background: invBg, color: invFg, borderBottom: borderHv }}
            className="p-6 md:p-10 flex flex-col gap-0">

            {/* Projects */}
            <section style={{ borderBottom: `8px solid ${invFg}` }} className="pb-10 mb-10">
              <h3
                style={{ color: accent }}
                className="font-black uppercase tracking-[-0.04em] text-5xl md:text-6xl mb-10">
                Projects
              </h3>
              {(data.projects.length > 0 || isPreview) ? (
                data.projects.length > 0 ? (
                  <div className="space-y-12">
                    {data.projects.map((proj, i) => (
                      <article key={i} className="group">
                        <div className="flex items-start justify-between gap-2 flex-wrap mb-2">
                          <span
                            style={{ color: invFg, opacity: 0.45 }}
                            className="font-mono text-[10px] font-black uppercase tracking-widest">
                            {proj.year}
                          </span>
                          {(proj.liveLink || proj.sourceLink) && (
                            <a
                              href={(proj.liveLink || proj.sourceLink)}
                              target="_blank" rel="noreferrer"
                              style={{ color: accent }}
                              className="font-mono text-[10px] uppercase font-black hover:underline">
                              View ↗
                            </a>
                          )}
                        </div>
                        <h4
                          style={{ color: invFg }}
                          className="text-3xl md:text-4xl font-black uppercase leading-none 
                                     mb-3 tracking-tight group-hover:text-[var(--accent)] 
                                     transition-colors duration-200 cursor-crosshair">
                          {proj.name}
                        </h4>
                        <p style={{ color: invFg }}
                           className="font-serif text-base leading-snug mb-4 opacity-80">
                          {proj.overview}
                        </p>
                        {proj.techStack && (
                          <div className="flex flex-wrap gap-2">
                            {proj.techStack.map((tag: string, j: number) => (
                              <InvTag key={j}>{tag}</InvTag>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  <div style={{ border: `2px dashed ${invFg}`, opacity: 0.4 }}
                       className="p-4 my-6">
                    <p className="font-mono text-xs uppercase font-bold tracking-widest"
                       style={{ color: invFg }}>
                      Projects — no data
                    </p>
                  </div>
                )
              ) : null}
            </section>

            {/* Certifications */}
            {(data.certifications.length > 0 || isPreview) && (
              <section>
                <h3
                  style={{ color: invFg }}
                  className="font-black uppercase tracking-[-0.03em] text-3xl md:text-4xl mb-8">
                  Certifi-<br />cations
                </h3>
                {data.certifications.length > 0 ? (
                  <div className="space-y-6">
                    {data.certifications.map((cert, i) => (
                      <article
                        key={i}
                        style={{ borderLeft: `4px solid ${accent}` }}
                        className="pl-4">
                        <h4 style={{ color: invFg }}
                            className="text-lg font-black uppercase leading-tight">
                          {cert.title}
                        </h4>
                        <p style={{ color: invFg }}
                           className="font-mono text-[10px] uppercase mt-1 opacity-50 tracking-wide">
                          {cert.issuer} // {cert.issuedOn}
                        </p>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div style={{ border: `2px dashed ${invFg}`, opacity: 0.4 }}
                       className="p-4 my-6">
                    <p className="font-mono text-xs uppercase font-bold tracking-widest"
                       style={{ color: invFg }}>
                      Certifications — no data
                    </p>
                  </div>
                )}
              </section>
            )}
          </div>
        </div>
      </main>

      {/* ══════════════════════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════════════════════ */}
      <footer
        style={{ borderTop: borderHv, color: fg }}
        className="max-w-[1700px] mx-auto py-6 px-6 md:px-10 
                   flex justify-between items-center font-mono text-[10px] 
                   uppercase font-black tracking-widest">
        <span>© {new Date().getFullYear()} {data.identity.name}</span>
        <span style={{ color: accent }}>✦ Brutalist Edition</span>
      </footer>
    </div>
  );
}