import React from 'react';
import { NT, NEON_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { NeonDataProps } from '../types';

export const CertificationsSection = React.memo(function CertificationsSection({ data, isPreview, tokens }: NeonDataProps) {
  const certifications = data.certifications ?? [];
  if (certifications.length === 0 && !isPreview) return null;

  return (
    <section id="certifications" className={`${NT.section} ${tokens.border}`}>
      <SectionHeader cmd={NEON_COPY.sectionCmds.certifications} index={5} tokens={tokens} />

      {certifications.length > 0 ? (
        <div className={NT.certGrid}>
          {certifications.map((cert, i) => (
            <article key={i} className={`${NT.certCard} ${tokens.bgCard} ${tokens.border}`}>
              <span className={NT.certBadge} aria-hidden>✦</span>
              <h4 className={`${NT.certTitle} ${tokens.text}`}>{cert.title}</h4>
              <p className={`${NT.certIssuer} ${tokens.accentDim}`}>{cert.issuer}</p>
              {cert.issueDate && (
                <p className={`${NT.certDate} ${tokens.textFaint}`}>
                  Issued: {new Date(cert.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </p>
              )}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`text-[10px] uppercase tracking-widest underline mt-3 inline-block ${tokens.accentDim}`}
                >
                  Verify ↗
                </a>
              )}
            </article>
          ))}
        </div>
      ) : (
        <SectionPlaceholder
          cmd={NEON_COPY.sectionCmds.certifications}
          desc={NEON_COPY.placeholders.certifications}
          tokens={tokens}
        />
      )}
    </section>
  );
});
