import { Calendar, ChevronDown, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageIntro } from '../components/PageIntro';
import { SharePrintBar } from '../components/SharePrintBar';
import {
  ANNOUNCEMENT_CATEGORIES,
  DEMO_ANNOUNCEMENTS,
} from '../data/expansionContent';
import type { AnnouncementCategory, Language, PageRoute } from '../types/site';

interface NewsPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function NewsPage({ lang, onNavigate }: NewsPageProps) {
  const [category, setCategory] = useState<'all' | AnnouncementCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(
    DEMO_ANNOUNCEMENTS[0]?.id ?? null,
  );

  const visibleAnnouncements = useMemo(() => {
    const filtered =
      category === 'all'
        ? DEMO_ANNOUNCEMENTS
        : DEMO_ANNOUNCEMENTS.filter((item) => item.category === category);
    return [...filtered].sort((a, b) => b.date.localeCompare(a.date));
  }, [category]);

  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'সংবাদ ও ঘোষণা' : 'News & Updates'}
        title={lang === 'bn' ? 'সংবাদ ও প্রাতিষ্ঠানিক ঘোষণা' : 'News & Updates Center'}
        subtitle={
          lang === 'bn'
            ? 'গুরুত্বপূর্ণ নোটিশ, সময়সূচি আপডেট, ছুটির ঘোষণা, প্রচারণা এবং প্রাতিষ্ঠানিক খবরের কাঠামো।'
            : 'Structured hub for notices, schedule changes, holiday updates, campaigns, and institutional news.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <div className="p-5 rounded-xl bg-[#EFF6F2] dark:bg-[#172B22] border border-[#C2DEC9] dark:border-[#2B4B3C] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0E4D37] dark:text-[#86CFA7] shrink-0 mt-0.5" />
          <p className="text-sm text-[#1E2421] dark:text-[#E5F0E9] leading-relaxed">
            {lang === 'bn'
              ? 'স্বচ্ছতা নোট: নিচের সব ঘোষণা কেবল প্রদর্শনীর উদ্দেশ্যে নমুনা (ডেমো) তথ্য হিসেবে যুক্ত করা হয়েছে। এগুলো কোনো বাস্তব প্রাতিষ্ঠানিক ঘোষণা নয়। ভবিষ্যতে ব্যাকএন্ড/CMS যুক্ত করলে এখান থেকেই প্রকৃত নোটিশ প্রকাশ করা যাবে।'
              : 'Transparency Note: All entries below are clearly marked demonstration records used to preview the announcement layout. They are not real institutional announcements. A future backend/CMS can publish live updates here.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label={lang === 'bn' ? 'ঘোষণার ধরন' : 'Announcement categories'}
            className="flex flex-wrap gap-1.5"
          >
            {ANNOUNCEMENT_CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0E4D37] text-white dark:bg-[#2E9169]'
                      : 'bg-[#F7FAF8] dark:bg-[#172B22] text-[#4D5B53] dark:text-[#B5C8BD] hover:text-[#0E4D37]'
                  }`}
                >
                  {item.label[lang]}
                </button>
              );
            })}
          </div>

          <SharePrintBar
            lang={lang}
            title={lang === 'bn' ? 'সংবাদ ও ঘোষণা — বেলা হোমিও হল' : 'News & Updates — Bela Homeo Hall'}
          />
        </div>

        <div className="space-y-4">
          {visibleAnnouncements.map((item) => {
            const expanded = expandedId === item.id;
            const catLabel = ANNOUNCEMENT_CATEGORIES.find(
              (c) => c.id === item.category,
            )?.label[lang];
            return (
              <article
                key={item.id}
                className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpandedId(expanded ? null : item.id)}
                  className="w-full p-6 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-[#F7FAF8] dark:hover:bg-[#162720] transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4D5B53] dark:text-[#A4B9AD]">
                      <span className="font-medium text-[#1F7A56] dark:text-[#86CFA7]">
                        {catLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                      {item.isDemo && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0E4D37] dark:text-[#CBE3D4]">
                            {lang === 'bn' ? 'ডেমো / নমুনা' : 'Demo'}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="text-lg sm:text-xl font-semibold text-[#1E2421] dark:text-white">
                      {item.title[lang]}
                    </h2>
                    <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD]">
                      {item.summary[lang]}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#4D5B53] shrink-0 mt-1 transition-transform ${
                      expanded ? 'rotate-180 text-[#0E4D37]' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-[#DCE7E0] dark:border-[#243B30] text-sm sm:text-base leading-relaxed text-[#35413B] dark:text-[#CFDCD5]">
                    {item.body[lang]}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
