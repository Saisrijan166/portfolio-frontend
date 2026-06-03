import { useEffect } from 'react';

export function useInfiniteScroll(containerHeight: number, totalSets: number) {
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const setHeight = containerHeight / totalSets;
      
      if (setHeight <= 0) return;
      
      if (scrollY > (setHeight * 2)) {
        window.scrollTo({ top: scrollY - setHeight, behavior: 'instant' });
      } else if (scrollY < setHeight) {
        window.scrollTo({ top: scrollY + setHeight, behavior: 'instant' });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [containerHeight, totalSets]);
}
