import React from 'react';
import { SPATIAL_CLASSES, SPATIAL_COPY, SPATIAL_ICONS } from '../constants';
import type { SpatialDataProps } from '../types';
import { Card } from './Card';

export const SkillsCertsCard = React.memo(function SkillsCertsCard({ data, isPreview, tokens }: SpatialDataProps) {
  return (
    <Card index={3} title="Skills & Certs" emoji="⚡" hasData={data.skills.length > 0 || data.certifications.length > 0} tokens={tokens} isPreview={isPreview}>
      <div className="flex flex-col gap-8">
        {data.skills.length > 0 && (
          <div>
            <h4 className={`text-xs font-bold tracking-[0.16em] uppercase mb-4 ${tokens.textTertiary}`}>{SPATIAL_COPY.coreCompetencies}</h4>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span key={index} className={`${SPATIAL_CLASSES.skillTag} ${tokens.pillBorder} ${tokens.tagBg} ${tokens.tagText} ${tokens.hoverCard}`}>{skill.name}</span>
              ))}
            </div>
          </div>
        )}
        {data.certifications.length > 0 && (
          <div>
            <h4 className={`text-xs font-bold tracking-[0.16em] uppercase mb-4 ${tokens.textTertiary}`}>{SPATIAL_COPY.certifications}</h4>
            <div className="space-y-3">
              {data.certifications.map((certification, index) => (
                <div key={index} className={`${SPATIAL_CLASSES.certCard} ${tokens.pillBorder} ${tokens.pillBg} ${tokens.hoverCard}`}>
                  <div className={`${SPATIAL_CLASSES.certIcon} ${tokens.accentBg} ${tokens.accentText}`}>{SPATIAL_ICONS.medal}</div>
                  <div>
                    <h5 className={`font-semibold text-sm leading-snug mb-0.5 ${tokens.textPrimary}`}>{certification.title}</h5>
                    <p className={`text-xs ${tokens.textSecondary}`}>{certification.issuer} · {certification.issuedOn}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
});
