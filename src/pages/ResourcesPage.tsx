import { Check, CheckSquare, Copy, Square } from 'lucide-react';
import { useState } from 'react';
import { PageIntro } from '../components/PageIntro';
import { SharePrintBar } from '../components/SharePrintBar';
import { PATIENT_RESOURCES } from '../data/expansionContent';
import { INSTITUTION_INFO } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';
import { formatResourceChecklistText } from '../utils/calendar';

interface ResourcesPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function ResourcesPage({ lang, onNavigate }: ResourcesPageProps) {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set());
  const [copiedGuideId, setCopiedGuideId] = useState<string | null>(null);
  const [copyErrorId, setCopyErrorId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleCopyChecklist = async (guideId: string) => {
    const guide = PATIENT_RESOURCES.find((g) => g.id === guideId);
    if (!guide) return;
    const text = formatResourceChecklistText(guide, checkedIds, lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedGuideId(guideId);
      setCopyErrorId(null);
      setTimeout(() => setCopiedGuideId(null), 2400);
    } catch {
      setCopyErrorId(guideId);
    }
  };

  return (
    <div>
      <div className="print-only-header hidden">
        <p className="font-semibold text-[#0E4D37]">
          {INSTITUTION_INFO.name.bn} ({INSTITUTION_INFO.name.en})
        </p>
        <p className="text-xs text-[#4D5B53]">
          {INSTITUTION_INFO.address.shortLine[lang]} · {INSTITUTION_INFO.phoneDisplayIntl}
        </p>
      </div>

      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'রোগী সহায়িকা' : 'Patient Resources'}
        title={lang === 'bn' ? 'রোগী সহায়িকা ও প্রস্তুতি চেকলিস্ট' : 'Patient Resources Center'}
        subtitle={
          lang === 'bn'
            ? 'প্রথম সাক্ষাৎ, রিপোর্ট সাজানো, ফলোআপ, অনলাইন পরামর্শ এবং ওষুধ ব্যবহারের নিরাপত্তা নির্দেশিকা।'
            : 'Practical preparation guides and printable/copyable checklists for chamber and online visits.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl bg-[#F7FAF8] dark:bg-[#15241D] border border-[#DCE7E0] dark:border-[#243B30]">
          <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD] max-w-2xl">
            {lang === 'bn'
              ? 'গোপনীয়তা সুরক্ষায় চেকলিস্টের টিকচিহ্নগুলো আপনার ব্রাউজার বা সার্ভারে সংরক্ষণ করা হয় না। প্রয়োজনে যেকোনো তালিকা কপি বা প্রিন্ট করে নিতে পারেন।'
              : 'For privacy, checklist selections remain in memory only and are never saved to a server or browser storage. Copy or print any checklist anytime.'}
          </p>
          <SharePrintBar
            lang={lang}
            title={lang === 'bn' ? 'রোগী সহায়িকা — বেলা হোমিও হল' : 'Patient Resources — Bela Homeo Hall'}
            printLabel={lang === 'bn' ? 'সব সহায়িকা প্রিন্ট' : 'Print All Guides'}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PATIENT_RESOURCES.map((guide, idx) => (
            <article
              key={guide.id}
              className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#1F7A56] dark:text-[#86CFA7] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1E2421] dark:text-white">
                    {guide.title[lang]}
                  </h2>
                  <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
                    {guide.summary[lang]}
                  </p>
                </div>

                <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[#35413B] dark:text-[#CFDCD5]">
                  {guide.instructions[lang].map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#DCE7E0] dark:border-[#243B30] space-y-2">
                  <p className="text-xs font-semibold text-[#0E4D37] dark:text-[#9FD3B6]">
                    {lang === 'bn' ? 'প্রস্তুতি চেকলিস্ট:' : 'Preparation Checklist:'}
                  </p>
                  <div className="space-y-1.5">
                    {guide.checklist.map((item) => {
                      const checked = checkedIds.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={checked}
                          onClick={() => toggleItem(item.id)}
                          className="w-full flex items-start gap-2.5 text-left py-1.5 px-2 rounded-md hover:bg-[#F7FAF8] dark:hover:bg-[#162720] transition-colors cursor-pointer"
                        >
                          {checked ? (
                            <CheckSquare className="w-4 h-4 text-[#1F7A56] dark:text-[#7FE0AF] shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-[#6B7A72] dark:text-[#8CA397] shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-sm ${
                              checked
                                ? 'line-through text-[#607067] dark:text-[#8DA598]'
                                : 'text-[#1E2421] dark:text-[#EEF4F0]'
                            }`}
                          >
                            {item.label[lang]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="no-print flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleCopyChecklist(guide.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#172E24] hover:bg-[#DCECE1] dark:hover:bg-[#1F4032] rounded-md cursor-pointer transition-colors"
                >
                  {copiedGuideId === guide.id ? (
                    <Check className="w-4 h-4 text-[#1F7A56] dark:text-[#7FE0AF]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>
                    {copiedGuideId === guide.id
                      ? lang === 'bn'
                        ? 'চেকলিস্ট কপি হয়েছে'
                        : 'Checklist copied'
                      : lang === 'bn'
                        ? 'চেকলিস্ট কপি করুন'
                        : 'Copy Checklist'}
                  </span>
                </button>

                {copyErrorId === guide.id && (
                  <span role="alert" className="text-xs text-red-700 dark:text-red-400">
                    {lang === 'bn'
                      ? 'কপি করা যায়নি, অনুগ্রহ করে প্রিন্ট বাটন ব্যবহার করুন।'
                      : 'Copy failed; please use the Print button instead.'}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
