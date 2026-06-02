import React from 'react';
import { SPATIAL_CLASSES, SPATIAL_COPY, SPATIAL_ICONS } from '../constants';
import type { SpatialDataProps } from '../types';

export const Header = React.memo(function Header({ data, tokens }: SpatialDataProps) {
  return (
    <header className={SPATIAL_CLASSES.header}>
      <div className={SPATIAL_CLASSES.headerInner}>
        {data.identity.image && (
          <img src={data.identity.image} alt={data.identity.name || ''} className={SPATIAL_CLASSES.avatar} />
        )}
        <h1 className={`${SPATIAL_CLASSES.title} ${tokens.textPrimary}`}>{data.identity.name}</h1>
        <h2 className={`${SPATIAL_CLASSES.role} ${tokens.accentText}`}>{data.identity.roleTitle}</h2>
        <div className={`${SPATIAL_CLASSES.hint} ${tokens.textTertiary}`}>
          <span>{SPATIAL_COPY.scrollHint}</span>
          <span className="animate-bounce-x inline-block">{SPATIAL_ICONS.arrow}</span>
        </div>
      </div>
    </header>
  );
});
