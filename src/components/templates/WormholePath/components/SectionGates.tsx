import React from 'react';
import type { WormholeSectionLayout } from '../types';

interface SectionGatesProps {
  theme: string;
  sections: WormholeSectionLayout[];
}

export const SectionGates: React.FC<SectionGatesProps> = React.memo(({ theme, sections }) => {
  return (
    <>
      {sections.map((section) => {
        const isCosmos = theme === 'cosmos';
        
        return (
          <div
            key={section.id}
            className="absolute top-1/2 left-1/2 rounded-full border-[3px] box-border pointer-events-none"
            style={{
              width: '800px',
              height: '800px',
              transform: `translate(-50%, -50%) translateZ(${section.z}px)`,
              borderColor: section.color,
              boxShadow: isCosmos ? `0 0 30px ${section.color}, inset 0 0 30px ${section.color}80` : 'none',
              transformOrigin: 'center center'
            }}
          >
            <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 -mt-8 text-[13px] uppercase tracking-widest font-bold"
              style={{ color: section.color }}
            >
              {section.label}
            </div>
          </div>
        );
      })}
    </>
  );
});

SectionGates.displayName = 'SectionGates';
