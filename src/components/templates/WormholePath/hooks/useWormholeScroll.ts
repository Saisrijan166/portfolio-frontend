import { useEffect, useRef, useState, useCallback } from 'react';
import { lerp } from '../utils/math';
import type { WormholeLayout } from '../types';

interface ScrollOptions {
  isPreview?: boolean;
  layout: WormholeLayout;
}

export const useWormholeScroll = ({ isPreview, layout }: ScrollOptions) => {
  const targetDepth = useRef(isPreview ? -600 : 0);
  const currentDepth = useRef(isPreview ? -600 : 0);
  const [activeSectionId, setActiveSectionId] = useState<string>('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const sceneRef = useRef<HTMLDivElement>(null);
  const rafId = useRef<number | null>(null);
  const lastTouchY = useRef<number | null>(null);

  const MAX_DEPTH = layout.maxDepth;
  const LOOP_START = 200;
  const LOOP_END = -MAX_DEPTH;
  const LOOP_RANGE = LOOP_START - LOOP_END;
  
  const determineActiveSection = useCallback((depth: number) => {
    // Use positive depth value for comparison  
    const absDepth = Math.abs(depth);
    let closestSection = layout.sections[0];
    let minDistance = Infinity;

    for (const section of layout.sections) {
      const sectionDepth = Math.abs(section.z);
      const dist = Math.abs(sectionDepth - absDepth);
      if (dist < minDistance) {
        minDistance = dist;
        closestSection = section;
      }
    }
    
    return closestSection.id;
  }, [layout.sections]);

  const updateHUD = useCallback((depth: number) => {
    const newSectionId = determineActiveSection(depth);
    setActiveSectionId((prev) => {
      if (prev !== newSectionId) return newSectionId;
      return prev;
    });

    const lastSectionZ = Math.abs(layout.sections[layout.sections.length - 1]?.z || layout.maxDepth);
    const progress = Math.max(0, Math.min(1, Math.abs(depth) / lastSectionZ));
    setScrollProgress(progress);
  }, [determineActiveSection, layout.maxDepth, layout.sections]);

  useEffect(() => {
    if (isPreview) return;

    const findScrollablePanel = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return null;
      const panel = target.closest('.content-panel') as HTMLElement | null;
      if (!panel) return null;
      return panel.scrollHeight > panel.clientHeight + 1 ? panel : null;
    };

    const canPanelScroll = (panel: HTMLElement, deltaY: number) => {
      if (deltaY < 0) return panel.scrollTop > 0;
      if (deltaY > 0) return panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1;
      return false;
    };

    const handleWheel = (e: WheelEvent) => {
      const scrollablePanel = findScrollablePanel(e.target);
      if (scrollablePanel && canPanelScroll(scrollablePanel, e.deltaY)) {
        return;
      }

      e.preventDefault();
      const delta = e.deltaY * 0.8;
      let nextTarget = targetDepth.current - delta;

      if (nextTarget < LOOP_END) {
        nextTarget += LOOP_RANGE;
        currentDepth.current += LOOP_RANGE;
      } else if (nextTarget > LOOP_START) {
        nextTarget -= LOOP_RANGE;
        currentDepth.current -= LOOP_RANGE;
      }

      targetDepth.current = nextTarget;
    };

    const handleTouchStart = (e: TouchEvent) => {
      lastTouchY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (lastTouchY.current === null) return;
      const currentY = e.touches[0].clientY;
      const deltaY = lastTouchY.current - currentY;
      lastTouchY.current = currentY;

      const scrollablePanel = findScrollablePanel(e.target);
      if (scrollablePanel && canPanelScroll(scrollablePanel, deltaY)) {
        return;
      }

      e.preventDefault();
      let nextTarget = targetDepth.current - (deltaY * 1.2);
      if (nextTarget < LOOP_END) {
        nextTarget += LOOP_RANGE;
        currentDepth.current += LOOP_RANGE;
      } else if (nextTarget > LOOP_START) {
        nextTarget -= LOOP_RANGE;
        currentDepth.current -= LOOP_RANGE;
      }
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
  }, [isPreview, LOOP_END, LOOP_RANGE, LOOP_START]);

  useEffect(() => {
    if (isPreview) return;

    const animate = () => {
      // Smooth interpolation with a higher factor for smoother feel
      currentDepth.current = lerp(currentDepth.current, targetDepth.current, 0.08);
      
      // Snap when very close to prevent jitter
      if (Math.abs(currentDepth.current - targetDepth.current) < 0.1) {
        currentDepth.current = targetDepth.current;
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
          } else if (distance < 400) {
            // Smoother fade: use a sine-based curve
            const t = distance / 400;
            const opacity = Math.cos(t * Math.PI * 0.5);
            el.style.opacity = Math.max(0, opacity).toString();
            el.style.pointerEvents = opacity > 0.3 ? 'auto' : 'none';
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
    const section = layout.sections.find(s => s.id === sectionId);
    if (section) {
      targetDepth.current = section.z + 100; // slightly before the gate
    }
  }, [layout.sections]);

  return {
    sceneRef,
    activeSectionId,
    scrollProgress,
    scrollToSection,
    currentDepth
  };
};
