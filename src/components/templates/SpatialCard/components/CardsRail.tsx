import React from 'react';
import { SPATIAL_CLASSES } from '../constants';
import type { CardsRailProps } from '../types';
import { AboutCard } from './AboutCard';
import { ExperienceCard } from './ExperienceCard';
import { EducationCard } from './EducationCard';
import { SkillsCertsCard } from './SkillsCertsCard';
import { ProjectsCard } from './ProjectsCard';
import { ContactCard } from './ContactCard';

export const CardsRail = React.memo(function CardsRail(props: CardsRailProps) {
  return (
    <main ref={props.scrollRef} className={SPATIAL_CLASSES.rail} style={{ scrollbarWidth: 'none' }}>
      <div className={SPATIAL_CLASSES.railInner}>
        <AboutCard {...props} />
        <ExperienceCard {...props} />
        <EducationCard {...props} />
        <SkillsCertsCard {...props} />
        <ProjectsCard {...props} />
        <ContactCard {...props} />
      </div>
    </main>
  );
});
