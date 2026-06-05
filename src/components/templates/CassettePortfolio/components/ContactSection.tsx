import React from 'react';
import { CC, CASSETTE_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import { findProfessionalLink } from '../utils/links';
import type { CassetteDataProps } from '../types';

export const ContactSection = React.memo(function ContactSection({
  data, isPreview, tokens, theme,
}: CassetteDataProps & { theme: 'light' | 'dark' }) {
  if (!data.contact && !data.resume && !isPreview) return null;

  const isDark      = theme === 'dark';
  const githubUrl   = findProfessionalLink(data.contact, 'github');
  const linkedinUrl = findProfessionalLink(data.contact, 'linkedin');
  const twitterUrl  = findProfessionalLink(data.contact, 'twitter');
  const websiteUrl  = findProfessionalLink(data.contact, 'website');

  const links = [
    { label: 'Email',    href: data.contact?.primaryEmail ? `mailto:${data.contact.primaryEmail}` : null, display: data.contact?.primaryEmail },
    { label: 'GitHub',   href: githubUrl,   display: 'GitHub' },
    { label: 'LinkedIn', href: linkedinUrl, display: 'LinkedIn' },
    { label: 'Twitter',  href: twitterUrl,  display: 'Twitter' },
    { label: 'Website',  href: websiteUrl,  display: 'Website' },
  ].filter(l => l.href);

  const rowBorder = isDark ? 'border-[#2e2820]' : 'border-[#d8cdb8]';

  return (
    <section id="contact" className={CC.lastSection}>
      <SectionHeader title="CONTACT" side="B" index={7} tokens={tokens} isDark={isDark} />

      {(data.contact || data.resume) ? (
        <div className={CC.contactGrid}>
          {links.length > 0 && (
            <div className={CC.contactGroup}>
              <h4 className={`${CC.contactHead} ${tokens.textFaint}`}>
                <span>REACH OUT</span>
                <div className={`${CC.contactHeadLine} ${tokens.trackLine}`} />
              </h4>
              <div className={CC.contactLinks}>
                {links.map(({ label, href, display }) => (
                  <div key={label} className={`${CC.contactLinkRow} ${rowBorder}`}>
                    <span className={`${CC.contactLabel} ${tokens.textFaint}`}>{label}</span>
                    <a
                      href={href!}
                      target={href?.startsWith('mailto') ? undefined : '_blank'}
                      rel="noreferrer"
                      className={`${CC.contactVal} ${tokens.accentText}`}
                    >
                      {display}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.resume && (
            <div className={CC.contactGroup}>
              <h4 className={`${CC.contactHead} ${tokens.textFaint}`}>
                <span>DOWNLOAD</span>
                <div className={`${CC.contactHeadLine} ${tokens.trackLine}`} />
              </h4>
              <a
                href={data.resume.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className={`${CC.resumeBtn} ${tokens.borderStrong} ${tokens.accentText}
                  ${isDark
                    ? 'hover:bg-[#e8864a] hover:text-[#1a1410] hover:border-[#e8864a]'
                    : 'hover:bg-[#c8522a] hover:text-white hover:border-[#c8522a]'
                  }`}
              >
                <span className={CC.resumeIcon}>⏏</span>
                <span>EJECT RESUME</span>
              </a>
              <p className={`text-[10px] uppercase tracking-widest mt-3 ${tokens.textFaint}`}>
                ▶ PLAY — {data.identity?.name ?? 'Portfolio'}.pdf
              </p>
            </div>
          )}
        </div>
      ) : (
        <SectionPlaceholder label={CASSETTE_COPY.placeholders.contact} tokens={tokens} />
      )}
    </section>
  );
});
