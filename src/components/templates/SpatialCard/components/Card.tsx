import React from 'react';
import { SPATIAL_CLASSES, SPATIAL_COPY } from '../constants';
import type { CardProps } from '../types';

export const Card = React.memo(function Card({ index, title, emoji, hasData, children, tokens, isPreview }: CardProps) {
  if (!hasData && !isPreview) return null;

  return (
    <div className={`${SPATIAL_CLASSES.card} ${tokens.cardBorder} ${tokens.cardBg}`}>
      <div className={`${SPATIAL_CLASSES.cardHeader} ${tokens.divider}`}>
        <div className={SPATIAL_CLASSES.cardHeaderInner}>
          <span className={`${SPATIAL_CLASSES.cardNumber} ${tokens.accentBg} ${tokens.accentText} ${tokens.accentBorder}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className={`${SPATIAL_CLASSES.cardEmoji} ${tokens.textTertiary}`}>{emoji}</span>
          <h3 className={`${SPATIAL_CLASSES.cardTitle} ${tokens.accentText}`}>{title}</h3>
        </div>
      </div>

      <div className={`${SPATIAL_CLASSES.cardBody} ${tokens.textPrimary}`}>
        {hasData ? children : (
          <div className={`${SPATIAL_CLASSES.cardPlaceholder} ${tokens.cardBorder}`}>
            <p className={`italic text-sm ${tokens.textSecondary}`}>
              {SPATIAL_COPY.noDataPrefix} {title.toLowerCase()} {SPATIAL_COPY.noDataSuffix}
            </p>
          </div>
        )}
      </div>
    </div>
  );
});
