import { useState, useEffect } from 'react';

export function useConstellationTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark'); // dark = cosmos, light = paper

  useEffect(() => {
    const savedTheme = localStorage.getItem('constellation-theme');
    if (savedTheme === 'paper') {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('constellation-theme', newTheme === 'light' ? 'paper' : 'cosmos');
      return newTheme;
    });
  };

  return { theme, toggleTheme };
}
