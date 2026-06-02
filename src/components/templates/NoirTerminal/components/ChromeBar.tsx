import React from 'react';

export function ChromeBar({ sid, isDark }: { sid: string; isDark: boolean }) {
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
