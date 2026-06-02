import { useState, useEffect, useCallback } from 'react';

export function useTemplateTheme(storageKey: string = 'portfolio_template_theme') {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Initialize from localStorage or system preference
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') {
        setTheme(saved);
        return;
      }
      
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
      }
    } catch (e) {
      // Ignore storage errors
    }
  }, [storageKey]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(storageKey, next);
      } catch (e) {
        // Ignore storage errors
      }
      return next;
    });
  }, [storageKey]);

  return { theme, toggleTheme };
}
