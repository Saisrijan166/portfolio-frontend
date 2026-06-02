import { useEffect, useRef, useState, useCallback } from 'react';
import { clamp, lerp } from '../utils/math';
import { LOOP_POINT, SECTION_Z_POSITIONS } from '../constants';

interface ScrollOptions {
  isPreview?: boolean;
}

export const useWormholeScroll = ({ isPreview }: ScrollOptions) => {
  const targetDepth = useRef(isPreview ? -600 : 0);
  const currentDepth = useRef(isPreview ? -600 : 0);
  const [activeSectionId, setActiveSectionId] = useState<string>('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const sceneRef = useRef<HTMLDivElement>(null);
  const rafId = useRef<number | null>(null);
  const lastTouchY = useRef<number | null>(null);

  const determineActiveSection = useCallback((depth: number) => {
    let closestSection = SECTION_Z_POSITIONS[0];
    let minDistance = Infinity;

    for (const section of SECTION_Z_POSITIONS) {
      // The condition is that gateZ >= scrollDepth - 400
      if (section.z >= depth - 400) {
        const dist = Math.abs(section.z - depth);
        if (dist < minDistance) {
          minDistance = dist;
          closestSection = section;
        }
      }
    }
    
    return closestSection.id;
  }, []);

  const updateHUD = useCallback((depth: number) => {
    const newSectionId = determineActiveSection(depth);
    setActiveSectionId((prev) => {
      if (prev !== newSectionId) return newSectionId;
      return prev;
    });

    const progress = Math.max(0, Math.min(1, Math.abs(depth) / Math.abs(SECTION_Z_POSITIONS[SECTION_Z_POSITIONS.length - 1].z)));
    setScrollProgress(progress);
  }, [determineActiveSection]);

  const loopDepth = useCallback((depth: number) => {
    if (depth < -LOOP_POINT) {
      return depth + LOOP_POINT;
    }
    return depth;
  }, []);

  useEffect(() => {
    if (isPreview) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      let delta = e.deltaY * 0.8;
      let nextTarget = targetDepth.current - delta;
      nextTarget = clamp(nextTarget, -LOOP_POINT * 2, 200); // Allow some negative buffer before loop
      targetDepth.current = nextTarget;
    };

    const handleTouchStart = (e: TouchEvent) => {
      lastTouchY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (lastTouchY.current === null) return;
      e.preventDefault();
      const currentY = e.touches[0].clientY;
      const deltaY = lastTouchY.current - currentY;
      lastTouchY.current = currentY;

      let nextTarget = targetDepth.current - (deltaY * 1.2);
      nextTarget = clamp(nextTarget, -LOOP_POINT * 2, 200);
      targetDepth.current = nextTarget;
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isPreview]);

  useEffect(() => {
    if (isPreview) return;

    const animate = () => {
      currentDepth.current = lerp(currentDepth.current, targetDepth.current, 0.1);
      
      // Infinite loop check
      if (currentDepth.current < -LOOP_POINT) {
        currentDepth.current += LOOP_POINT;
        targetDepth.current += LOOP_POINT;
      }

      if (sceneRef.current) {
        sceneRef.current.style.transform = `translateZ(${-currentDepth.current}px)`;
        
        // Update panel opacities
        const panels = document.querySelectorAll('.content-panel');
        panels.forEach((p) => {
          const el = p as HTMLElement;
          const pZ = parseFloat(el.getAttribute('data-z') || '0');
          // distance from panel Z to current scene Z
          const distance = Math.abs(pZ - currentDepth.current);
          if (pZ > currentDepth.current + 50) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
          } else if (distance < 300) {
            const opacity = 1 - (distance / 300);
            el.style.opacity = opacity.toString();
            el.style.pointerEvents = 'auto';
          } else {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
          }
        });
        
        document.documentElement.style.setProperty('--scroll-depth', `${currentDepth.current}px`);
        document.documentElement.style.setProperty('--scroll-depth-num', `${currentDepth.current}`);
      }

      updateHUD(currentDepth.current);
      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isPreview, updateHUD]);

  // Method to scroll to a specific section
  const scrollToSection = useCallback((sectionId: string) => {
    const section = SECTION_Z_POSITIONS.find(s => s.id === sectionId);
    if (section) {
      targetDepth.current = section.z + 100; // slightly before the gate
    }
  }, []);

  return {
    sceneRef,
    activeSectionId,
    scrollProgress,
    scrollToSection,
    currentDepth
  };
};
