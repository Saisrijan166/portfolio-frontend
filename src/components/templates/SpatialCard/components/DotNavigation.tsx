import React, { useCallback } from 'react';
import { SPATIAL_CLASSES } from '../constants';
import type { DotNavigationProps } from '../types';

interface DotButtonProps {
  index: number;
  isActive: boolean;
  label: string;
  onScrollTo: (index: number) => void;
  tokens: DotNavigationProps['tokens'];
}

const DotButton = React.memo(function DotButton({ index, isActive, label, onScrollTo, tokens }: DotButtonProps) {
  const handleClick = useCallback((): void => {
    onScrollTo(index);
  }, [index, onScrollTo]);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Go to ${label}`}
      className={`${SPATIAL_CLASSES.navButton} ${isActive ? `w-8 h-2 ${tokens.navDotActive}` : `w-2 h-2 ${tokens.navDot} hover:opacity-70`}`}
    />
  );
});

export const DotNavigation = React.memo(function DotNavigation({ activeIndex, onScrollTo, sections, tokens }: DotNavigationProps) {
  return (
    <nav className={SPATIAL_CLASSES.nav} aria-label="Card navigation">
      {sections.map((section, index) => (
        <DotButton
          key={index}
          index={index}
          isActive={activeIndex === index}
          label={section.title}
          onScrollTo={onScrollTo}
          tokens={tokens}
        />
      ))}
    </nav>
  );
});
