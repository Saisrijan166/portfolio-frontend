import React from 'react';
import { SPATIAL_CLASSES } from '../constants';
import type { SpatialDataProps } from '../types';
import { Card } from './Card';

export const ExperienceCard = React.memo(function ExperienceCard({ data, isPreview, tokens }: SpatialDataProps) {
  return (
    <Card index={1} title="Experience" emoji="💼" hasData={data.experience.length > 0} tokens={tokens} isPreview={isPreview}>
      <div className="space-y-10">
        {data.experience.map((experience, index) => (
          <div key={index} className={SPATIAL_CLASSES.timelineItem}>
            {index < data.experience.length - 1 && <div className={`${SPATIAL_CLASSES.timelineLine} ${tokens.timelineLine}`} />}
            <div className={`${SPATIAL_CLASSES.timelineDot} ${tokens.timelineDot} ${tokens.timelineRing}`} />
            <span className={`${SPATIAL_CLASSES.eyebrow} mb-1.5 ${tokens.textTertiary}`}>{experience.duration}</span>
            <h4 className={`${SPATIAL_CLASSES.expTitle} ${tokens.textPrimary}`}>{experience.roleTitle}</h4>
            <h5 className={`${SPATIAL_CLASSES.expCompany} ${tokens.accentText}`}>{experience.company}</h5>
            <ul className={`${SPATIAL_CLASSES.expList} ${tokens.textSecondary}`}>
              {experience.responsibilities.map((responsibility, itemIndex) => (
                <li key={itemIndex} className="flex gap-2 text-sm leading-relaxed">
                  <span className={`mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full ${tokens.timelineDot} opacity-70`} />
                  {responsibility}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
});
