import React from 'react';
import { CC, CASSETTE_COPY } from '../constants';
import { SectionHeader } from './SectionHeader';
import { SectionPlaceholder } from './SectionPlaceholder';
import type { CassetteDataProps } from '../types';

export const CertificationsSection = React.memo(function CertificationsSection({
  data, isPreview, tokens, theme,
}: CassetteDataProps & { theme: 'light' | 'dark' }) {
  const certifications = data.certifications ?? [];
  if (certifications.length === 0 && !isPreview) return null;

  const isDark = theme === 'dark';
  const cardBg = isDark
    ? 'bg-[#1f1c16] border-[#3a3020]'
    : 'bg-[#faf6ee] border-[#d8cdb8]';

  return (
    <section id="certifications" className={`${CC.section} ${tokens.border}`}>
      <SectionHeader title="CERTIFICATIONS" side="B" index={5} tokens={tokens} isDark={isDark} />

      {certifications.length > 0 ? (
        <div className={CC.certList}>
          {certifications.map((cert, i) => (
            <article key={i} className={`${CC.certCard} ${cardBg}`}>
              {/* Corner ribbon */}
              <div className={`${CC.certCorner} ${tokens.accentText} opacity-30`}>
                <span className="text-xl">✦</span>
              </div>

              <h4 className={`${CC.certTitle} ${tokens.text}`}>{cert.title}</h4>
              <p className={`${CC.certIssuer} ${tokens.accentText}`}>{cert.issuer}</p>
              {cert.issuedOn && (
                <p className={`${CC.certDate} ${tokens.textFaint}`}>
                  {cert.issuedOn}
                </p>
              )}
              {cert.issueDate && !cert.issuedOn && (
                <p className={`${CC.certDate} ${tokens.textFaint}`}>
                  {new Date(cert.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </p>
              )}
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${CC.certVerify} ${tokens.accentText}`}
                >
                  Verify credential ↗
                </a>
              )}
            </article>
          ))}
        </div>
      ) : (
        <SectionPlaceholder label={CASSETTE_COPY.placeholders.certifications} tokens={tokens} />
      )}
    </section>
  );
});
