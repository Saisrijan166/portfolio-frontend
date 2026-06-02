import { useEffect, useRef } from 'react';
import { generateGaussian } from '../utils/math';
import { Particle } from '../types';

interface ParticlesOptions {
  isPreview?: boolean;
  theme: string;
}

export const useParticles = ({ isPreview, theme }: ParticlesOptions) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (isPreview || theme !== 'cosmos') {
      if (containerRef.current) containerRef.current.innerHTML = '';
      return;
    }

    const isMobile = window.innerWidth <= 768;
    const numParticles = isMobile ? 20 : 50;

    // Initialize particles
    particlesRef.current = Array.from({ length: numParticles }).map((_, i) => ({
      id: i,
      x: generateGaussian(0, 400),
      y: generateGaussian(0, 400),
      z: -Math.random() * 4800,
    }));

    // Create DOM elements once
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
      particlesRef.current.forEach(p => {
        const el = document.createElement('div');
        el.className = 'absolute bg-white rounded-full';
        el.id = `particle-${p.id}`;
        if (containerRef.current) containerRef.current.appendChild(el);
      });
    }

    const animate = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      particlesRef.current.forEach((p) => {
        p.z += 3;
        if (p.z > 200) {
          p.z = -3000 - Math.random() * 1000;
          p.x = generateGaussian(0, 400);
          p.y = generateGaussian(0, 400);
        }

        // Project 3D -> 2D
        const denominator = 800 - p.z;
        if (denominator > 0) {
          const screenX = (p.x * 800) / denominator + vw / 2;
          const screenY = (p.y * 800) / denominator + vh / 2;

          const el = document.getElementById(`particle-${p.id}`);
          if (el) {
            const opacity = p.z < -2000 ? 0.2 : 0.6;
            const height = Math.abs(p.z) / 500 * 10 + 1;
            
            el.style.transform = `translate(${screenX}px, ${screenY}px)`;
            el.style.width = '2px';
            el.style.height = `${height}px`;
            el.style.opacity = opacity.toString();
          }
        }
      });

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isPreview, theme]);

  return containerRef;
};
