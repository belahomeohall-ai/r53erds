import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageIntro } from '../components/PageIntro';
import { HEALTH_ARTICLES, HEALTH_AWARENESS_DAYS } from '../data/expansionContent';
import type { Language, PageRoute } from '../types/site';
import {
  getAwarenessDaysForMonth,
  getDaysInMonth,
  getFirstWeekdayOfMonth,
  getUpcomingAwarenessDays,
  MONTH_NAMES,
} from '../utils/calendar';
import { buildHashForRoute } from '../utils/routing';

interface CalendarPageProps {
  lang: Language;
  onNavigate: (route: PageRoute, articleSlug?: string) => void;
}

export function CalendarPage({ lang, onNavigate }: CalendarPageProps) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [monthZero, setMonthZero] = useState(now.getMonth());

  const monthOneBased = monthZero + 1;
  const daysInMonth = getDaysInMonth(year, monthZero);
  const firstWeekday = getFirstWeekdayOfMonth(year, monthZero);
  const monthEvents = useMemo(
    () => getAwarenessDaysForMonth(HEALTH_AWARENESS_DAYS, monthOneBased),
    [monthOneBased],
  );
  const upcomingEvents = useMemo(
    () => getUpcomingAwarenessDays(HEALTH_AWARENESS_DAYS, now.getMonth() + 1, now.getDate(), 4),
    [],
  );

  const eventDaysSet = useMemo(() => {
    const s = new Set<number>();
    for (const ev of monthEvents) {
      const end = ev.endDay ?? ev.day;
      for (let d = ev.day; d <= end; d += 1) {
        s.add(d);
      }
    }
    return s;
  }, [monthEvents]);

  const handlePrev = () => {
    if (monthZero === 0) {
      setMonthZero(11);
      setYear((y) => y - 1);
    } else {
      setMonthZero((m) => m - 1);
    }
  };

  const handleNext = () => {
    if (monthZero === 11) {
      setMonthZero(0);
      setYear((y) => y + 1);
    } else {
      setMonthZero((m) => m + 1);
    }
  };

  const weekdays =
    lang === 'bn'
      ? ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'স্বাস্থ্য ক্যালেন্ডার' : 'Health Calendar'}
        title={
          lang === 'bn'
            ? 'আন্তর্জাতিক স্বাস্থ্য সচেতনতা ক্যালেন্ডার'
            : 'Interactive Health Awareness Calendar'
        }
        subtitle={
          lang === 'bn'
            ? 'WHO, জাতিসংঘ, UICC ও IDF-এর যাচাইকৃত আন্তর্জাতিক স্বাস্থ্য সচেতনতা দিবসসমূহের মাসিক ক্যালেন্ডার।'
            : 'Browse verified internationally recognized health awareness days from WHO, UN, UICC, and IDF.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Monthly Grid */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
                {MONTH_NAMES[lang][monthZero]} <span className="tabular-nums">{year}</span>
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={lang === 'bn' ? 'আগের মাস' : 'Previous month'}
                  className="p-2 rounded-md border border-[#DCE7E0] dark:border-[#2C4438] text-[#1E2421] dark:text-white hover:bg-[#EFF6F2] dark:hover:bg-[#1B3328] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={lang === 'bn' ? 'পরের মাস' : 'Next month'}
                  className="p-2 rounded-md border border-[#DCE7E0] dark:border-[#2C4438] text-[#1E2421] dark:text-white hover:bg-[#EFF6F2] dark:hover:bg-[#1B3328] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
              {weekdays.map((day) => (
                <div key={day} className="py-1.5">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center tabular-nums">
              {Array.from({ length: firstWeekday }).map((_, i) => (
                <div key={`empty-${i}`} className="h-10 sm:h-11" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const hasEvent = eventDaysSet.has(dayNum);
                const isToday =
                  year === now.getFullYear() &&
                  monthZero === now.getMonth() &&
                  dayNum === now.getDate();

                return (
                  <div
                    key={dayNum}
                    className={`h-10 sm:h-11 flex flex-col items-center justify-center rounded-md text-sm font-medium ${
                      hasEvent
                        ? 'bg-[#0E4D37] text-white dark:bg-[#2E9169]'
                        : isToday
                          ? 'bg-[#EFF6F2] dark:bg-[#1D352A] text-[#0E4D37] dark:text-[#8EE0B6] border border-[#0E4D37] dark:border-[#6EA888]'
                          : 'text-[#1E2421] dark:text-[#D5E1DA] bg-[#F7FAF8] dark:bg-[#162720]'
                    }`}
                  >
                    <span>{dayNum}</span>
                  </div>
                );
              })}
            </div>

            {/* Events in Selected Month */}
            <div className="pt-4 border-t border-[#DCE7E0] dark:border-[#243B30] space-y-3">
              <h3 className="text-sm font-semibold text-[#1E2421] dark:text-white">
                {lang === 'bn'
                  ? `${MONTH_NAMES[lang][monthZero]} মাসের স্বাস্থ্য দিবস`
                  : `Observances in ${MONTH_NAMES[lang][monthZero]}`}
              </h3>
              {monthEvents.length === 0 ? (
                <p className="text-sm text-[#4D5B53] dark:text-[#A4B9AD]">
                  {lang === 'bn'
                    ? 'এই মাসে তালিকাভুক্ত কোনো আন্তর্জাতিক দিবস নেই। অন্য মাস দেখতে তীর বাটন ব্যবহার করুন।'
                    : 'No listed observances in this month. Use the arrows to explore other months.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {monthEvents.map((ev) => {
                    const relatedArticle = ev.relatedArticleSlug
                      ? HEALTH_ARTICLES.find((a) => a.slug === ev.relatedArticleSlug)
                      : undefined;
                    return (
                      <div
                        key={ev.id}
                        className="p-4 rounded-lg bg-[#EFF6F2] dark:bg-[#172C23] space-y-1.5"
                      >
                        <p className="text-xs font-semibold text-[#0E4D37] dark:text-[#8FE0B6] tabular-nums">
                          {ev.endDay ? `${ev.day}–${ev.endDay}` : ev.day}{' '}
                          {MONTH_NAMES[lang][ev.month - 1]} · {ev.organization}
                        </p>
                        <p className="text-base font-semibold text-[#1E2421] dark:text-white">
                          {ev.title[lang]}
                        </p>
                        <p className="text-sm text-[#35413B] dark:text-[#CFDCD5] leading-relaxed">
                          {ev.description[lang]}
                        </p>
                        {relatedArticle && (
                          <a
                            href={buildHashForRoute('education', relatedArticle.slug)}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate('education', relatedArticle.slug);
                            }}
                            className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#0E4D37] dark:text-[#9FD3B6] hover:underline"
                          >
                            <span>
                              {lang === 'bn'
                                ? `সম্পর্কিত লেখা: ${relatedArticle.title.bn}`
                                : `Read article: ${relatedArticle.title.en}`}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Upcoming Observances */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#F7FAF8] dark:bg-[#15241D] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#0E4D37] dark:text-[#9FD3B6]">
                <Calendar className="w-5 h-5" />
                <h2 className="text-lg font-semibold text-[#1E2421] dark:text-white">
                  {lang === 'bn' ? 'আসন্ন স্বাস্থ্য দিবস' : 'Upcoming Observances'}
                </h2>
              </div>
              <div className="divide-y divide-[#DCE7E0] dark:divide-[#243B30]">
                {upcomingEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setMonthZero(ev.month - 1)}
                    className="w-full text-left py-3.5 space-y-1 hover:opacity-80 cursor-pointer"
                  >
                    <p className="text-xs font-medium text-[#1F7A56] dark:text-[#86CFA7] tabular-nums">
                      {ev.endDay ? `${ev.day}–${ev.endDay}` : ev.day}{' '}
                      {MONTH_NAMES[lang][ev.month - 1]} · {ev.organization}
                    </p>
                    <p className="text-sm font-semibold text-[#1E2421] dark:text-white">
                      {ev.title[lang]}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#4D5B53] dark:text-[#A4B9AD] leading-relaxed">
              {lang === 'bn'
                ? 'এই ক্যালেন্ডারে কেবল WHO, জাতিসংঘ, UICC ও IDF-এর আন্তর্জাতিকভাবে স্বীকৃত দিবসগুলো অন্তর্ভুক্ত করা হয়েছে।'
                : 'This calendar includes only internationally recognized observances published by WHO, UN, UICC, and IDF.'}
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
