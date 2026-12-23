import { useContext } from 'react';
import { Moon, Sun } from 'lucide-react';
import DarkModeContext from '../../context/darkModeContext';

export default function DarkMode({ floating = false }) {
  const context = useContext(DarkModeContext);
  if (!context) throw new Error('DarkMode must be used inside DarkModeProvider.');
  const { isDark, toggleTheme } = context;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`${floating
        ? 'fixed bottom-5 right-5 z-50 flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-md transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-[#303946] dark:bg-[#1C222B] dark:text-[#F1F5F9] dark:hover:bg-[#273342]'
        : 'flex size-9 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-[#A1AAB8] dark:hover:bg-[#273342] dark:hover:text-[#F1F5F9]'} cursor-pointer`}
    >
      {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  );
}
