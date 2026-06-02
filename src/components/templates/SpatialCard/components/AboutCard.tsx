import React from 'react';
import { SPATIAL_CLASSES } from '../constants';
import type { SpatialDataProps } from '../types';
import { Card } from './Card';

export const AboutCard = React.memo(function AboutCard({ data, isPreview, tokens }: SpatialDataProps) {
  return (
    <Card index={0} title="About" emoji="👤" hasData={!!data.about?.bio} tokens={tokens} isPreview={isPreview}>
      <div className={SPATIAL_CLASSES.aboutBody}>
        <p className={`${SPATIAL_CLASSES.aboutText} ${tokens.textPrimary}`}>{data.about?.bio}</p>
        {data.contact?.primaryEmail && (
          <a href={`mailto:${data.contact.primaryEmail}`} className={`${SPATIAL_CLASSES.aboutEmail} ${tokens.accentBorder} ${tokens.accentBg} ${tokens.accentText}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {data.contact.primaryEmail}
          </a>
        )}
      </div>
    </Card>
  );
});
