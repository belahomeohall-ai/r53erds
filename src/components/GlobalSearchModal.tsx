import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Language, PageRoute } from '../types/site';
import {
  performGlobalSearch,
  SEARCH_GROUP_LABELS,
  splitHighlightParts,
  type SearchResultItem,
} from '../utils/search';

interface GlobalSearchModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onSelect: (route: PageRoute, articleSlug?: string) => void;
}

const SUGGESTIONS: Record<Language, string[]> = {
  bn: ['বিনামূল্যে', 'সময়সূচি', 'শীতকালীন', 'ডেলিভারি', 'ডা. তওসীফ', '৯৯৯', 'প্রেসক্রিপশন'],
  en: ['free', 'hours', 'winter', 'delivery', 'Tousif', '999', 'checklist'],
};

function HighlightedText({ text, query }: { text: string; query: string }) {
  const parts = splitHighlightParts(text, query);
  return (
    <>
      {parts.map((part, idx) =>
        part.match ? (
          <mark
            key={idx}
            className="bg-[#DCECE1] dark:bg-[#23533C] text-[#0B3C2B] dark:text-white rounded-sm px-0.5"
          >
            {part.text}
          </mark>
        ) : (
          <span key={idx}>{part.text}</span>
        ),
      )}
    </>
  );
}

export function GlobalSearchModal({
  open,
  lang,
  onClose,
  onSelect,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(() => performGlobalSearch(query, lang), [query, lang]);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown' && results.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === 'ArrowUp' && results.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const picked = results[activeIndex];
        onSelect(picked.route, picked.articleSlug);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onClose, onSelect]);

  if (!open) return null;

  const grouped = results.reduce<Record<string, SearchResultItem[]>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  let flatCounter = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'bn' ? 'ওয়েবসাইটে খুঁজুন' : 'Search website'}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#DCE7E0] dark:border-[#243B30]">
          <Search className="w-5 h-5 text-[#4D5B53] dark:text-[#9CB3A6] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'সেবা, লেখা, সহায়িকা, সময়সূচি বা প্রশ্ন খুঁজুন...'
                : 'Search pages, services, articles, guides, FAQs...'
            }
            aria-label={lang === 'bn' ? 'অনুসন্ধান বাক্স' : 'Search input'}
            className="flex-1 bg-transparent text-sm sm:text-base text-[#1E2421] dark:text-white placeholder:text-[#6B7A72] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'bn' ? 'অনুসন্ধান বন্ধ করুন' : 'Close search'}
            className="p-1.5 rounded-md text-[#4D5B53] dark:text-[#A4B9AD] hover:bg-[#EFF6F2] dark:hover:bg-[#1C3328] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-4 space-y-4">
          {!query.trim() ? (
            <div className="space-y-3 py-2">
              <p className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                {lang === 'bn' ? 'জনপ্রিয় অনুসন্ধান:' : 'Suggested searches:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS[lang].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 text-xs sm:text-sm font-medium bg-[#EFF6F2] dark:bg-[#1A2F25] text-[#0E4D37] dark:text-[#B9DEC8] hover:bg-[#DCECE1] dark:hover:bg-[#234032] rounded-md cursor-pointer transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#607067] dark:text-[#8DA598] pt-2">
                {lang === 'bn'
                  ? 'তীর চিহ্ন (↑/↓) দিয়ে নির্বাচন ও Enter চেপে খুলতে পারেন।'
                  : 'Use ↑/↓ keys to navigate and Enter to open a result.'}
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-medium text-[#1E2421] dark:text-white">
                {lang === 'bn'
                  ? 'কোনো ফলাফল পাওয়া যায়নি'
                  : 'No matching results found'}
              </p>
              <p className="text-xs text-[#4D5B53] dark:text-[#A4B9AD]">
                {lang === 'bn'
                  ? 'অন্য কোনো শব্দ বা বাংলা/ইংরেজি কীওয়ার্ড দিয়ে চেষ্টা করুন।'
                  : 'Try another keyword in English or Bengali.'}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {Object.entries(grouped).map(([groupKey, items]) => (
                <div key={groupKey} className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#1F7A56] dark:text-[#86CFA7] px-2">
                    {
                      SEARCH_GROUP_LABELS[groupKey as keyof typeof SEARCH_GROUP_LABELS][
                        lang
                      ]
                    }
                  </p>
                  <div className="space-y-1">
                    {items.map((item) => {
                      flatCounter += 1;
                      const currentIdx = flatCounter;
                      const isActive = currentIdx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(currentIdx)}
                          onClick={() => {
                            onSelect(item.route, item.articleSlug);
                            onClose();
                          }}
                          className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#EFF6F2] dark:bg-[#1B3529]'
                              : 'hover:bg-[#F7FAF8] dark:hover:bg-[#172820]'
                          }`}
                        >
                          <p className="text-sm font-semibold text-[#1E2421] dark:text-[#F0F6F2]">
                            <HighlightedText text={item.title} query={query} />
                          </p>
                          <p className="text-xs text-[#4D5B53] dark:text-[#A9BEB2] line-clamp-2 mt-0.5">
                            <HighlightedText text={item.snippet} query={query} />
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
