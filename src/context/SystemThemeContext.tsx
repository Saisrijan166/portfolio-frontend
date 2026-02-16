// src/context/SystemThemeContext.tsx

"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { THEMES, SystemTheme } from "@/lib/themes";
import { useGlobalNotifyStore } from "@/store/useGlobalNotifyStore";

type ThemeContextType = {
  theme: SystemTheme;
  setTheme: (theme: SystemTheme) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function SystemThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<SystemTheme>("light");

  const setTheme = (nextTheme: SystemTheme) => {
    const notify = useGlobalNotifyStore.getState().show;
    const currentTheme = theme;

    if (currentTheme === nextTheme) {
      notify({
        message: `Already active`,
        type: "system",
      });
      return;
    }

    setThemeState(nextTheme);

    notify({
      message: `Theme changed to ${nextTheme.replace(/([A-Z])/g, " $1")}`,
      type: "system",
    });

    if (nextTheme === "matrix" || nextTheme === "cyber") {
      notify({
        message: "Tip: Terminal themes work best in dark environments",
        type: "tip",
        duration: 2500,
      });
    }
  };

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
