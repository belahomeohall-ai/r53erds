import { AlertTriangle, PhoneCall } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { SharePrintBar } from '../components/SharePrintBar';
import { EMERGENCY_INFO } from '../data/expansionContent';
import type { Language, PageRoute } from '../types/site';

interface EmergencyPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function EmergencyPage({ lang, onNavigate }: EmergencyPageProps) {
  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'জরুরি তথ্য' : 'Emergency Info'}
        title={
          lang === 'bn'
            ? 'জরুরি চিকিৎসা তথ্য কেন্দ্র'
            : 'Emergency Information Center'
        }
        subtitle={
          lang === 'bn'
            ? 'জরুরি স্বাস্থ্যলক্ষণে কখনোই অ্যাপয়েন্টমেন্টের অপেক্ষা করবেন না। বেলা হোমিও হল কোনো জরুরি চিকিৎসা সেবা নয়।'
            : 'Never wait for an appointment during urgent symptoms. Bela Homeo Hall is not an emergency medical service.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        {/* National Emergency Callout */}
        <div className="bg-red-50 dark:bg-red-950/35 border border-red-200 dark:border-red-900 rounded-xl p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-red-800 dark:text-red-300 font-semibold">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>
                {lang === 'bn'
                  ? 'বাংলাদেশ জাতীয় জরুরি সেবা'
                  : 'Bangladesh National Emergency Service'}
              </span>
            </div>
            <p className="font-editorial text-4xl font-semibold text-red-900 dark:text-red-200 tabular-nums">
              {lang === 'bn' ? EMERGENCY_INFO.hotlineBn : EMERGENCY_INFO.hotline}
            </p>
            <p className="text-sm sm:text-base text-red-900/90 dark:text-red-200/90 leading-relaxed">
              {lang === 'bn'
                ? 'তীব্র, হঠাৎ বা জীবন-সংশয়পূর্ণ স্বাস্থ্যসমস্যার ক্ষেত্রে তাৎক্ষণিকভাবে ৯৯৯-এ কল করুন অথবা নিকটস্থ হাসপাতালের জরুরি বিভাগে যান।'
                : 'For sudden, severe, or life-threatening emergencies, dial 999 immediately or go directly to the nearest hospital emergency department.'}
            </p>
          </div>

          <a
            href={`tel:${EMERGENCY_INFO.hotline}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-red-700 hover:bg-red-800 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
          >
            <PhoneCall className="w-5 h-5" />
            <span>{lang === 'bn' ? '৯৯৯-এ কল করুন' : 'Call 999'}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-7 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
              {lang === 'bn'
                ? 'যেসব লক্ষণে তাৎক্ষণিক জরুরি চিকিৎসা প্রয়োজন'
                : 'Signs Requiring Immediate Medical Care'}
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base leading-relaxed text-[#35413B] dark:text-[#CFDCD5]">
              {EMERGENCY_INFO.warningSigns[lang].map((sign, i) => (
                <li key={i}>{sign}</li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F7FAF8] dark:bg-[#15241D] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-7 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
              {lang === 'bn'
                ? 'জরুরি পরিস্থিতিতে করণীয়'
                : 'What To Do in an Emergency'}
            </h2>
            <ol className="list-decimal pl-5 space-y-3 text-sm sm:text-base leading-relaxed text-[#35413B] dark:text-[#CFDCD5]">
              {EMERGENCY_INFO.actionSteps[lang].map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>

            <div className="pt-4 border-t border-[#DCE7E0] dark:border-[#243B30]">
              <p className="text-xs sm:text-sm text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
                {lang === 'bn'
                  ? 'হোমিওপ্যাথিক পরামর্শ কোনো জরুরি চিকিৎসার বিকল্প নয়। জরুরি অবস্থায় দেরি করলে রোগীর ঝুঁকি বাড়তে পারে।'
                  : 'Homeopathic consultation is not a substitute for emergency hospital care. Delaying emergency intervention can put lives at risk.'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <SharePrintBar
            lang={lang}
            title={lang === 'bn' ? 'জরুরি তথ্য কেন্দ্র — ৯৯৯' : 'Emergency Info Center — 999'}
          />
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="text-sm font-medium text-[#0E4D37] dark:text-[#9FD3B6] hover:underline"
          >
            {lang === 'bn'
              ? 'সাধারণ (অ-জরুরি) পরামর্শের জন্য যোগাযোগ →'
              : 'For non-urgent consultation inquiries →'}
          </a>
        </div>
      </section>
    </div>
  );
}
