import type { HealthAwarenessDay, Language, PatientResourceGuide } from '../types/site';

export const MONTH_NAMES: Record<Language, string[]> = {
  bn: [
    'জানুয়ারি',
    'ফেব্রুয়ারি',
    'মার্চ',
    'এপ্রিল',
    'মে',
    'জুন',
    'জুলাই',
    'আগস্ট',
    'সেপ্টেম্বর',
    'অক্টোবর',
    'নভেম্বর',
    'ডিসেম্বর',
  ],
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
};

export function getDaysInMonth(year: number, monthIndexZeroBased: number): number {
  return new Date(year, monthIndexZeroBased + 1, 0).getDate();
}

export function getFirstWeekdayOfMonth(year: number, monthIndexZeroBased: number): number {
  return new Date(year, monthIndexZeroBased, 1).getDay();
}

export function getAwarenessDaysForMonth(
  days: HealthAwarenessDay[],
  monthOneBased: number,
): HealthAwarenessDay[] {
  return days
    .filter((item) => item.month === monthOneBased)
    .sort((a, b) => a.day - b.day);
}

export function getUpcomingAwarenessDays(
  days: HealthAwarenessDay[],
  currentMonthOneBased: number,
  currentDayOfMonth: number,
  limit = 4,
): HealthAwarenessDay[] {
  const scored = days.map((item) => {
    const isPast =
      item.month < currentMonthOneBased ||
      (item.month === currentMonthOneBased && (item.endDay ?? item.day) < currentDayOfMonth);
    const sortKey = (isPast ? 12 : 0) * 100 + item.month * 100 + item.day;
    return { item, sortKey };
  });

  return scored
    .sort((a, b) => a.sortKey - b.sortKey)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function formatResourceChecklistText(
  guide: PatientResourceGuide,
  checkedIds: ReadonlySet<string>,
  lang: Language,
): string {
  const header = `${guide.title[lang]} — ${lang === 'bn' ? 'বেলা হোমিও হল' : 'Bela Homeo Hall'}`;
  const items = guide.checklist.map(
    (item) => `${checkedIds.has(item.id) ? '[x]' : '[ ]'} ${item.label[lang]}`,
  );
  return [header, ...items].join('\n');
}
