"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { THEMES, SystemTheme } from "@/lib/themes";

type ThemeContextType = {
  theme: SystemTheme;
  setTheme: (theme: SystemTheme) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function SystemThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<SystemTheme>("light");

  useEffect(() => {
    const root = document.documentElement;
    const vars = THEMES[theme];

    Object.entries(vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useSystemTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useSystemTheme must be used inside SystemThemeProvider");
  return ctx;
};
