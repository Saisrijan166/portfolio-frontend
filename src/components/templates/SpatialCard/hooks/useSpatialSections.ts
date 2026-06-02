import { useMemo } from 'react';
import { SPATIAL_SECTIONS } from '../constants';
import type { SpatialSectionConfig } from '../types';
import type { PortfolioData } from '../../shared/types';

export function useSpatialSections(data: PortfolioData, isPreview?: boolean): SpatialSectionConfig[] {
  return useMemo<SpatialSectionConfig[]>(() => {
    const sections: SpatialSectionConfig[] = [
      { ...SPATIAL_SECTIONS[0], hasData: !!data.about?.bio },
      { ...SPATIAL_SECTIONS[1], hasData: data.experience.length > 0 },
      { ...SPATIAL_SECTIONS[2], hasData: data.education.length > 0 },
      { ...SPATIAL_SECTIONS[3], hasData: data.skills.length > 0 || data.certifications.length > 0 },
      { ...SPATIAL_SECTIONS[4], hasData: data.projects.length > 0 },
      { ...SPATIAL_SECTIONS[5], hasData: !!data.contact || !!data.resume },
    ];

    return sections.filter((section) => section.hasData || isPreview);
  }, [data, isPreview]);
}
