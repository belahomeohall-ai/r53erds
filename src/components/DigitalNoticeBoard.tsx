import { ArrowRight, Bell, Calendar } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ANNOUNCEMENT_CATEGORIES,
  DEMO_ANNOUNCEMENTS,
} from '../data/expansionContent';
import type { AnnouncementCategory, Language, PageRoute } from '../types/site';

interface DigitalNoticeBoardProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
  compact?: boolean;
}

export function DigitalNoticeBoard({
  lang,
  onNavigate,
  compact = true,
}: DigitalNoticeBoardProps) {
  const [category, setCategory] = useState<'all' | AnnouncementCategory>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const items = useMemo(() => {
    const filtered =
      category === 'all'
        ? DEMO_ANNOUNCEMENTS
        : DEMO_ANNOUNCEMENTS.filter((item) => item.category === category);

    const sorted = [...filtered].sort((a, b) =>
      sortOrder === 'newest'
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date),
    );

    return compact ? sorted.slice(0, 4) : sorted;
  }, [category, sortOrder, compact]);

  return (
    <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl overflow-hidden">
      <div className="px-5 py-4 bg-[#EFF6F2] dark:bg-[#172B22] border-b border-[#DCE7E0] dark:border-[#243B30] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[#0E4D37] dark:text-[#CBE3D4]">
          <Bell className="w-4 h-4 shrink-0" />
          <h3 className="text-base font-semibold">
            {lang === 'bn' ? 'ডিজিটাল নোটিশ বোর্ড' : 'Digital Notice Board'}
          </h3>
          <span className="text-xs text-[#4D5B53] dark:text-[#A4B9AD]">
            · {lang === 'bn' ? 'নমুনা তথ্য' : 'Demo Data'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))}
          className="text-xs font-medium text-[#0E4D37] dark:text-[#9FD3B6] hover:underline cursor-pointer"
        >
          {sortOrder === 'newest'
            ? lang === 'bn'
              ? 'ক্রম: নতুন আগে'
              : 'Sort: Newest first'
            : lang === 'bn'
              ? 'ক্রম: পুরোনো আগে'
              : 'Sort: Oldest first'}
        </button>
      </div>

      <div className="px-5 py-3 border-b border-[#DCE7E0] dark:border-[#243B30] flex flex-wrap items-center gap-1.5">
        {ANNOUNCEMENT_CATEGORIES.filter((c) => c.id !== 'news' || !compact).map((c) => {
          const active = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#0E4D37] text-white dark:bg-[#2E9169]'
                  : 'bg-[#F7FAF8] dark:bg-[#192A22] text-[#4D5B53] dark:text-[#B5C8BD] hover:text-[#0E4D37] dark:hover:text-white'
              }`}
            >
              {c.label[lang]}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#DCE7E0] dark:divide-[#243B30]">
        {items.length === 0 ? (
          <p className="p-6 text-sm text-[#4D5B53] dark:text-[#A4B9AD]">
            {lang === 'bn'
              ? 'এই বিভাগে কোনো নমুনা নোটিশ নেই।'
              : 'No sample notices in this category.'}
          </p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="p-5 space-y-1.5 hover:bg-[#F7FAF8] dark:hover:bg-[#162720] transition-colors">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4D5B53] dark:text-[#A4B9AD]">
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </span>
                {item.important && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0E4D37] dark:text-[#86CFA7]">
                      {lang === 'bn' ? 'গুরুত্বপূর্ণ' : 'Important'}
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm sm:text-[15px] font-semibold text-[#1E2421] dark:text-[#EEF4F0]">
                {item.title[lang]}
              </p>
              <p className="text-xs sm:text-sm text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
                {item.summary[lang]}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="px-5 py-3 bg-[#F7FAF8] dark:bg-[#15241D] border-t border-[#DCE7E0] dark:border-[#243B30] flex items-center justify-between gap-3">
        <a
          href="#/news"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('news');
          }}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0E4D37] dark:text-[#9FD3B6] hover:underline"
        >
          <span>
            {lang === 'bn'
              ? 'সব সংবাদ ও ঘোষণা পড়ুন'
              : 'View full News & Updates'}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
        <a
          href="#/calendar"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('calendar');
          }}
          className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#0E4D37] dark:hover:text-white"
        >
          {lang === 'bn' ? 'স্বাস্থ্য ক্যালেন্ডার' : 'Health Calendar'}
        </a>
      </div>
    </div>
  );
}
