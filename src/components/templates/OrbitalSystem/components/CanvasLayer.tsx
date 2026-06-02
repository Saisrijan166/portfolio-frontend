import React, { useEffect, useRef } from 'react';
import { OrbitalNode, Position, ThemeType } from '../types';
import { THEME_COLORS } from '../constants';

interface CanvasLayerProps {
  nodes: OrbitalNode[];
  trailsRef: Record<string, Position[]>;
  theme: ThemeType;
  isPreview: boolean;
}

export const CanvasLayer: React.FC<CanvasLayerProps> = React.memo(({
  nodes,
  trailsRef,
  theme,
  isPreview
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Array<{x: number, y: number, r: number, phase: number, speed: number}>>([]);

  // Initialize stars once
  useEffect(() => {
    if (starsRef.current.length === 0) {
      const newStars = [];
      for (let i = 0; i < 300; i++) {
        newStars.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          r: Math.random() * 1.5 + 0.5,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.05 + 0.01
        });
      }
      starsRef.current = newStars;
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      // Handle resize internally to match window
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw starfield (Cosmos only)
      if (theme === 'cosmos') {
        const time = Date.now() / 1000;
        ctx.fillStyle = '#ffffff';
        starsRef.current.forEach(star => {
          // Twinkle effect using sine wave
          const opacity = 0.3 + (Math.sin(time * star.speed * 10 + star.phase) + 1) * 0.35;
          ctx.globalAlpha = opacity;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1.0;
      }

      // Draw trails (Cosmos only, or faint in paper)
      if (!isPreview) {
        const themeConfig = THEME_COLORS[theme];
        
        const drawTrail = (node: OrbitalNode, isMoon = false) => {
          const trail = trailsRef[node.id];
          if (!trail || trail.length < 2) return;

          let colorStr = themeConfig.text; // fallback
          if (node.type === 'skill') colorStr = themeConfig.skillBorder;
          if (node.type === 'project') colorStr = themeConfig.projectBorder;
          if (node.type === 'experience') colorStr = themeConfig.expBorder;
          if (node.type === 'education') colorStr = themeConfig.eduBorder;
          if (node.type === 'certification') colorStr = themeConfig.certBorder;
          
          if (isMoon) {
            colorStr = theme === 'cosmos' ? '#ffffff' : '#000000';
          }

          // Parse hex to rgb for rgba manipulation
          let rgb = '255, 255, 255';
          if (colorStr.startsWith('#')) {
            const hex = colorStr.replace('#', '');
            if (hex.length === 6) {
              rgb = `${parseInt(hex.substring(0, 2), 16)}, ${parseInt(hex.substring(2, 4), 16)}, ${parseInt(hex.substring(4, 6), 16)}`;
            }
          } else if (colorStr.startsWith('rgba')) {
             // simplify
             rgb = colorStr;
          }

          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          
          // Draw trail segments with decreasing opacity
          for (let i = 0; i < trail.length - 1; i++) {
            const p1 = trail[i];
            const p2 = trail[i + 1];
            
            // Opacity increases towards the current position (end of array)
            const segmentOpacity = (i / trail.length) * (isMoon ? themeConfig.trailAlpha * 0.5 : themeConfig.trailAlpha);
            
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = colorStr.startsWith('rgba') ? colorStr : `rgba(${rgb}, ${segmentOpacity})`;
            ctx.lineWidth = isMoon ? 1 : 2;
            ctx.stroke();
          }
        };

        nodes.forEach(node => {
          drawTrail(node);
          if (node.children) {
            node.children.forEach(moon => drawTrail(moon, true));
          }
        });
      }

      if (!isPreview) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // If preview, render once. Otherwise start loop.
    if (isPreview) {
      render();
    } else {
      render();
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [nodes, trailsRef, theme, isPreview]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
});

CanvasLayer.displayName = 'CanvasLayer';
