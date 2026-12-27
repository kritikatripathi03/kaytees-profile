import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Theme } from '../types/theme.ts';
import { ThemeContext } from './themeContextObject.ts';

const STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'night' || saved === 'sunset') {
      return saved;
    }
  } catch {
    // Ignore storage errors (e.g., privacy mode blocking localStorage)
  }
  return 'sunset';
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  // Incremented only on user clicks so the horizon sweep never fires on initial load.
  const [sweepCount, setSweepCount] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === 'sunset' ? 'night' : 'sunset'));
    setSweepCount((count) => count + 1);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, sweepCount }}>
      {children}
    </ThemeContext.Provider>
  );
}
