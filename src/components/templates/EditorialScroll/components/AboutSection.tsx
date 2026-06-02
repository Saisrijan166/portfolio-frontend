import React from 'react';
import { EDITORIAL_CLASSES, EDITORIAL_COPY } from '../constants';
import type { EditorialDataProps } from '../types';
import { SectionPlaceholder } from './SectionPlaceholder';

export const AboutSection = React.memo(function AboutSection({ data, isPreview, tokens }: EditorialDataProps) {
  if (!data.about?.bio && !isPreview) return null;

  return (
    <section id="about" className={`${EDITORIAL_CLASSES.section} ${tokens.borderCol}`}>
      <h3 className={`${EDITORIAL_CLASSES.aboutTitle} ${tokens.accent}`}>{EDITORIAL_COPY.sectionLabels.about}</h3>
      {data.about?.bio ? (
        <p className={EDITORIAL_CLASSES.aboutText}>{data.about.bio}</p>
      ) : <SectionPlaceholder title="About" desc={EDITORIAL_COPY.placeholders.about} tokens={tokens} />}
    </section>
  );
});
