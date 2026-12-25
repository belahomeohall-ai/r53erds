import type { AccessibilityPreferences, ThemeMode } from '../types/site';

export const ACCESSIBILITY_STORAGE_KEY = 'bela-homeo-a11y';
export const RECENT_ARTICLES_STORAGE_KEY = 'bela-homeo-recent-articles';

export const MIN_FONT_SCALE = 87.5;
export const MAX_FONT_SCALE = 125;
export const FONT_SCALE_STEP = 12.5;

export const DEFAULT_PREFERENCES: AccessibilityPreferences = {
  themeMode: 'light',
  fontScale: 100,
  highContrast: false,
  reduceMotion: false,
  easyReading: false,
};

export function clampFontScale(value: number): number {
  if (!Number.isFinite(value)) return 100;
  return Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, value));
}

export function resolveEffectiveDarkMode(
  mode: ThemeMode,
  prefersDark: boolean,
): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return prefersDark;
}

export function sanitizePreferences(raw: unknown): AccessibilityPreferences {
  if (!raw || typeof raw !== 'object') return DEFAULT_PREFERENCES;
  const candidate = raw as Partial<AccessibilityPreferences>;
  const themeMode: ThemeMode =
    candidate.themeMode === 'dark' ||
    candidate.themeMode === 'light' ||
    candidate.themeMode === 'system'
      ? candidate.themeMode
      : 'light';

  return {
    themeMode,
    fontScale: clampFontScale(
      typeof candidate.fontScale === 'number' ? candidate.fontScale : 100,
    ),
    highContrast: Boolean(candidate.highContrast),
    reduceMotion: Boolean(candidate.reduceMotion),
    easyReading: Boolean(candidate.easyReading),
  };
}

export function pushRecentArticleSlug(
  existing: string[],
  slug: string,
  maxItems = 4,
): string[] {
  const filtered = existing.filter((item) => item && item !== slug);
  return [slug, ...filtered].slice(0, maxItems);
}
