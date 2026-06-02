import React from 'react';
import { EDITORIAL_CLASSES, EDITORIAL_COPY } from '../constants';
import type { EditorialSectionConfig, EditorialThemeTokens } from '../types';
import type { PortfolioData } from '../../shared/types';

interface SidebarProps {
  data: PortfolioData;
  sections: EditorialSectionConfig[];
  tokens: EditorialThemeTokens;
}

export const Sidebar = React.memo(function Sidebar({ data, sections, tokens }: SidebarProps) {
  return (
    <aside className={`${EDITORIAL_CLASSES.sidebar} ${tokens.bgSide} ${tokens.borderCol}`}>
      <div>
        <h1 className={EDITORIAL_CLASSES.name}>{data.identity.name}</h1>
        <h2 className={`${EDITORIAL_CLASSES.role} ${tokens.textMuted}`}>{data.identity.roleTitle}</h2>
        <nav className={EDITORIAL_CLASSES.nav}>
          <ul className={EDITORIAL_CLASSES.navList}>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={`${EDITORIAL_CLASSES.navLink} ${tokens.hoverAccent}`}>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={EDITORIAL_CLASSES.sidebarFooter}>
        <div className={`${EDITORIAL_CLASSES.accentRule} ${tokens.accentBg}`} />
        <p className={`${EDITORIAL_CLASSES.copyright} ${tokens.textMuted}`}>
          © {new Date().getFullYear()} {EDITORIAL_COPY.edition}
        </p>
      </div>
    </aside>
  );
});
