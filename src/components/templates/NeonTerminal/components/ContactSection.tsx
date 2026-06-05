import React from 'react';
import { NT, NEON_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import { findProfessionalLink } from '../utils/links';
import type { NeonDataProps } from '../types';

export const ContactSection = React.memo(function ContactSection({ data, isPreview, tokens }: NeonDataProps) {
  if (!data.contact && !data.resume && !isPreview) return null;

  const githubUrl   = findProfessionalLink(data.contact, 'github');
  const linkedinUrl = findProfessionalLink(data.contact, 'linkedin');
  const twitterUrl  = findProfessionalLink(data.contact, 'twitter');
  const websiteUrl  = findProfessionalLink(data.contact, 'website');

  const contactLinks = [
    { label: 'Email',    href: data.contact?.primaryEmail ? `mailto:${data.contact.primaryEmail}` : null, display: data.contact?.primaryEmail },
    { label: 'GitHub',   href: githubUrl,   display: 'github.com' },
    { label: 'LinkedIn', href: linkedinUrl, display: 'linkedin.com' },
    { label: 'Twitter',  href: twitterUrl,  display: 'twitter.com' },
    { label: 'Website',  href: websiteUrl,  display: 'portfolio' },
  ].filter(l => l.href);

  return (
    <section id="contact" className={NT.lastSection}>
      <SectionHeader cmd={NEON_COPY.sectionCmds.contact} index={7} tokens={tokens} />

      {(data.contact || data.resume) ? (
        <div className={NT.contactGrid}>
          {/* Contact links */}
          {contactLinks.length > 0 && (
            <div>
              <h4 className={`${NT.contactHead} ${tokens.textFaint}`}>
                # reach_me_at
              </h4>
              <div className="space-y-0">
                {contactLinks.map(({ label, href, display }) => (
                  <div key={label} className={`${NT.contactLine} ${tokens.border}`}>
                    <span className={`text-xs ${tokens.textFaint}`}>{label}</span>
                    <a
                      href={href!}
                      target={href?.startsWith('mailto') ? undefined : '_blank'}
                      rel="noreferrer"
                      className={`${NT.contactVal} text-sm ${tokens.accentDim} hover:${tokens.accent.replace('text-','')}`}
                    >
                      {display}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resume */}
          {data.resume && (
            <div>
              <h4 className={`${NT.contactHead} ${tokens.textFaint}`}>
                # download
              </h4>
              <a
                href={data.resume.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className={`${NT.resumeBtn} ${tokens.borderAccent} ${tokens.accent} hover:bg-current hover:text-black transition-all`}
              >
                <span>↓</span>
                <span>resume.pdf</span>
              </a>
              <p className={`text-[10px] uppercase tracking-widest mt-3 ${tokens.textFaint}`}>
                {NEON_COPY.prompt} open ./resume.pdf
              </p>
            </div>
          )}
        </div>
      ) : (
        <SectionPlaceholder
          cmd={NEON_COPY.sectionCmds.contact}
          desc={NEON_COPY.placeholders.contact}
          tokens={tokens}
        />
      )}
    </section>
  );
});
