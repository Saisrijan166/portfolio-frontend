import React from 'react';
import { SPATIAL_CLASSES, SPATIAL_COPY } from '../constants';
import type { SpatialDataProps } from '../types';
import { Card } from './Card';

export const ContactCard = React.memo(function ContactCard({ data, isPreview, tokens }: SpatialDataProps) {
  return (
    <Card index={5} title="Contact" emoji="✉️" hasData={!!data.contact?.primaryEmail || (data.contact?.professionalLinks?.length ?? 0) > 0 || !!data.resume} tokens={tokens} isPreview={isPreview}>
      <div className="flex flex-col justify-center h-full gap-8">
        {data.contact?.primaryEmail && (
          <div>
            <p className={`text-xs font-semibold tracking-widest uppercase mb-2 ${tokens.textTertiary}`}>{SPATIAL_COPY.email}</p>
            <a href={`mailto:${data.contact.primaryEmail}`} className={`text-2xl md:text-3xl font-black break-all ${tokens.textPrimary} ${tokens.hoverAccentText} transition-colors`}>
              {data.contact.primaryEmail}
            </a>
          </div>
        )}
        {data.contact?.professionalLinks && data.contact.professionalLinks.length > 0 && (
          <div>
            <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${tokens.textTertiary}`}>{SPATIAL_COPY.links}</p>
            <div className="flex flex-wrap gap-3">
              {data.contact.professionalLinks.map((link, index) => (
                <a key={index} href={link.url} target="_blank" rel="noreferrer" className={`${SPATIAL_CLASSES.linkButton} ${tokens.pillBorder} ${tokens.pillBg} ${tokens.textPrimary} ${tokens.hoverAccentText}`}>
                  {link.label}
                  <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        )}
        {data.resume && (
          <a href={data.resume.resumeUrl} target="_blank" rel="noreferrer" className={`${SPATIAL_CLASSES.resumeButton} ${tokens.btnPrimary}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {SPATIAL_COPY.viewResume}
          </a>
        )}
      </div>
    </Card>
  );
});
