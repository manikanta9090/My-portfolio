export const THEMES = ['midnight', 'amber', 'crimson', 'rust'] as const;

export type ThemeName = (typeof THEMES)[number];

export const DEFAULT_THEME: ThemeName = 'midnight';

export const THEME_LABELS: Record<ThemeName, string> = {
  midnight: 'Midnight',
  amber: 'Amber',
  crimson: 'Crimson',
  rust: 'Rust',
};

export const THEME_SHORT_LABELS: Record<ThemeName, string> = {
  midnight: 'MID',
  amber: 'AMB',
  crimson: 'CRM',
  rust: 'RST',
};

export function isThemeName(value: string | null | undefined): value is ThemeName {
  return Boolean(value && THEMES.includes(value as ThemeName));
}
