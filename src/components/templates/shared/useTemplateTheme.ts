import { useState, useEffect, useCallback } from 'react';

const CANONICAL_THEME_KEY = 'pf_theme';

export function useTemplateTheme(storageKey: string = 'pf_theme') {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Initialize from localStorage or system preference
  useEffect(() => {
    let mounted = true;

    try {
      const legacyKeys = [
        storageKey,
        'portfolio_template_theme',
        'constellation-theme',
        'chapterbook-theme',
        'wormhole-theme',
        'orbital-theme',
        'glassmorphic-zen-theme',
      ].filter((key, index, keys) => key !== CANONICAL_THEME_KEY && keys.indexOf(key) === index);

      const saved = localStorage.getItem(CANONICAL_THEME_KEY);
      if (saved === 'light' || saved === 'dark') {
        queueMicrotask(() => {
          if (mounted) setTheme(saved);
        });
        return;
      }

      for (const legacyKey of legacyKeys) {
        const legacyValue = localStorage.getItem(legacyKey);
        const migratedValue = legacyValue === 'paper' ? 'light' : legacyValue === 'cosmos' ? 'dark' : legacyValue;
        if (migratedValue === 'light' || migratedValue === 'dark') {
          localStorage.setItem(CANONICAL_THEME_KEY, migratedValue);
          queueMicrotask(() => {
            if (mounted) setTheme(migratedValue);
          });
          return;
        }
      }
      
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        queueMicrotask(() => {
          if (mounted) setTheme('dark');
        });
      }
    } catch {
      // Ignore storage errors
    }

    return () => {
      mounted = false;
    };
  }, [storageKey]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(CANONICAL_THEME_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
