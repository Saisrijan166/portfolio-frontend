import React from 'react';
import { BRUTALIST_CLASSES, BRUTALIST_COPY, BRUTALIST_COLORS } from '../constants';
import type { BrutalistDataProps } from '../types';
import { Sidebar } from './Sidebar';
import { ExperienceEducationPanel } from './ExperienceEducationPanel';
import { ProjectsCertificationsPanel } from './ProjectsCertificationsPanel';
import { Placeholder } from './Placeholder';

export const MainGrid = React.memo(function MainGrid(props: BrutalistDataProps) {
  const { data, isPreview, tokens } = props;
  return (
    <main className={BRUTALIST_CLASSES.mainGrid}>
      <Sidebar {...props} />
      <div className={BRUTALIST_CLASSES.rightGrid}>
        <ExperienceEducationPanel {...props} />
        <ProjectsCertificationsPanel {...props} />
      </div>

      {/* Mobile-only Contact — rendered at bottom after all content */}
      {(data.contact || data.resume || isPreview) && (
        <section className="md:hidden col-span-1 p-6" style={{ borderTop: tokens.borderHv }}>
          <h3 style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.sectionTitle}>{BRUTALIST_COPY.contact}</h3>
          {data.contact || data.resume ? (
            <div className={BRUTALIST_CLASSES.contactList}>
              {data.contact?.primaryEmail && (
                <div style={{ borderBottom: tokens.border }} className={BRUTALIST_CLASSES.contactRow}>
                  <span style={{ color: tokens.muted, opacity: 0.5 }}>{BRUTALIST_COPY.mail}</span>
                  <a href={`mailto:${data.contact.primaryEmail}`} style={{ color: tokens.fg }} className={`${BRUTALIST_CLASSES.link} truncate`}>
                    {data.contact.primaryEmail}
                  </a>
                </div>
              )}
              {data.contact?.professionalLinks?.map((link, index) => (
                <div key={index} style={{ borderBottom: tokens.border }} className="pb-2 flex justify-between items-center">
                  <span style={{ color: tokens.muted, opacity: 0.5 }}>{link.label}</span>
                  <a href={link.url} target="_blank" rel="noreferrer" style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.link}>
                    {BRUTALIST_COPY.link}
                  </a>
                </div>
              ))}
              {data.resume && (
                <a href={data.resume.resumeUrl} target="_blank" rel="noreferrer" style={{ background: tokens.fg, color: tokens.bg }} className={BRUTALIST_CLASSES.resume}>
                  {BRUTALIST_COPY.viewResume}
                </a>
              )}
            </div>
          ) : <Placeholder label={BRUTALIST_COPY.contact} tokens={tokens} />}
        </section>
      )}
    </main>
  );
});
