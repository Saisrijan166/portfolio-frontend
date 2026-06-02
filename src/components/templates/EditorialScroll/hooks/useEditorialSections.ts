import { useMemo } from 'react';
import { EDITORIAL_COPY } from '../constants';
import type { EditorialSectionConfig } from '../types';
import type { PortfolioData } from '../../shared/types';

export function useEditorialSections(data: PortfolioData, isPreview?: boolean): EditorialSectionConfig[] {
  return useMemo<EditorialSectionConfig[]>(() => {
    const sections: EditorialSectionConfig[] = [
      { id: 'about', label: EDITORIAL_COPY.sectionLabels.about, hasData: !!data.about?.bio },
      { id: 'experience', label: EDITORIAL_COPY.sectionLabels.experience, hasData: data.experience.length > 0 },
      { id: 'education', label: EDITORIAL_COPY.sectionLabels.education, hasData: data.education.length > 0 },
      { id: 'skills', label: EDITORIAL_COPY.sectionLabels.skills, hasData: data.skills.length > 0 },
      { id: 'certifications', label: EDITORIAL_COPY.sectionLabels.certifications, hasData: data.certifications.length > 0 },
      { id: 'projects', label: EDITORIAL_COPY.sectionLabels.projects, hasData: data.projects.length > 0 },
      { id: 'contact', label: EDITORIAL_COPY.sectionLabels.contact, hasData: !!data.contact || !!data.resume },
    ];

    return sections.filter((section) => section.hasData || isPreview);
  }, [data, isPreview]);
}
