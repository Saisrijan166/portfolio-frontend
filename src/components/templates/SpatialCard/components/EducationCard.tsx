import React from 'react';
import { SPATIAL_CLASSES, SPATIAL_ICONS } from '../constants';
import type { SpatialDataProps } from '../types';
import { Card } from './Card';

export const EducationCard = React.memo(function EducationCard({ data, isPreview, tokens }: SpatialDataProps) {
  return (
    <Card index={2} title="Education" emoji="🎓" hasData={data.education.length > 0} tokens={tokens} isPreview={isPreview}>
      <div className="space-y-5">
        {data.education.map((education, index) => (
          <div key={index} className={`${SPATIAL_CLASSES.eduCard} ${tokens.pillBorder} ${tokens.pillBg} ${tokens.hoverCard}`}>
            <span className={`${SPATIAL_CLASSES.eyebrow} mb-2 ${tokens.textTertiary}`}>{education.duration}</span>
            <h4 className={`text-lg font-bold mb-1 ${tokens.textPrimary}`}>{education.degree || education.roleTitle}</h4>
            <h5 className={`text-sm font-medium mb-3 ${tokens.accentText}`}>{education.institute || education.company}</h5>
            {((education.scoreLabel && education.scoreValue) || education.location) && (
              <div className={`flex flex-wrap gap-3 text-xs ${tokens.textSecondary}`}>
                {education.scoreLabel && education.scoreValue && <span className={`${SPATIAL_CLASSES.tag} ${tokens.tagBg} ${tokens.tagText}`}>{education.scoreLabel}: {education.scoreValue}</span>}
                {education.location && <span className={`${SPATIAL_CLASSES.tag} ${tokens.tagBg} ${tokens.tagText}`}>{SPATIAL_ICONS.location} {education.location}</span>}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
});
