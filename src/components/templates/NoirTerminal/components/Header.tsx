import React from 'react';
import type { PortfolioData } from '../../shared/types';

export function Header({ data, glitch, isDark }: { data: PortfolioData; glitch: boolean; isDark: boolean }) {
  const stats = [
    ['EXP', `${data.experience.length} ROLES`],
    ['PROJECTS', `${data.projects.length} BUILT`],
    ['SKILLS', `${data.skills.length} LOADED`],
    ['STATUS', 'ONLINE'],
  ];

  return (
    <header className="nt-header">
      <div className="nt-eyebrow">
        <span className="nt-eyebrow-label">// IDENTITY.INIT</span>
        <div className="nt-eyebrow-line" />
      </div>

      <h1 className={`nt-name ${glitch ? 'nt-name--glitch' : ''}`}>
        <span className="nt-name-prompt">&gt;</span>
        <span className="nt-name-text">{data.identity.name || 'SYS.ADMIN'}</span>
        <span className="nt-cursor">▮</span>
      </h1>

      <div className="nt-role-row">
        <span className="nt-role-pill">{data.identity.roleTitle}</span>
        <span className="nt-role-avail">[{data.identity.availability || 'AVAILABLE'}]</span>
        {data.identity.location && (
          <span className="nt-role-loc">📍 {data.identity.location}</span>
        )}
      </div>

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
