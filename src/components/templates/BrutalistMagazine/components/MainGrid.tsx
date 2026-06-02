import React from 'react';
import { BRUTALIST_CLASSES } from '../constants';
import type { BrutalistDataProps } from '../types';
import { Sidebar } from './Sidebar';
import { ExperienceEducationPanel } from './ExperienceEducationPanel';
import { ProjectsCertificationsPanel } from './ProjectsCertificationsPanel';

export const MainGrid = React.memo(function MainGrid(props: BrutalistDataProps) {
  return (
    <main className={BRUTALIST_CLASSES.mainGrid}>
      <Sidebar {...props} />
      <div className={BRUTALIST_CLASSES.rightGrid}>
        <ExperienceEducationPanel {...props} />
        <ProjectsCertificationsPanel {...props} />
      </div>
    </main>
  );
});
