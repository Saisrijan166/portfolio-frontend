import { useCallback, useEffect, useRef, useState } from 'react';

interface UseSpatialScrollResult {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  activeIndex: number;
  scrollTo: (index: number) => void;
}

function getCardWidth(scrollElement: HTMLDivElement): number | null {
  const container = scrollElement.firstElementChild;
  if (!container || !container.children.length) return null;

  const card = container.children[0] as HTMLElement;
  const cardStyle = window.getComputedStyle(card);
  return card.offsetWidth + parseFloat(cardStyle.marginRight || '0');
}

export function useSpatialScroll(): UseSpatialScrollResult {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    const handleScroll = (): void => {
      const cardWidth = getCardWidth(scrollElement);
      if (!cardWidth) return;
      setActiveIndex(Math.round(scrollElement.scrollLeft / cardWidth));
    };

    scrollElement.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollElement.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = useCallback((index: number): void => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    const cardWidth = getCardWidth(scrollElement);
    if (!cardWidth) return;
    scrollElement.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
  }, []);

  return { scrollRef, activeIndex, scrollTo };
}
