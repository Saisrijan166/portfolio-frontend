import React from 'react';
import { EDITORIAL_CLASSES, EDITORIAL_COPY } from '../constants';
import type { EditorialDataProps } from '../types';
import { SectionPlaceholder } from './SectionPlaceholder';

export const CertificationsSection = React.memo(function CertificationsSection({ data, isPreview, tokens }: EditorialDataProps) {
  if (data.certifications.length === 0 && !isPreview) return null;

  return (
    <section id="certifications" className={`${EDITORIAL_CLASSES.section} ${tokens.borderCol}`}>
      <h3 className={`${EDITORIAL_CLASSES.sectionTitle} ${tokens.accent}`}>{EDITORIAL_COPY.sectionLabels.certifications}</h3>
      {data.certifications.length > 0 ? (
        <div className={EDITORIAL_CLASSES.certGrid}>
          {data.certifications.map((certification, index) => (
            <article key={index} className={`${EDITORIAL_CLASSES.certCard} ${tokens.borderCol}`}>
              <h4 className={EDITORIAL_CLASSES.certTitle}>{certification.title}</h4>
              <p className={`${EDITORIAL_CLASSES.certMeta} ${tokens.textMuted}`}>{certification.issuer} — {certification.issuedOn}</p>
            </article>
          ))}
        </div>
      ) : <SectionPlaceholder title="Certifications" desc={EDITORIAL_COPY.placeholders.certifications} tokens={tokens} />}
    </section>
  );
});
