'use client';

import React, { useState, useEffect } from 'react';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useTemplateTheme } from '../shared/useTemplateTheme';

import type { NoirTerminalProps } from './types';
import { THEME_KEY } from './constants';
import { useSessionId } from './hooks/useSessionId';
import { useNoirGlitch } from './hooks/useNoirGlitch';
import { useNoirStyles } from './hooks/useNoirStyles';

import { ChromeBar } from './components/ChromeBar';
import { Header } from './components/Header';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { PreviewPlaceholder } from './components/PreviewPlaceholder';

export default function NoirTerminal({ data, isPreview }: NoirTerminalProps) {
  const { theme, toggleTheme } = useTemplateTheme(THEME_KEY);
  const [mounted, setMounted] = useState(false);
  const sid = useSessionId();
  const glitch = useNoirGlitch();

  useNoirStyles();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === 'dark';

  return (
    <div className={isDark ? 'nt-dark' : 'nt-light'}>
      <div className="nt-root">
        {isDark && (
          <>
            <div className="nt-scanlines" />
            <div className="nt-vignette" />
            <div className="nt-corner-glow" />
            <div className="nt-grid-bg" />
          </>
        )}
        {!isDark && <div className="nt-paper-texture" />}

        <ThemeToggle theme={theme} onToggle={toggleTheme} variant="terminal" />

        <div className="nt-container">
          <ChromeBar sid={sid} isDark={isDark} />
          <Header data={data} glitch={glitch} isDark={isDark} />

          {data.about?.bio ? (
            <AboutSection bio={data.about.bio} />
          ) : isPreview && (
            <PreviewPlaceholder label="ABOUT" msg="ERR: NO_DATA_FOUND. Update bio in dashboard." />
          )}

          {data.experience.length > 0 ? (
            <ExperienceSection experience={data.experience} />
          ) : isPreview && (
            <PreviewPlaceholder label="EXPERIENCE" msg="ERR: NO_DATA_FOUND. Mount experience records." />
          )}

          {data.projects.length > 0 ? (
            <ProjectsSection projects={data.projects} />
          ) : isPreview && (
            <PreviewPlaceholder label="PROJECTS" msg="ERR: NO_DATA_FOUND. Mount project archives." />
          )}

          {data.education.length > 0 ? (
            <EducationSection education={data.education} />
          ) : isPreview && (
            <PreviewPlaceholder label="EDUCATION" msg="ERR: NO_DATA_FOUND. Mount education records." />
          )}

          {(data.skills.length > 0 || data.certifications.length > 0) ? (
            <SkillsSection skills={data.skills} certifications={data.certifications} />
          ) : isPreview && (
            <PreviewPlaceholder label="SKILLS & CERTIFICATIONS" msg="ERR: NO_DATA_FOUND. Mount skills & certs." />
          )}

          {(data.contact || data.resume) ? (
            <ContactSection contact={data.contact} resume={data.resume} />
          ) : isPreview && (
            <PreviewPlaceholder label="CONTACT" msg="ERR: NO_DATA_FOUND. Mount contact info." />
          )}

          <footer className="nt-footer">
            <span className="nt-footer-left">&gt; PROCESS TERMINATED // EXIT_CODE: 0</span>
            <span className="nt-footer-right">EOF ■</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
