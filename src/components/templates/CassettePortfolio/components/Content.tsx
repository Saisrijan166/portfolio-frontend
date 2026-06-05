import React from 'react';
import { CC } from '../constants';
import type { CassetteDataProps } from '../types';
import { AboutSection }          from './AboutSection';
import { ExperienceSection }     from './ExperienceSection';
import { EducationSection }      from './EducationSection';
import { SkillsSection }         from './SkillsSection';
import { CertificationsSection } from './CertificationsSection';
import { ProjectsSection }       from './ProjectsSection';
import { ContactSection }        from './ContactSection';

export const Content = React.memo(function Content(
  props: CassetteDataProps & { theme: 'light' | 'dark' }
) {
  return (
    <main className={CC.main}>
      <AboutSection          {...props} />
      <ExperienceSection     {...props} />
      <EducationSection      {...props} />
      <SkillsSection         {...props} />
      <CertificationsSection {...props} />
      <ProjectsSection       {...props} />
      <ContactSection        {...props} />
    </main>
  );
});
