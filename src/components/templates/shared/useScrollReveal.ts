import { useState, useEffect, type RefObject } from 'react';

export function useScrollReveal(ref: RefObject<HTMLElement | null>, options?: IntersectionObserverInit) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, ...options }
    );
    
    observer.observe(el);
    return () => observer.disconnect();
  }, [options, ref]);

  return isVisible;
}
