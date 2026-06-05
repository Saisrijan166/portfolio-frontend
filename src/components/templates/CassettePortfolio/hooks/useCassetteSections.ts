import { useMemo } from 'react';
import { CASSETTE_COPY } from '../constants';
import type { CassetteSectionConfig } from '../types';
import type { PortfolioData } from '../../shared/types';

export function useCassetteSections(
  data: PortfolioData,
  isPreview?: boolean
): CassetteSectionConfig[] {
  return useMemo<CassetteSectionConfig[]>(() => {
    const sections: CassetteSectionConfig[] = [
      {
        id:      'about',
        label:   CASSETTE_COPY.sectionLabels.about,
        side:    CASSETTE_COPY.sideMarkers.about,
        hasData: !!(data.about?.bio || data.about?.summary),
      },
      {
        id:      'experience',
        label:   CASSETTE_COPY.sectionLabels.experience,
        side:    CASSETTE_COPY.sideMarkers.experience,
        hasData: (data.experience?.length ?? 0) > 0,
      },
      {
        id:      'education',
        label:   CASSETTE_COPY.sectionLabels.education,
        side:    CASSETTE_COPY.sideMarkers.education,
        hasData: (data.education?.length ?? 0) > 0,
      },
      {
        id:      'skills',
        label:   CASSETTE_COPY.sectionLabels.skills,
        side:    CASSETTE_COPY.sideMarkers.skills,
        hasData: (data.skills?.length ?? 0) > 0,
      },
      {
        id:      'certifications',
        label:   CASSETTE_COPY.sectionLabels.certifications,
        side:    CASSETTE_COPY.sideMarkers.certifications,
        hasData: (data.certifications?.length ?? 0) > 0,
      },
      {
        id:      'projects',
        label:   CASSETTE_COPY.sectionLabels.projects,
        side:    CASSETTE_COPY.sideMarkers.projects,
        hasData: (data.projects?.length ?? 0) > 0,
      },
      {
        id:      'contact',
        label:   CASSETTE_COPY.sectionLabels.contact,
        side:    CASSETTE_COPY.sideMarkers.contact,
        hasData: !!(data.contact || data.resume),
      },
    ];

    return sections.filter(s => s.hasData || isPreview);
  }, [data, isPreview]);
}
