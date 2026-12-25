import assert from 'node:assert/strict';
import test from 'node:test';
import { HEALTH_AWARENESS_DAYS, PATIENT_RESOURCES } from '../data/expansionContent';
import {
  formatResourceChecklistText,
  getAwarenessDaysForMonth,
  getDaysInMonth,
  getFirstWeekdayOfMonth,
} from './calendar';
import { formatFeedbackMessage, validateFeedbackForm } from './feedback';
import {
  clampFontScale,
  pushRecentArticleSlug,
  resolveEffectiveDarkMode,
  sanitizePreferences,
} from './preferences';
import { performGlobalSearch, splitHighlightParts } from './search';

test('performGlobalSearch finds bilingual items across categories and rejects blank query', () => {
  assert.deepEqual(performGlobalSearch('', 'en'), []);
  assert.deepEqual(performGlobalSearch('   ', 'bn'), []);

  const emergencyEn = performGlobalSearch('999', 'en');
  assert.ok(emergencyEn.some((item) => item.route === 'emergency'));

  const winterBn = performGlobalSearch('শীতকালীন', 'bn');
  assert.ok(winterBn.some((item) => item.group === 'articles'));

  const deliveryEn = performGlobalSearch('delivery', 'en');
  assert.ok(deliveryEn.some((item) => item.group === 'services'));
});

test('splitHighlightParts marks matching segments safely without HTML', () => {
  const parts = splitHighlightParts('Free Consultation Services', 'consult');
  assert.equal(parts.length, 3);
  assert.equal(parts[1].match, true);
  assert.equal(parts[1].text, 'Consult');
});

test('preferences helpers clamp font scale, resolve system dark mode, and track recent slugs', () => {
  assert.equal(clampFontScale(50), 87.5);
  assert.equal(clampFontScale(200), 125);
  assert.equal(clampFontScale(Number.NaN), 100);

  assert.equal(resolveEffectiveDarkMode('dark', false), true);
  assert.equal(resolveEffectiveDarkMode('light', true), false);
  assert.equal(resolveEffectiveDarkMode('system', true), true);
  assert.equal(resolveEffectiveDarkMode('system', false), false);

  const sanitized = sanitizePreferences({
    themeMode: 'invalid',
    fontScale: 500,
    highContrast: 1,
    easyReading: false,
  });
  assert.equal(sanitized.themeMode, 'light');
  assert.equal(sanitized.fontScale, 125);
  assert.equal(sanitized.highContrast, true);
  assert.equal(sanitized.easyReading, false);

  assert.deepEqual(pushRecentArticleSlug(['a', 'b', 'c', 'd'], 'b', 4), ['b', 'a', 'c', 'd']);
  assert.deepEqual(pushRecentArticleSlug(['a', 'b', 'c', 'd'], 'e', 4), ['e', 'a', 'b', 'c']);
});

test('feedback validation and formatting work in Bengali and English', () => {
  const invalid = validateFeedbackForm(
    { category: 'general', name: '', contact: '', message: 'hi' },
    'en',
  );
  assert.ok(invalid.message);

  const valid = validateFeedbackForm(
    { category: 'suggestion', name: 'Rafi', contact: '', message: 'Add more winter care tips.' },
    'en',
  );
  assert.deepEqual(valid, {});

  const formatted = formatFeedbackMessage(
    { category: 'suggestion', name: 'Rafi', contact: '01700000000', message: 'Great resource.' },
    'en',
  );
  assert.match(formatted, /Website Feedback/);
  assert.match(formatted, /Rafi/);
});

test('calendar helpers compute month days and verified observances cleanly', () => {
  assert.equal(getDaysInMonth(2024, 1), 29); // leap year February
  assert.equal(getDaysInMonth(2025, 1), 28);
  assert.ok(getFirstWeekdayOfMonth(2026, 0) >= 0 && getFirstWeekdayOfMonth(2026, 0) <= 6);

  const aprilDays = getAwarenessDaysForMonth(HEALTH_AWARENESS_DAYS, 4); // April is month 4 (1-based)
  assert.ok(aprilDays.some((d) => d.day === 7 && d.title.en.includes('World Health Day')));

  const text = formatResourceChecklistText(
    PATIENT_RESOURCES[0],
    new Set([PATIENT_RESOURCES[0].checklist[0].id]),
    'en',
  );
  assert.ok(text.includes(PATIENT_RESOURCES[0].title.en));
  assert.ok(text.includes('[x] '));
});
