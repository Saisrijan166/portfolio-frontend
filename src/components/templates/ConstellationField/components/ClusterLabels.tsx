import React from 'react';
import { CLUSTERS, SECTION_COLORS } from '../constants';

interface ClusterLabelsProps {
  theme: 'light' | 'dark';
  isReady: boolean;
}

export const ClusterLabels: React.FC<ClusterLabelsProps> = React.memo(({ theme, isReady }) => {
  const isDark = theme === 'dark';
  const opacity = isDark ? 0.12 : 0.16;

  const labels = [
    { name: 'Experience', pos: CLUSTERS.experience, color: SECTION_COLORS.experience },
    { name: 'Education', pos: CLUSTERS.education, color: SECTION_COLORS.education },
    { name: 'Projects', pos: CLUSTERS.projects, color: SECTION_COLORS.project },
    { name: 'Skills', pos: CLUSTERS.skills, color: SECTION_COLORS.skill },
    { name: 'Certifications', pos: CLUSTERS.certifications, color: SECTION_COLORS.cert },
    { name: 'Contact', pos: CLUSTERS.contact, color: SECTION_COLORS.contact },
  ];

  return (
    <div 
      className="absolute top-0 left-0 w-full h-full pointer-events-none transition-opacity duration-1000"
      style={{ opacity: isReady ? 1 : 0 }}
    >
      {labels.map(label => (
        <div
          key={label.name}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 user-select-none font-sans font-black"
          style={{
            left: label.pos.x,
            top: label.pos.y - 120, // offset slightly above the cluster center
            fontSize: '64px',
            color: label.color,
            opacity
          }}
        >
          {label.name}
        </div>
      ))}
    </div>
  );
});

ClusterLabels.displayName = 'ClusterLabels';
