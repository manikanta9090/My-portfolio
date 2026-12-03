import { isThemeName, type ThemeName } from './theme';
import type { Rect } from './types';

const RECTS_KEY = 'mj-workstation:rects:v2';
const LEGACY_RECTS_KEY = 'mj-workstation:rects:v1';
const THEME_KEY = 'mj-workstation:theme:v1';

export interface StoredRect {
  rect: Rect;
  viewportWidth: number;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isRect(value: unknown): value is Rect {
  if (!value || typeof value !== 'object') return false;
  const rect = value as Record<string, unknown>;

  return (
    isFiniteNumber(rect.x) &&
    isFiniteNumber(rect.y) &&
    isFiniteNumber(rect.w) &&
    isFiniteNumber(rect.h) &&
    rect.w > 0 &&
    rect.h > 0
  );
}

export function readStoredRects(): Record<string, StoredRect> {
  if (typeof window === 'undefined') return {};

  try {
    const raw = window.localStorage.getItem(RECTS_KEY);
    if (!raw) return {};

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    const result: Record<string, StoredRect> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') continue;
      const entry = value as Record<string, unknown>;
      if (!isRect(entry.rect)) continue;
      if (!isFiniteNumber(entry.viewportWidth) || entry.viewportWidth <= 0) continue;
      result[key] = { rect: entry.rect, viewportWidth: entry.viewportWidth };
    }

    return result;
  } catch {
    return {};
  }
}

export function writeStoredRects(rects: Record<string, StoredRect>): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(RECTS_KEY, JSON.stringify(rects));
  } catch {
    // Storage can be unavailable in private browsing or quota-limited contexts.
  }
}

export function clearStoredRects(): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.removeItem(RECTS_KEY);
    window.localStorage.removeItem(LEGACY_RECTS_KEY);
  } catch {
    // Ignore storage failures.
  }
}

export function readStoredTheme(): ThemeName | null {
  if (typeof window === 'undefined') return null;

  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return isThemeName(value) ? value : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme: ThemeName): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage failures.
  }
}
