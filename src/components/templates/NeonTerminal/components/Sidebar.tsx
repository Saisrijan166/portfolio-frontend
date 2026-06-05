import React from 'react';
import { NT, NEON_COPY } from '../constants';
import type { NeonSectionConfig, NeonThemeTokens } from '../types';
import type { PortfolioData } from '../../shared/types';

interface SidebarProps {
  data: PortfolioData;
  sections: NeonSectionConfig[];
  tokens: NeonThemeTokens;
}

export const Sidebar = React.memo(function Sidebar({ data, sections, tokens }: SidebarProps) {
  const [activeId, setActiveId] = React.useState<string>('');

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <aside className={`${NT.sidebar} ${tokens.bgPanel} ${tokens.border}`}>
      <div className={NT.sidebarInner}>

        {/* Window traffic lights */}
        <div className={NT.topBar}>
          <div className={`${NT.trafficDot} bg-[#ff5f57]`} />
          <div className={`${NT.trafficDot} bg-[#febc2e]`} />
          <div className={`${NT.trafficDot} bg-[#28c840]`} />
          <span className={`ml-3 text-[10px] uppercase tracking-widest ${tokens.textFaint}`}>
            terminal — portfolio.sh
          </span>
        </div>

        {/* Identity */}
        <div className={NT.nameBlock}>
          <p className={`text-[10px] uppercase tracking-widest mb-2 ${tokens.textFaint}`}>
            {NEON_COPY.prompt} whoami
          </p>
          <h1 className={`${NT.userName} ${tokens.accent}`}>
            {data.identity?.name ?? 'Anonymous'}
          </h1>
          <h2 className={`${NT.userRole} ${tokens.textDim}`}>
            {data.identity?.roleTitle ?? ''}
          </h2>
          <span className={`${NT.userStatus} ${tokens.borderAccent} ${tokens.accent} mt-3`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {NEON_COPY.status}
          </span>
        </div>

        {/* Nav */}
        <nav className={NT.nav} aria-label="Sections">
          <p className={`text-[10px] uppercase tracking-widest mb-4 ${tokens.textFaint}`}>
            {NEON_COPY.prompt} ls ./sections/
          </p>
          <ul className="space-y-0.5">
            {sections.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={`${NT.navItem} ${tokens.textDim} hover:${tokens.accent.replace('text-', '')} group ${activeId === section.id ? 'bg-white/10 dark:bg-black/20 font-bold' : ''}`}
                  style={{ color: undefined }}
                >
                  <span className={`${NT.navIndex} ${tokens.textFaint}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`${NT.navLabel} text-inherit`}>
                    ./{section.label}
                  </span>
                  <span className={`${NT.navArrow} ${tokens.accent}`}>→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className={`${NT.footer} ${tokens.border}`}>
          <p className={`${NT.footerLine} ${tokens.textFaint}`}>
            {NEON_COPY.version} · {new Date().getFullYear()}
          </p>
          <p className={`${NT.footerLine} ${tokens.textFaint} mt-1`}>
            built with <span className={tokens.accent}>❤</span>
          </p>
        </div>
      </div>
    </aside>
  );
});
