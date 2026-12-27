import { createContext } from 'react';
import type { Theme } from '../types/theme.ts';

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  sweepCount: number;
}

// Kept in its own module so ThemeProvider.tsx exports only a component (clean Vite Fast Refresh).
export const ThemeContext = createContext<ThemeContextValue | null>(null);
