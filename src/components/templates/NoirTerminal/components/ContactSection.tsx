import React from 'react';
import type { PortfolioData } from '../../shared/types';
import { SectionHeader } from './SectionHeader';
import { ContactTile } from './ContactTile';

export function ContactSection({
  contact,
  resume,
}: {
  contact: PortfolioData['contact'];
  resume: PortfolioData['resume'];
}) {
  const extraLinks =
    contact?.professionalLinks?.filter(
      (l) => !['github', 'linkedin'].includes(l.label.toLowerCase())
    ) ?? [];

  return (
    <section className="nt-section">
      <SectionHeader label="CONTACT" />
      <div className="nt-contact-grid">
        {contact?.primaryEmail && (
          <ContactTile label="MAIL_TO" href={`mailto:${contact.primaryEmail}`} value={contact.primaryEmail} />
        )}
        {contact?.professionalLinks?.find((l) => l.label.toLowerCase() === 'github')?.url && (
          <ContactTile
            label="GITHUB"
            href={contact.professionalLinks!.find((l) => l.label.toLowerCase() === 'github')!.url}
            value="LINK_ESTABLISHED"
          />
        )}
        {contact?.professionalLinks?.find((l) => l.label.toLowerCase() === 'linkedin')?.url && (
          <ContactTile
            label="LINKEDIN"
            href={contact.professionalLinks!.find((l) => l.label.toLowerCase() === 'linkedin')!.url}
            value="LINK_ESTABLISHED"
          />
        )}
        {extraLinks.map((link, i) => (
          <ContactTile key={i} label={link.label.toUpperCase()} href={link.url} value="LINK_ESTABLISHED" />
        ))}
      </div>
      {resume && (
        <div className="nt-resume-wrap">
          <a href={resume.resumeUrl} target="_blank" rel="noreferrer" className="nt-resume-btn">
            ↓ VIEW_PAYLOAD.PDF
          </a>
        </div>
      )}
    </section>
  );
}
