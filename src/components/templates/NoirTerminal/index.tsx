'use client';

import React, { useState, useEffect, useRef } from 'react';
import type { PortfolioData } from '../shared/types';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useTemplateTheme } from '../shared/useTemplateTheme';

interface Props {
  data: PortfolioData;
  isPreview?: boolean;
}

/* ─────────────────────────────────────────────
   Utility: stable session id (no hydration mismatch)
───────────────────────────────────────────── */
function useSessionId() {
  const [sid, setSid] = useState('--------');
  useEffect(() => {
    setSid(Math.random().toString(36).substr(2, 8).toUpperCase());
  }, []);
  return sid;
}

export default function NoirTerminal({ data, isPreview }: Props) {
  const { theme, toggleTheme } = useTemplateTheme('noir-terminal-theme');
  const [mounted, setMounted] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const glitchRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sid = useSessionId();

  useEffect(() => {
    setMounted(true);
    const triggerGlitch = () => {
      setGlitch(true);
      glitchRef.current = setTimeout(() => setGlitch(false), 180);
      setTimeout(triggerGlitch, 3200 + Math.random() * 4000);
    };
    const initial = setTimeout(triggerGlitch, 1800);
    return () => {
      clearTimeout(initial);
      if (glitchRef.current) clearTimeout(glitchRef.current);
    };
  }, []);

  if (!mounted) return null;

  const isDark = theme === 'dark';

  return (
    <div className={isDark ? 'nt-dark' : 'nt-light'}>
      {/* ── Root wrapper ───────────────────────────────────────────────── */}
      <div className="nt-root">

        {/* Ambient overlays (dark only) */}
        {isDark && (
          <>
            <div className="nt-scanlines" />
            <div className="nt-vignette" />
            <div className="nt-corner-glow" />
            <div className="nt-grid-bg" />
          </>
        )}
        {!isDark && <div className="nt-paper-texture" />}

        <ThemeToggle theme={theme} onToggle={toggleTheme} />

        {/* ── Page container ─────────────────────────────────────────── */}
        <div className="nt-container">

          {/* Chrome bar */}
          <ChromeBar sid={sid} isDark={isDark} />

          {/* HEADER */}
          <Header data={data} glitch={glitch} isDark={isDark} />

          {/* ABOUT */}
          {data.about?.bio ? (
            <AboutSection bio={data.about.bio} />
          ) : isPreview && (
            <PreviewPlaceholder label="ABOUT" msg="ERR: NO_DATA_FOUND. Update bio in dashboard." />
          )}

          {/* EXPERIENCE */}
          {data.experience.length > 0 ? (
            <ExperienceSection experience={data.experience} />
          ) : isPreview && (
            <PreviewPlaceholder label="EXPERIENCE" msg="ERR: NO_DATA_FOUND. Mount experience records." />
          )}

          {/* PROJECTS */}
          {data.projects.length > 0 ? (
            <ProjectsSection projects={data.projects} />
          ) : isPreview && (
            <PreviewPlaceholder label="PROJECTS" msg="ERR: NO_DATA_FOUND. Mount project archives." />
          )}

          {/* EDUCATION */}
          {data.education.length > 0 ? (
            <EducationSection education={data.education} />
          ) : isPreview && (
            <PreviewPlaceholder label="EDUCATION" msg="ERR: NO_DATA_FOUND. Mount education records." />
          )}

          {/* SKILLS & CERTIFICATIONS */}
          {(data.skills.length > 0 || data.certifications.length > 0) ? (
            <SkillsSection skills={data.skills} certifications={data.certifications} />
          ) : isPreview && (
            <PreviewPlaceholder label="SKILLS & CERTIFICATIONS" msg="ERR: NO_DATA_FOUND. Mount skills & certs." />
          )}

          {/* CONTACT */}
          {(data.contact || data.resume) ? (
            <ContactSection contact={data.contact} resume={data.resume} />
          ) : isPreview && (
            <PreviewPlaceholder label="CONTACT" msg="ERR: NO_DATA_FOUND. Mount contact info." />
          )}

          {/* FOOTER */}
          <footer className="nt-footer">
            <span className="nt-footer-left">&gt; PROCESS TERMINATED // EXIT_CODE: 0</span>
            <span className="nt-footer-right">EOF ■</span>
          </footer>
        </div>
      </div>

      {/* Global styles */}
      <Styles isDark={isDark} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Chrome Bar
───────────────────────────────────────────── */
function ChromeBar({ sid, isDark }: { sid: string; isDark: boolean }) {
  return (
    <div className="nt-chrome">
      <div className="nt-chrome-dots">
        <span className="nt-dot" style={{ background: '#ff5f57' }} />
        <span className="nt-dot" style={{ background: '#febc2e' }} />
        <span className="nt-dot" style={{ background: '#28c840' }} />
      </div>
      <div className="nt-chrome-meta">
        <span className="nt-chrome-active">■</span>
        <span>PORTFOLIO.SH</span>
        <span className="nt-chrome-sep">│</span>
        <span>SESSION: {sid}</span>
        <span className="nt-chrome-sep">│</span>
        <span className="nt-chrome-rec">● REC</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Header
───────────────────────────────────────────── */
function Header({ data, glitch, isDark }: { data: PortfolioData; glitch: boolean; isDark: boolean }) {
  const stats = [
    ['EXP', `${data.experience.length} ROLES`],
    ['PROJECTS', `${data.projects.length} BUILT`],
    ['SKILLS', `${data.skills.length} LOADED`],
    ['STATUS', 'ONLINE'],
  ];

  return (
    <header className="nt-header">
      {/* Eyebrow */}
      <div className="nt-eyebrow">
        <span className="nt-eyebrow-label">// IDENTITY.INIT</span>
        <div className="nt-eyebrow-line" />
      </div>

      {/* Big name */}
      <h1 className={`nt-name ${glitch ? 'nt-name--glitch' : ''}`}>
        <span className="nt-name-prompt">&gt;</span>
        <span className="nt-name-text">{data.identity.name || 'SYS.ADMIN'}</span>
        <span className="nt-cursor">▮</span>
      </h1>

      {/* Role + meta */}
      <div className="nt-role-row">
        <span className="nt-role-pill">{data.identity.roleTitle}</span>
        <span className="nt-role-avail">[{data.identity.availability || 'AVAILABLE'}]</span>
        {data.identity.location && (
          <span className="nt-role-loc">📍 {data.identity.location}</span>
        )}
      </div>

      {/* Stats bar */}
      <div className="nt-stats">
        {stats.map(([k, v]) => (
          <div key={k} className="nt-stat-item">
            <div className="nt-stat-key">{k}</div>
            <div className="nt-stat-val">{v}</div>
          </div>
        ))}
      </div>
    </header>
  );
}

/* ─────────────────────────────────────────────
   Section header
───────────────────────────────────────────── */
function SectionHeader({ label }: { label: string }) {
  return (
    <div className="nt-section-header">
      <span className="nt-section-label">-- {label}</span>
      <div className="nt-section-line" />
      <span className="nt-section-end">■</span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   About
───────────────────────────────────────────── */
function AboutSection({ bio }: { bio: string }) {
  return (
    <section className="nt-section">
      <SectionHeader label="ABOUT" />
      <div className="nt-about">
        <div className="nt-about-bar" />
        <p className="nt-about-text">{bio}</p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Experience
───────────────────────────────────────────── */
function ExperienceSection({ experience }: { experience: PortfolioData['experience'] }) {
  return (
    <section className="nt-section">
      <SectionHeader label="EXPERIENCE" />
      <div className="nt-exp-list">
        {experience.map((exp, i) => (
          <div key={i} className={`nt-exp-item ${i < experience.length - 1 ? 'nt-exp-item--bordered' : ''}`}>
            {/* Timeline */}
            <div className="nt-exp-timeline">
              <div className="nt-exp-dot" />
              {i < experience.length - 1 && <div className="nt-exp-spine" />}
            </div>
            {/* Content */}
            <div className="nt-exp-content">
              <div className="nt-exp-top">
                <h3 className="nt-exp-role">{exp.roleTitle}</h3>
                <span className="nt-exp-duration">{exp.duration}</span>
              </div>
              <div className="nt-exp-company">@ {exp.company}</div>
              <ul className="nt-exp-resp">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="nt-exp-resp-item">
                    <span className="nt-resp-arrow">›</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Projects
───────────────────────────────────────────── */
function ProjectsSection({ projects }: { projects: PortfolioData['projects'] }) {
  return (
    <section className="nt-section">
      <SectionHeader label="PROJECTS" />
      <div className="nt-projects-grid">
        {projects.map((proj, i) => (
          <div key={i} className="nt-project-card">
            <span className="nt-project-index">{String(i + 1).padStart(2, '0')}</span>
            <div className="nt-project-top">
              <h4 className="nt-project-name">{(proj.liveLink || proj.sourceLink) ? <a href={(proj.liveLink || proj.sourceLink)} target="_blank" rel="noreferrer" className="hover:underline">{proj.name} ↗</a> : proj.name}</h4>
              {proj.year && <span className="nt-project-year">{proj.year}</span>}
            </div>
            <p className="nt-project-desc">{proj.overview}</p>
            {proj.techStack && proj.techStack.length > 0 && (
              <div className="nt-project-tags">
                {proj.techStack.map((tag: string, j: number) => (
                  <span key={j} className="nt-tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Education
───────────────────────────────────────────── */
function EducationSection({ education }: { education: PortfolioData['education'] }) {
  return (
    <section className="nt-section">
      <SectionHeader label="EDUCATION" />
      <div className="nt-edu-list">
        {education.map((edu, i) => (
          <div key={i} className="nt-edu-item">
            <div className="nt-edu-left">
              <div className="nt-edu-degree">{edu.degree || edu.roleTitle}</div>
              <div className="nt-edu-institute">{edu.institute || edu.company}</div>
              {(edu.scoreLabel || edu.location) && (
                <div className="nt-edu-meta">
                  {edu.scoreLabel && edu.scoreValue && (
                    <span className="nt-edu-score">{edu.scoreLabel}: {edu.scoreValue}</span>
                  )}
                  {edu.location && (
                    <span className="nt-edu-loc">📍 {edu.location}</span>
                  )}
                </div>
              )}
            </div>
            <div className="nt-edu-duration">{edu.duration}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Skills & Certifications
───────────────────────────────────────────── */
function SkillsSection({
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

/* ─────────────────────────────────────────────
   Contact
───────────────────────────────────────────── */
function ContactSection({
  contact,
  resume,
}: {
  contact: PortfolioData['contact'];
  resume: PortfolioData['resume'];
}) {
  const extraLinks =
    contact?.professionalLinks?.filter(
      (l) => !['github', 'linkedin'].includes(l.label.toLowerCase())
    ) ?? [];

  return (
    <section className="nt-section">
      <SectionHeader label="CONTACT" />
      <div className="nt-contact-grid">
        {contact?.primaryEmail && (
          <ContactTile label="MAIL_TO" href={`mailto:${contact.primaryEmail}`} value={contact.primaryEmail} />
        )}
        {contact?.professionalLinks?.find((l) => l.label.toLowerCase() === 'github')?.url && (
          <ContactTile
            label="GITHUB"
            href={contact.professionalLinks!.find((l) => l.label.toLowerCase() === 'github')!.url}
            value="LINK_ESTABLISHED"
          />
        )}
        {contact?.professionalLinks?.find((l) => l.label.toLowerCase() === 'linkedin')?.url && (
          <ContactTile
            label="LINKEDIN"
            href={contact.professionalLinks!.find((l) => l.label.toLowerCase() === 'linkedin')!.url}
            value="LINK_ESTABLISHED"
          />
        )}
        {extraLinks.map((link, i) => (
          <ContactTile key={i} label={link.label.toUpperCase()} href={link.url} value="LINK_ESTABLISHED" />
        ))}
      </div>
      {resume && (
        <div className="nt-resume-wrap">
          <a href={resume.resumeUrl} target="_blank" rel="noreferrer" className="nt-resume-btn">
            ↓ VIEW_PAYLOAD.PDF
          </a>
        </div>
      )}
    </section>
  );
}

function ContactTile({ label, href, value }: { label: string; href: string; value: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="nt-contact-tile">
      <div className="nt-contact-label">{label}</div>
      <div className="nt-contact-value">{value}</div>
    </a>
  );
}

/* ─────────────────────────────────────────────
   Preview Placeholder
───────────────────────────────────────────── */
function PreviewPlaceholder({ label, msg }: { label: string; msg: string }) {
  return (
    <section className="nt-placeholder">
      <div className="nt-placeholder-label">-- {label}</div>
      <p className="nt-placeholder-msg">{msg}</p>
    </section>
  );
}

/* ─────────────────────────────────────────────
   All Styles (injected as <style>)
   Dark  → CSS vars prefixed --d-*
   Light → CSS vars prefixed --l-*
   Active vars → --nt-*  (swapped by .nt-dark / .nt-light)
───────────────────────────────────────────── */
function Styles({ isDark }: { isDark: boolean }) {
  return (
    <style dangerouslySetInnerHTML={{
      __html: `
/* ── Google Fonts ────────────────────────────────────── */
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@700;800;900&display=swap');

/* ── CSS custom properties ───────────────────────────── */
.nt-dark {
  --nt-bg:          #04050a;
  --nt-bg2:         #080c12;
  --nt-fg:          #dff7df;
  --nt-fg-dim:      rgba(223,247,223,0.55);
  --nt-accent:      #00ff88;
  --nt-accent-dim:  #007a42;
  --nt-accent-faint:rgba(0,255,136,0.06);
  --nt-border:      rgba(0,255,136,0.22);
  --nt-border-solid:#00ff88;
  --nt-card:        rgba(0,255,136,0.03);
  --nt-card-hover:  rgba(0,255,136,0.07);
  --nt-tag:         rgba(0,255,136,0.1);
  --nt-red:         #ff2255;
  --nt-glow:        0 0 28px rgba(0,255,136,0.28);
  --nt-text-glow:   0 0 28px rgba(0,255,136,0.4);
}
.nt-light {
  --nt-bg:          #f5f2ec;
  --nt-bg2:         #edeae2;
  --nt-fg:          #0d0d0d;
  --nt-fg-dim:      rgba(13,13,13,0.55);
  --nt-accent:      #111111;
  --nt-accent-dim:  #555555;
  --nt-accent-faint:rgba(0,0,0,0.04);
  --nt-border:      rgba(0,0,0,0.18);
  --nt-border-solid:#111111;
  --nt-card:        rgba(0,0,0,0.025);
  --nt-card-hover:  rgba(0,0,0,0.06);
  --nt-tag:         rgba(0,0,0,0.07);
  --nt-red:         #cc0022;
  --nt-glow:        none;
  --nt-text-glow:   none;
}

/* ── Base reset ───────────────────────────────────────── */
.nt-dark *, .nt-light * { box-sizing: border-box; }

/* ── Root / page ──────────────────────────────────────── */
.nt-root {
  position: relative;
  min-height: 100vh;
  background: var(--nt-bg);
  color: var(--nt-fg);
  font-family: 'Space Mono', 'Courier New', monospace;
  overflow-x: hidden;
}

/* ── Ambient overlays ─────────────────────────────────── */
.nt-scanlines {
  pointer-events: none;
  position: fixed; inset: 0; z-index: 60;
  opacity: 0.045;
  background: repeating-linear-gradient(
    0deg,
    transparent, transparent 2px,
    rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px
  );
}
.nt-vignette {
  pointer-events: none;
  position: fixed; inset: 0; z-index: 58;
  background: radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.72) 100%);
}
.nt-corner-glow {
  pointer-events: none;
  position: fixed; top:0; left:0; width:400px; height:400px; z-index:57;
  background: radial-gradient(circle at top left, rgba(0,255,136,0.07), transparent 70%);
}
.nt-grid-bg {
  pointer-events: none;
  position: fixed; inset: 0; z-index: 56;
  background-image:
    linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px);
  background-size: 48px 48px;
}
.nt-paper-texture {
  pointer-events: none;
  position: fixed; inset: 0; z-index: 56;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
}

/* ── Container ────────────────────────────────────────── */
.nt-container {
  position: relative; z-index: 10;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 1.5rem 5rem;
}
@media(min-width:768px){ .nt-container { padding: 0 2.5rem 6rem; } }

/* ── Chrome bar ───────────────────────────────────────── */
.nt-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--nt-border);
  margin-bottom: 4rem;
  gap: 1rem;
  flex-wrap: wrap;
}
.nt-chrome-dots { display:flex; gap:6px; align-items:center; }
.nt-dot {
  width: 12px; height: 12px; border-radius: 50%;
  box-shadow: 0 0 6px currentColor;
}
.nt-chrome-meta {
  display: flex; gap: 1.25rem; align-items: center;
  font-size: 11px; letter-spacing: 0.13em;
  color: var(--nt-accent-dim); text-transform: uppercase;
  flex-wrap: wrap;
}
.nt-chrome-active { color: var(--nt-accent); }
.nt-chrome-sep    { opacity: 0.4; }
.nt-chrome-rec    { color: var(--nt-red); }

/* ── Header ───────────────────────────────────────────── */
.nt-header { margin-bottom: 6rem; }

.nt-eyebrow {
  display: flex; align-items: center; gap: 12px; margin-bottom: 1.5rem;
}
.nt-eyebrow-label {
  font-size: 11px; letter-spacing: 0.18em;
  color: var(--nt-accent-dim); text-transform: uppercase; white-space: nowrap;
}
.nt-eyebrow-line {
  flex: 1; height: 1px;
  background: linear-gradient(to right, var(--nt-border), transparent);
}

.nt-name {
  font-family: 'Syne', sans-serif;
  font-size: clamp(1rem, 10vw, 5rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  margin: 0 0 1.75rem;
  color: var(--nt-accent);
  text-shadow: var(--nt-text-glow);
  transition: transform 0.05s, text-shadow 0.05s;
  display: inline-block;
}
.nt-name--glitch {
  transform: skewX(-1.5deg);
  text-shadow: 3px 0 #ff2244, -3px 0 #00cfff;
}
.nt-name-prompt {
  font-size: 0.52em; vertical-align: top;
  line-height: 1.9; margin-right: 10px;
  color: var(--nt-accent-dim);
}
.nt-name-text { font-size: 0.82em; }
.nt-cursor {
  animation: blink 1.1s step-end infinite;
  margin-left: 6px;
  color: var(--nt-accent);
}

.nt-role-row {
  display: flex; flex-wrap: wrap;
  align-items: center; gap: 1rem; margin-bottom: 2.75rem;
}
.nt-role-pill {
  display: inline-block;
  border: 2px solid var(--nt-border-solid);
  padding: 7px 20px;
  font-size: 13px; letter-spacing: 0.14em;
  text-transform: uppercase; font-weight: 700;
  color: var(--nt-accent);
  background: var(--nt-accent-faint);
  font-family: 'Space Mono', monospace;
}
.nt-role-avail, .nt-role-loc {
  font-size: 11px; color: var(--nt-accent-dim);
  letter-spacing: 0.1em; text-transform: uppercase;
}

/* Stats bar */
.nt-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border: 1px solid var(--nt-border);
  overflow: hidden;
}
@media(min-width:480px){ .nt-stats { grid-template-columns: repeat(4, 1fr); } }

.nt-stat-item {
  padding: 16px 20px;
  border-right: 1px solid var(--nt-border);
  border-bottom: 1px solid var(--nt-border);
  background: var(--nt-card);
  position: relative;
  transition: background 0.2s;
}
.nt-stat-item:hover { background: var(--nt-card-hover); }
.nt-stat-item::before {
  content: '';
  position: absolute; top:0; left:0;
  width: 3px; height: 100%;
  background: var(--nt-accent);
  opacity: 0;
  transition: opacity 0.2s;
}
.nt-stat-item:hover::before { opacity: 1; }

.nt-stat-key {
  font-size: 9px; letter-spacing: 0.18em;
  color: var(--nt-accent-dim); text-transform: uppercase;
  margin-bottom: 6px;
}
.nt-stat-val {
  font-size: 14px; font-weight: 700;
  color: var(--nt-accent); letter-spacing: 0.05em;
}

/* ── Section shared ───────────────────────────────────── */
.nt-section { margin-bottom: 5.5rem; }

.nt-section-header {
  display: flex; align-items: center; gap: 16px; margin-bottom: 2.5rem;
}
.nt-section-label {
  font-size: 10px; letter-spacing: 0.22em;
  color: var(--nt-accent); font-weight: 900;
  text-transform: uppercase; white-space: nowrap;
}
.nt-section-line {
  flex: 1; height: 1px;
  background: linear-gradient(to right, var(--nt-border), transparent);
}
.nt-section-end { font-size: 10px; color: var(--nt-accent-dim); }

/* ── About ────────────────────────────────────────────── */
.nt-about {
  display: grid;
  grid-template-columns: 4px 1fr;
  gap: 0 24px;
  align-items: start;
}
.nt-about-bar {
  background: var(--nt-accent);
  width: 4px; align-self: stretch;
  box-shadow: var(--nt-glow);
}
.nt-about-text {
  margin: 0; line-height: 1.9; font-size: 15px;
  letter-spacing: 0.01em;
  color: var(--nt-fg); opacity: 0.9;
  white-space: pre-wrap;
}

/* ── Experience ───────────────────────────────────────── */
.nt-exp-list { display: flex; flex-direction: column; }
.nt-exp-item {
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 0 20px;
  padding-bottom: 2.75rem;
  margin-bottom: 2.75rem;
}
.nt-exp-item--bordered {
  border-bottom: 1px solid var(--nt-border);
}
.nt-exp-timeline {
  display: flex; flex-direction: column;
  align-items: center; padding-top: 4px;
}
.nt-exp-dot {
  width: 11px; height: 11px; flex-shrink: 0;
  background: var(--nt-accent);
  border: 2px solid var(--nt-border-solid);
  box-shadow: var(--nt-glow);
}
.nt-exp-spine {
  width: 2px; flex: 1; margin-top: 5px;
  background: linear-gradient(to bottom, var(--nt-border), transparent);
}
.nt-exp-content { min-width: 0; }
.nt-exp-top {
  display: flex; flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px; margin-bottom: 6px;
}
.nt-exp-role {
  margin: 0;
  font-family: 'Syne', sans-serif;
  font-size: clamp(1.05rem, 2.5vw, 1.35rem);
  font-weight: 800; text-transform: uppercase;
  letter-spacing: -0.01em; color: var(--nt-fg);
}
.nt-exp-duration {
  font-size: 11px; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--nt-accent);
  background: var(--nt-tag); padding: 4px 10px;
  border: 1px solid var(--nt-border); white-space: nowrap;
}
.nt-exp-company {
  font-size: 12px; color: var(--nt-accent-dim);
  text-transform: uppercase; letter-spacing: 0.1em;
  margin-bottom: 16px; font-weight: 700;
}
.nt-exp-resp { margin:0; padding:0; list-style:none; display:flex; flex-direction:column; gap:9px; }
.nt-exp-resp-item {
  display: flex; gap: 12px;
  font-size: 14px; line-height: 1.75;
  color: var(--nt-fg); opacity: 0.85;
}
.nt-resp-arrow { color: var(--nt-accent-dim); flex-shrink:0; margin-top:2px; }

/* ── Projects ─────────────────────────────────────────── */
.nt-projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  border: 1px solid var(--nt-border);
  background: var(--nt-border);
}
@media(min-width:560px){ .nt-projects-grid { grid-template-columns: repeat(2, 1fr); } }
@media(min-width:900px){ .nt-projects-grid { grid-template-columns: repeat(3, 1fr); } }

.nt-project-card {
  padding: 1.85rem;
  background: var(--nt-card);
  display: flex; flex-direction: column;
  cursor: crosshair;
  transition: background 0.2s;
  position: relative; overflow: hidden;
}
.nt-project-card:hover { background: var(--nt-card-hover); }
.nt-project-card:hover .nt-project-index { opacity: 0.12; }

.nt-project-index {
  position: absolute; bottom: 10px; right: 14px;
  font-family: 'Syne', sans-serif;
  font-size: 4.5rem; font-weight: 900;
  color: var(--nt-accent); opacity: 0.06;
  line-height: 1; user-select: none;
  letter-spacing: -0.05em;
  transition: opacity 0.2s;
}
.nt-project-top {
  display: flex; justify-content: space-between;
  align-items: flex-start; margin-bottom: 12px; gap: 8px;
}
.nt-project-name {
  margin: 0; font-family: 'Syne', sans-serif;
  font-size: 15px; font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.04em;
  color: var(--nt-accent); line-height: 1.3;
}
.nt-project-year {
  font-size: 10px; color: var(--nt-accent-dim);
  background: var(--nt-tag); border: 1px solid var(--nt-border);
  padding: 3px 8px; letter-spacing: 0.1em;
  text-transform: uppercase; flex-shrink: 0;
}
.nt-project-desc {
  margin: 0 0 auto; font-size: 13px;
  line-height: 1.78; color: var(--nt-fg); opacity: 0.78; flex: 1;
}
.nt-project-tags {
  display: flex; flex-wrap: wrap; gap: 6px;
  margin-top: 18px; padding-top: 14px;
  border-top: 1px dashed var(--nt-border);
}
.nt-tag {
  font-size: 10px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.1em;
  background: var(--nt-tag); border: 1px solid var(--nt-border);
  padding: 3px 8px; color: var(--nt-accent);
  transition: background 0.15s;
}
.nt-tag:hover { background: var(--nt-card-hover); }

/* ── Education ────────────────────────────────────────── */
.nt-edu-list { display: flex; flex-direction: column; gap: 1rem; }
.nt-edu-item {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.5rem 1.5rem; align-items: start;
  padding: 1.5rem 1.75rem;
  border: 1px solid var(--nt-border);
  background: var(--nt-card);
  transition: background 0.2s;
  position: relative; overflow: hidden;
}
.nt-edu-item::after {
  content: '';
  position: absolute; bottom:0; left:0;
  width: 100%; height: 2px;
  background: var(--nt-accent);
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.3s;
}
.nt-edu-item:hover { background: var(--nt-card-hover); }
.nt-edu-item:hover::after { transform: scaleX(1); }

.nt-edu-degree {
  font-family: 'Syne', sans-serif;
  font-size: 15px; font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.02em;
  margin-bottom: 6px; color: var(--nt-fg);
}
.nt-edu-institute {
  font-size: 12px; color: var(--nt-accent-dim);
  text-transform: uppercase; letter-spacing: 0.12em; font-weight: 700;
}
.nt-edu-meta { display: flex; gap: 1.2rem; flex-wrap: wrap; margin-top: 10px; }
.nt-edu-score {
  font-size: 11px; letter-spacing: 0.1em;
  text-transform: uppercase; color: var(--nt-accent);
  background: var(--nt-tag); border: 1px solid var(--nt-border);
  padding: 3px 8px;
}
.nt-edu-loc {
  font-size: 11px; color: var(--nt-accent-dim);
  text-transform: uppercase; letter-spacing: 0.08em;
}
.nt-edu-duration {
  font-size: 11px; color: var(--nt-accent-dim);
  text-transform: uppercase; letter-spacing: 0.1em;
  text-align: right; white-space: nowrap; padding-top: 2px;
}

/* ── Skills / Certs ───────────────────────────────────── */
.nt-skills-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
.nt-skills-grid--two { }
@media(min-width:640px){ .nt-skills-grid--two { grid-template-columns: 1fr 1fr; } }

.nt-skills-db-label {
  font-size: 10px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--nt-accent-dim); margin-bottom: 14px;
}
.nt-skills-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.nt-skill-tag {
  font-size: 11px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.1em;
  border: 1px solid var(--nt-border); padding: 6px 13px;
  color: var(--nt-accent); background: var(--nt-card);
  cursor: default; transition: background 0.15s, box-shadow 0.15s;
}
.nt-skill-tag:hover {
  background: var(--nt-tag);
  box-shadow: var(--nt-glow);
}
.nt-certs-list { display: flex; flex-direction: column; gap: 10px; }
.nt-cert-item {
  border: 1px solid var(--nt-border);
  padding: 13px 17px; background: var(--nt-card);
  transition: background 0.2s;
}
.nt-cert-item:hover { background: var(--nt-card-hover); }
.nt-cert-title {
  font-size: 13px; font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.04em;
  margin-bottom: 5px; color: var(--nt-fg);
}
.nt-cert-issuer {
  font-size: 11px; color: var(--nt-accent-dim);
  text-transform: uppercase; letter-spacing: 0.1em;
}
.nt-cert-date { margin-left: 8px; opacity: 0.65; }

/* ── Contact ──────────────────────────────────────────── */
.nt-contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1px;
  border: 1px solid var(--nt-border);
  background: var(--nt-border);
  margin-bottom: 0;
}
.nt-contact-tile {
  display: block; padding: 1.25rem 1.45rem;
  background: var(--nt-card);
  text-decoration: none; transition: background 0.15s;
  color: inherit;
}
.nt-contact-tile:hover { background: var(--nt-card-hover); }
.nt-contact-label {
  font-size: 10px; letter-spacing: 0.15em;
  text-transform: uppercase; color: var(--nt-accent-dim); margin-bottom: 7px;
}
.nt-contact-value {
  font-size: 13px; font-weight: 700;
  color: var(--nt-accent); letter-spacing: 0.04em; word-break: break-all;
}
.nt-resume-wrap { margin-top: 20px; }
.nt-resume-btn {
  display: inline-flex; align-items: center; gap: 12px;
  border: 2px solid var(--nt-border-solid);
  padding: 13px 30px;
  color: var(--nt-bg); background: var(--nt-accent);
  font-weight: 800; text-decoration: none;
  font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase;
  font-family: 'Space Mono', monospace;
  transition: opacity 0.15s, box-shadow 0.15s;
}
.nt-resume-btn:hover { opacity: 0.88; box-shadow: var(--nt-glow); }

/* ── Footer ───────────────────────────────────────────── */
.nt-footer {
  margin-top: 5rem; padding-top: 2rem;
  border-top: 1px solid var(--nt-border);
  display: flex; justify-content: space-between;
  align-items: center; flex-wrap: wrap; gap: 1rem;
}
.nt-footer-left, .nt-footer-right {
  font-size: 11px; color: var(--nt-accent-dim);
  letter-spacing: 0.12em; text-transform: uppercase;
}

/* ── Preview placeholder ──────────────────────────────── */
.nt-placeholder {
  margin-bottom: 5rem;
  border: 2px dashed var(--nt-border);
  padding: 2rem; opacity: 0.4;
}
.nt-placeholder-label {
  font-size: 12px; text-transform: uppercase;
  letter-spacing: 0.1em; margin-bottom: 8px; color: var(--nt-accent-dim);
}
.nt-placeholder-msg { margin:0; font-size:13px; color: var(--nt-fg); }

/* ── Keyframes ────────────────────────────────────────── */
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
      `
    }} />
  );
}