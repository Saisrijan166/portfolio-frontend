import React from 'react';
import { EDITORIAL_CLASSES, EDITORIAL_COPY } from '../constants';
import { findProfessionalLink } from '../utils/links';
import type { EditorialDataProps } from '../types';
import { SectionPlaceholder } from './SectionPlaceholder';

export const ContactSection = React.memo(function ContactSection({ data, isPreview, tokens }: EditorialDataProps) {
  if (!data.contact && !data.resume && !isPreview) return null;

  const githubUrl = findProfessionalLink(data.contact, EDITORIAL_COPY.github);
  const linkedinUrl = findProfessionalLink(data.contact, EDITORIAL_COPY.linkedin);

  return (
    <section id="contact" className={EDITORIAL_CLASSES.contactSection}>
      <h3 className={`${EDITORIAL_CLASSES.sectionTitle} ${tokens.accent}`}>{EDITORIAL_COPY.sectionLabels.contact}</h3>
      {data.contact || data.resume ? (
        <div className={EDITORIAL_CLASSES.contactGrid}>
          {data.contact && (
            <div>
              <h4 className={EDITORIAL_CLASSES.contactHeading}>{EDITORIAL_COPY.contactInfo}</h4>
              <div className="space-y-2">
                {data.contact.primaryEmail && <p className={EDITORIAL_CLASSES.contactLink}><a href={`mailto:${data.contact.primaryEmail}`} className="hover:underline">{data.contact.primaryEmail}</a></p>}
                {githubUrl && <p className={EDITORIAL_CLASSES.contactLink}><a href={githubUrl} target="_blank" rel="noreferrer" className="hover:underline">{EDITORIAL_COPY.github}</a></p>}
                {linkedinUrl && <p className={EDITORIAL_CLASSES.contactLink}><a href={linkedinUrl} target="_blank" rel="noreferrer" className="hover:underline">{EDITORIAL_COPY.linkedin}</a></p>}
              </div>
            </div>
          )}
          {data.resume && (
            <div>
              <h4 className={EDITORIAL_CLASSES.contactHeading}>{EDITORIAL_COPY.resume}</h4>
              <a href={data.resume.resumeUrl} target="_blank" rel="noreferrer" className={`${EDITORIAL_CLASSES.resumeButton} ${tokens.borderCol} hover:bg-current ${tokens.resumeHoverText}`}>
                {EDITORIAL_COPY.viewResume}
              </a>
            </div>
          )}
        </div>
      ) : <SectionPlaceholder title="Contact" desc={EDITORIAL_COPY.placeholders.contact} tokens={tokens} />}
    </section>
  );
});
