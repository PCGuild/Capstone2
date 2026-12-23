import { useEffect, useMemo, useState } from 'react';
import DarkModeContext from './darkModeContext.jsx';

const STORAGE_KEY = 'pcguild-theme';

function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) return 'dark';

  try {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY);
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
  } catch {
    // Use the system preference when browser storage is unavailable.
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function DarkModeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const isDark = theme === 'dark';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme remains active for this session even when storage is unavailable.
    }
  }, [isDark, theme]);

  const value = useMemo(() => ({
    theme,
    isDark,
    toggleTheme: () => setTheme((current) => current === 'dark' ? 'light' : 'dark'),
  }), [theme, isDark]);

  return <DarkModeContext.Provider value={value}>{children}</DarkModeContext.Provider>;
}
