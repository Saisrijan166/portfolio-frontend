import { useState, useRef, useEffect, useCallback } from 'react';
import { OrbitalNode, Position } from '../types';
import { calculatePositions } from '../utils/orbitCalculations';
import { MAX_TRAIL_LENGTH } from '../constants';

export const useOrbitalAnimation = (
  nodes: OrbitalNode[],
  isPreview: boolean,
  isPaused: boolean
) => {
  const requestRef = useRef<number | undefined>(undefined);
  const [positions, setPositions] = useState<Record<string, Position>>({});
  const anglesRef = useRef<Record<string, number>>({});
  const trailsRef = useRef<Record<string, Position[]>>({});
  
  // Initialize angles
  useEffect(() => {
    const initialAngles: Record<string, number> = {};
    const initialTrails: Record<string, Position[]> = {};
    
    nodes.forEach(node => {
      initialAngles[node.id] = node.baseAngle;
      initialTrails[node.id] = [];
      if (node.children) {
        node.children.forEach(moon => {
          initialAngles[moon.id] = moon.baseAngle;
          initialTrails[moon.id] = [];
        });
      }
    });
    
    anglesRef.current = initialAngles;
    trailsRef.current = initialTrails;
  }, [nodes]);

  const updateFrame = useCallback(() => {
    if (typeof window === 'undefined') return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const centerX = vw / 2;
    const centerY = vh / 2;
    
    // Adjust radius multiplier for mobile as per spec
    const isMobile = vw < 640;
    const radiusMultiplier = Math.min(vw, vh) * (isMobile ? 0.7 : 1);

    // Update angles if not paused
    if (!isPaused && !isPreview) {
      nodes.forEach(node => {
        anglesRef.current[node.id] = (anglesRef.current[node.id] + node.speed) % 360;
        
        if (node.children) {
          node.children.forEach(moon => {
            anglesRef.current[moon.id] = (anglesRef.current[moon.id] + moon.speed) % 360;
          });
        }
      });
    }

    // Calculate positions
    const newPositions = calculatePositions(
      nodes,
      anglesRef.current,
      centerX,
      centerY,
      radiusMultiplier
    );

    // Update trails (only if moving)
    if (!isPaused && !isPreview) {
      nodes.forEach(node => {
        const pos = newPositions[node.id];
        if (pos) {
          const trail = trailsRef.current[node.id] || [];
          trail.push({ ...pos });
          if (trail.length > MAX_TRAIL_LENGTH) {
            trail.shift();
          }
          trailsRef.current[node.id] = trail;
        }
        
        if (node.children) {
          node.children.forEach(moon => {
            const mPos = newPositions[moon.id];
            if (mPos) {
              const mTrail = trailsRef.current[moon.id] || [];
              mTrail.push({ ...mPos });
              if (mTrail.length > Math.floor(MAX_TRAIL_LENGTH / 2)) { // Shorter trails for moons
                mTrail.shift();
              }
              trailsRef.current[moon.id] = mTrail;
            }
          });
        }
      });
    }

    setPositions(newPositions);
  }, [nodes, isPaused, isPreview]);

  // Main animation loop
  useEffect(() => {
    // Initial calculation even if paused/preview
    updateFrame();

    if (isPreview) {
      return; // No animation in preview mode
    }

    const loop = () => {
      updateFrame();
      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [updateFrame, isPreview]);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      updateFrame();
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateFrame]);

  return {
    positions,
    trailsRef: trailsRef.current
  };
};
