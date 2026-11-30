'use client';
import { useThemeMode } from '@/hooks/useThemeMode';

export default function ThemeToggle() {
  const { theme, toggle } = useThemeMode();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="rounded-full border border-light-border dark:border-dark-border p-2 text-light-muted dark:text-dark-muted hover:border-brand-cyan transition-colors"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
