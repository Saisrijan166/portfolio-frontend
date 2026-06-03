import { useEffect, useRef, useState } from 'react';

export function usePolaroidReveal(threshold = 0.2) {
  const [revealedSet, setRevealedSet] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-id');
          if (id) {
            setRevealedSet(prev => {
              if (prev.has(id)) return prev;
              const next = new Set(prev);
              next.add(id);
              return next;
            });
            observerRef.current?.unobserve(entry.target);
          }
        }
      });
    }, { threshold });

    return () => {
      observerRef.current?.disconnect();
    };
  }, [threshold]);

  const observe = (element: HTMLElement | null) => {
    if (element && observerRef.current) {
      observerRef.current.observe(element);
    }
  };

  return { revealedSet, observe };
}
