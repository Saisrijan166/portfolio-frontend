import React from 'react';
import { BRUTALIST_CLASSES, BRUTALIST_COPY, BRUTALIST_COLORS } from '../constants';
import type { BrutalistDataProps } from '../types';
import { Placeholder } from './Placeholder';
import { Tag } from './Tag';

export const Sidebar = React.memo(function Sidebar({ data, isPreview, tokens }: BrutalistDataProps) {
  return (
    <aside style={{ borderRight: tokens.borderHv, borderBottom: tokens.borderHv }} className={BRUTALIST_CLASSES.sidebar}>
      {(data.about?.bio || isPreview) && (
        <section style={{ borderBottom: tokens.border }} className={BRUTALIST_CLASSES.aboutSection}>
          <h3 style={{ background: tokens.accent, color: BRUTALIST_COLORS.white }} className={BRUTALIST_CLASSES.aboutTitle}>
            {BRUTALIST_COPY.about}
          </h3>
          {data.about?.bio ? (
            <p className={BRUTALIST_CLASSES.aboutText} style={{ color: tokens.fg }}>
              <span className={BRUTALIST_CLASSES.dropCap} style={{ color: tokens.accent }}>
                {data.about.bio.charAt(0)}
              </span>
              {data.about.bio.substring(1)}
            </p>
          ) : <Placeholder label={BRUTALIST_COPY.about} tokens={tokens} />}
        </section>
      )}

      {((data.skills?.length ?? 0) > 0 || isPreview) && (
        <section style={{ borderBottom: tokens.border }} className={BRUTALIST_CLASSES.aboutSection}>
          <h3 style={{ color: tokens.fg }} className={BRUTALIST_CLASSES.sectionTitle}>{BRUTALIST_COPY.skills}</h3>
          {(data.skills?.length ?? 0) > 0 ? (
            <div className="flex flex-col gap-4">
              {(() => {
                const grouped = (data.skills ?? []).reduce<Record<string, typeof data.skills>>((acc, skill) => {
                  const domain = skill.domain || 'Other';
                  if (!acc[domain]) acc[domain] = [];
                  acc[domain].push(skill);
                  return acc;
                }, {});
                return Object.entries(grouped).map(([domain, domainSkills]) => (
                  <div key={domain}>
                    <div style={{ color: tokens.muted, fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '6px', opacity: 0.6 }}>{domain}</div>
                    <div className="flex flex-wrap gap-2">
                      {domainSkills.map((skill, index) => <Tag key={index} tokens={tokens}>{skill.name}</Tag>)}
                    </div>
                  </div>
                ));
              })()}
            </div>
          ) : <Placeholder label={BRUTALIST_COPY.skills} tokens={tokens} />}
        </section>
      )}

      {(data.contact || data.resume || isPreview) && (
        <section className="mt-auto hidden md:block">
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
    </aside>
  );
});
