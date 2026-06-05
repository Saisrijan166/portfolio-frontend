import { useMemo } from 'react';
import { NEON_COPY } from '../constants';
import type { NeonSectionConfig } from '../types';
import type { PortfolioData } from '../../shared/types';

export function useNeonSections(data: PortfolioData, isPreview?: boolean): NeonSectionConfig[] {
  return useMemo<NeonSectionConfig[]>(() => {
    const sections: NeonSectionConfig[] = [
      {
        id:      'about',
        label:   NEON_COPY.sectionLabels.about,
        cmd:     NEON_COPY.sectionCmds.about,
        hasData: !!(data.about?.bio || data.about?.summary),
      },
      {
        id:      'experience',
        label:   NEON_COPY.sectionLabels.experience,
        cmd:     NEON_COPY.sectionCmds.experience,
        hasData: (data.experience?.length ?? 0) > 0,
      },
      {
        id:      'education',
        label:   NEON_COPY.sectionLabels.education,
        cmd:     NEON_COPY.sectionCmds.education,
        hasData: (data.education?.length ?? 0) > 0,
      },
      {
        id:      'skills',
        label:   NEON_COPY.sectionLabels.skills,
        cmd:     NEON_COPY.sectionCmds.skills,
        hasData: (data.skills?.length ?? 0) > 0,
      },
      {
        id:      'certifications',
        label:   NEON_COPY.sectionLabels.certifications,
        cmd:     NEON_COPY.sectionCmds.certifications,
        hasData: (data.certifications?.length ?? 0) > 0,
      },
      {
        id:      'projects',
        label:   NEON_COPY.sectionLabels.projects,
        cmd:     NEON_COPY.sectionCmds.projects,
        hasData: (data.projects?.length ?? 0) > 0,
      },
      {
        id:      'contact',
        label:   NEON_COPY.sectionLabels.contact,
        cmd:     NEON_COPY.sectionCmds.contact,
        hasData: !!(data.contact || data.resume),
      },
    ];

    return sections.filter(s => s.hasData || isPreview);
  }, [data, isPreview]);
}
