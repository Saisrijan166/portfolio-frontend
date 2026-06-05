'use client';

import React from 'react';
import styles from '../DarkroomReveal.module.css';
import { PolaroidItem } from '../types';
import { CARD_BG } from '../constants';

interface Props { item: PolaroidItem; modal?: boolean; }

export function PolaroidPhotoContent({ item, modal = false }: Props) {
  const bg     = CARD_BG[item.type] ?? CARD_BG.projects;
  const accent = item.accentColor;
  const c      = item.content as any;

  return (
    <>
      {/* Dark photo background */}
      <div className={styles.photoBackground} style={{ background: bg }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(ellipse 55% 45% at 65% 35%, ${accent}1a 0%, transparent 70%)`,
        }} />
        {/* Film grain texture */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '120px',
        }} />
        {/* Vignette */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.72) 100%)',
        }} />
      </div>

      {/* Content */}
      <div className={modal ? styles.modalPhotoContent : styles.photoContent}>
        {renderContent(item.type, c, accent, modal, styles)}
      </div>
    </>
  );
}

function renderContent(type: string, c: any, accent: string, modal: boolean, s: typeof styles) {
  const T = (cls: string) => modal ? (s as any)['m' + cls[0].toUpperCase() + cls.slice(1)] ?? (s as any)[cls] : (s as any)[cls];

  switch (type) {

    /* ── IDENTITY ─────────────────────────────────────────────────────── */
    case 'identity':
      return (
        <>
          <div className={s.photoSubtitle} style={{ color: accent }}>{c.roleTitle}</div>
          <div className={s.photoDivider} />
          <div className={modal ? s.mTitle : s.photoTitle}>{c.name}</div>
          {c.bio && (
            <div 
              className={modal ? s.mCode : s.photoCode} 
              style={modal ? { overflowY: 'auto', maxHeight: 380, pointerEvents: 'auto' } : undefined}
            >
              {modal ? c.bio : (c.bio.length > 120 ? c.bio.substring(0, 120) + '…' : c.bio)}
            </div>
          )}
        </>
      );

    /* ── EXPERIENCE ───────────────────────────────────────────────────── */
    case 'experience': {
      const exp = c.items ?? [];
      if (modal) {
        return (
          <>
            <div className={s.mSub} style={{ color: accent }}>WORK HISTORY</div>
            <div className={s.mDivider} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto', maxHeight: 380, pointerEvents: 'auto' }}>
              {exp.map((e: any, i: number) => (
                <div key={i} style={{ borderLeft: `2px solid ${accent}55`, paddingLeft: 12 }}>
                  <div className={s.mTitle} style={{ fontSize: 24 }}>{e.roleTitle}</div>
                  <div className={s.mSub} style={{ color: accent, marginBottom: 4 }}>{e.company} · {e.yearRange}</div>
                  {e.responsibilities.slice(0, 4).map((r: string, ri: number) => (
                    <div key={ri} className={s.mCode}>— {r}</div>
                  ))}
                </div>
              ))}
            </div>
          </>
        );
      }
      const first = exp[0] ?? {};
      return (
        <>
          <div className={s.photoRow}>
            <div className={s.photoAccentLine} style={{ background: accent }} />
            <div>
              <div className={s.photoSubtitle}>{first.yearRange}</div>
              <div className={s.photoTitle} style={{ fontSize: 26 }}>{first.roleTitle}</div>
            </div>
          </div>
          <div className={s.photoSubtitle} style={{ color: accent }}>{first.company}</div>
          {exp.length > 1 && (
            <div className={s.photoCode}>+{exp.length - 1} more position{exp.length > 2 ? 's' : ''}</div>
          )}
        </>
      );
    }

    /* ── PROJECTS ─────────────────────────────────────────────────────── */
    case 'projects': {
      const projs = c.items ?? [];
      if (modal) {
        return (
          <>
            <div className={s.mSub} style={{ color: accent }}>PORTFOLIO</div>
            <div className={s.mDivider} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto', maxHeight: 380, pointerEvents: 'auto' }}>
              {projs.map((p: any, i: number) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div className={s.mTitle} style={{ fontSize: 18 }}>{p.name}</div>
                    <div className={s.mSub}>{p.year}</div>
                  </div>
                  <div className={s.mCode} style={{ marginBottom: 6 }}>{p.overview}</div>
                  <div className={s.mPills}>
                    {p.techStack?.slice(0, 4).map((t: string, ti: number) => (
                      <span key={ti} className={s.mPill}>{t}</span>
                    ))}
                  </div>
                  {p.liveLink && (
                    <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className={s.mContactLink} style={{ marginTop: 6, display: 'inline-flex', width: 'fit-content' }} onClick={e => e.stopPropagation()}>
                      ↗ VIEW
                    </a>
                  )}
                </div>
              ))}
            </div>
          </>
        );
      }
      const first = projs[0] ?? {};
      return (
        <>
          <div className={s.photoSubtitle}>PORTFOLIO & PROJECTS</div>
          <div className={s.photoTitle} style={{ fontSize: 30 }}>{first.name}</div>
          <div className={s.photoDivider} />
          {first.techStack?.length > 0 && (
            <div className={s.photoPillRow}>
              {first.techStack.slice(0, 3).map((t: string, i: number) => (
                <span key={i} className={s.photoPill}>{t}</span>
              ))}
              {projs.length > 1 && <span className={s.photoPill}>+{projs.length - 1} more</span>}
            </div>
          )}
        </>
      );
    }

    /* ── EDUCATION ────────────────────────────────────────────────────── */
    case 'education': {
      const edus = c.items ?? [];
      if (modal) {
        return (
          <>
            <div className={s.mSub} style={{ color: accent }}>ACADEMIC</div>
            <div className={s.mDivider} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto', maxHeight: 380, pointerEvents: 'auto' }}>
              {edus.map((e: any, i: number) => (
                <div key={i} style={{ borderLeft: `2px solid ${accent}55`, paddingLeft: 12 }}>
                  <div className={s.mTitle} style={{ fontSize: 22 }}>{e.degree}</div>
                  <div className={s.mSub} style={{ color: accent }}>{e.institute}</div>
                  <div className={s.mCode}>{e.duration}</div>
                  {(e.scoreValue || e.scoreLabel) && (
                    <div className={s.mCode} style={{ marginTop: 4 }}>
                      {e.scoreLabel ? `${e.scoreLabel}: ` : ''}{e.scoreValue}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        );
      }
      const first = edus[0] ?? {};
      return (
        <>
          <div className={s.photoSubtitle}>{first.duration}</div>
          <div className={s.photoTitle} style={{ fontSize: 26 }}>{first.degree}</div>
          <div className={s.photoDivider} />
          <div className={s.photoSubtitle} style={{ color: accent }}>{first.institute}</div>
          {edus.length > 1 && <div className={s.photoCode}>+{edus.length - 1} more</div>}
        </>
      );
    }

    /* ── SKILLS ───────────────────────────────────────────────────────── */
    case 'skills': {
      const groups = c.groups ?? [];
      const allSkills = groups.flatMap((g: any) => g.skills);
      if (modal) {
        return (
          <>
            <div className={s.mSub} style={{ color: accent }}>TECH STACK</div>
            <div className={s.mDivider} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto', maxHeight: 380, pointerEvents: 'auto' }}>
              {groups.map((g: any, i: number) => (
                <div key={i}>
                  <div className={s.mSub} style={{ color: accent, marginBottom: 6 }}>{g.category}</div>
                  <div className={s.mSkillCloud}>
                    {g.skills.map((sk: any, si: number) => {
                      const sz = 13 + ((sk.level ?? 50) / 100) * 14;
                      return (
                        <span key={si} className={s.mSkillWord}
                          style={{ fontSize: sz, opacity: 0.65 + (sk.level / 100) * 0.35, color: si % 5 === 0 ? accent : undefined }}>
                          {sk.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </>
        );
      }
      // Card view: word cloud of all skills
      const shown = allSkills.slice(0, 12);
      return (
        <>
          <div className={s.photoSubtitle} style={{ color: accent }}>
            {groups.map((g: any) => g.category).join(' · ')}
          </div>
          <div className={s.photoDivider} />
          <div className={s.skillCloud}>
            {shown.map((sk: any, i: number) => {
              const sz = 11 + ((sk.level ?? 50) / 100) * 8;
              const rot = Math.sin(i * 7.3) * 5;
              return (
                <span key={i} className={s.skillWord}
                  style={{ fontSize: sz, transform: `rotate(${rot}deg)`, color: i % 5 === 0 ? accent : undefined, opacity: 0.7 + (sk.level / 100) * 0.3 }}>
                  {sk.name}
                </span>
              );
            })}
          </div>
        </>
      );
    }

    /* ── CERTIFICATIONS ───────────────────────────────────────────────── */
    case 'certifications': {
      const certs = c.items ?? [];
      if (modal) {
        return (
          <>
            <div className={s.mSub} style={{ color: accent }}>ACHIEVEMENTS</div>
            <div className={s.mDivider} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto', maxHeight: 380, pointerEvents: 'auto' }}>
              {certs.map((cert: any, i: number) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{ color: accent, fontSize: 16, flexShrink: 0, marginTop: 2 }}>✦</div>
                  <div>
                    <div className={s.mTitle} style={{ fontSize: 16 }}>{cert.title}</div>
                    <div className={s.mSub} style={{ color: accent }}>{cert.issuer}</div>
                    {cert.issuedOn && <div className={s.mCode}>{cert.issuedOn}</div>}
                  </div>
                </div>
              ))}
            </div>
          </>
        );
      }
      const first = certs[0] ?? {};
      return (
        <>
          <div style={{ color: accent, fontSize: 28, position: 'relative', zIndex: 2 }}>✦</div>
          <div className={s.photoTitle} style={{ fontSize: 24 }}>{first.title}</div>
          <div className={s.photoSubtitle} style={{ color: accent }}>{first.issuer}</div>
          {certs.length > 1 && <div className={s.photoCode}>+{certs.length - 1} more cert{certs.length > 2 ? 's' : ''}</div>}
        </>
      );
    }

    /* ── CONTACT ──────────────────────────────────────────────────────── */
    case 'contact':
      return (
        <>
          <div className={modal ? s.mTitle : s.photoTitle} style={{ fontSize: modal ? 32 : 28 }}>
            LET'S WORK TOGETHER
          </div>
          <div className={modal ? s.mDivider : s.photoDivider} />
          {modal ? (
            <div className={s.mContactGrid}>
              {c.email    && <a href={`mailto:${c.email}`} className={s.mContactLink} onClick={e => e.stopPropagation()}><span>✉</span><span>EMAIL</span></a>}
              {c.github   && <a href={c.github}   target="_blank" rel="noopener noreferrer" className={s.mContactLink} onClick={e => e.stopPropagation()}><span>⌥</span><span>GITHUB</span></a>}
              {c.linkedin && <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className={s.mContactLink} onClick={e => e.stopPropagation()}><span>◈</span><span>LINKEDIN</span></a>}
              {c.resumeAvailable && <a href="/api/resume" target="_blank" rel="noopener noreferrer" className={s.mContactLink} onClick={e => e.stopPropagation()}><span>↓</span><span>RESUME</span></a>}
            </div>
          ) : (
            <div className={s.photoPillRow}>
              {c.email    && <span className={s.photoPill}>EMAIL</span>}
              {c.github   && <span className={s.photoPill}>GITHUB</span>}
              {c.linkedin && <span className={s.photoPill}>LINKEDIN</span>}
            </div>
          )}
        </>
      );

    default:
      return null;
  }
}
