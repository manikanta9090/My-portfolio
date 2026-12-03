'use client';

import { THEMES, THEME_LABELS, THEME_SHORT_LABELS } from '@/lib/desktop/theme';
import { useTheme } from './ThemeProvider';

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={compact ? 'mj-theme-switcher mj-theme-switcher--compact' : 'mj-theme-switcher'}
      role="group"
      aria-label="Desktop theme"
    >
      {THEMES.map((option) => (
        <button
          key={option}
          type="button"
          className={option === theme ? 'is-active' : ''}
          aria-pressed={option === theme}
          title={`${THEME_LABELS[option]} theme`}
          onClick={() => setTheme(option)}
        >
          {compact ? THEME_SHORT_LABELS[option] : THEME_LABELS[option]}
        </button>
      ))}
    </div>
  );
}
