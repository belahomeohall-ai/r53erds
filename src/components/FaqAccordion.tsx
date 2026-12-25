import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { FaqItem, Language } from '../types/site';

interface FaqAccordionProps {
  items: FaqItem[];
  lang: Language;
  defaultOpenId?: string;
}

export function FaqAccordion({ items, lang, defaultOpenId }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="divide-y divide-[#DCE7E0] dark:divide-[#243B30] border-y border-[#DCE7E0] dark:border-[#243B30]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="bg-white dark:bg-[#0D1713]">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E4D37]"
            >
              <span className="text-base sm:text-lg font-medium text-[#1E2421] dark:text-[#EEF4F0] group-hover:text-[#0E4D37] dark:group-hover:text-[#86CFA7] transition-colors">
                {item.question[lang]}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#4D5B53] dark:text-[#9CB3A6] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#0E4D37] dark:text-[#86CFA7]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                className="pb-5 pr-8 text-[15px] leading-relaxed text-[#4D5B53] dark:text-[#B5C8BD]"
              >
                {item.answer[lang]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
