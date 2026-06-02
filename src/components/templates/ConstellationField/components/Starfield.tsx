import React, { useEffect, useRef } from 'react';
import { WORLD_WIDTH, WORLD_HEIGHT } from '../constants';

interface StarfieldProps {
  theme: 'light' | 'dark';
  isPreview?: boolean;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseOpacity: number;
  speed: number;
  phase: number;
}

export const Starfield: React.FC<StarfieldProps> = React.memo(({ theme, isPreview }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (starsRef.current.length === 0) {
      const stars: Star[] = [];
      for (let i = 0; i < 200; i++) {
        stars.push({
          x: Math.random() * 100, // percentage
          y: Math.random() * 100, // percentage
          radius: 0.5 + Math.random() * 1,
          baseOpacity: 0.2 + Math.random() * 0.6,
          speed: 0.001 + Math.random() * 0.003,
          phase: Math.random() * Math.PI * 2
        });
      }
      starsRef.current = stars;
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const stars = starsRef.current;
      const isDark = theme === 'dark';

      stars.forEach(star => {
        const x = (star.x * canvas.width) / 100;
        const y = (star.y * canvas.height) / 100;
        
        let opacity = star.baseOpacity;
        if (!isPreview) {
           opacity += Math.sin(time * star.speed + star.phase) * 0.3;
           opacity = Math.max(0, Math.min(1, opacity));
        }

        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        
        if (isDark) {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        } else {
          ctx.fillStyle = `rgba(0, 0, 0, ${opacity * 0.2})`;
        }
        
        ctx.fill();
      });

      if (!isPreview) {
        animationRef.current = requestAnimationFrame(draw);
      }
    };

    if (isPreview) {
      draw(0);
    } else {
      animationRef.current = requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [theme, isPreview]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
    />
  );
});

Starfield.displayName = 'Starfield';
