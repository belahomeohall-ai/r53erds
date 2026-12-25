import { ArrowRight } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageIntro } from '../components/PageIntro';
import { FAQ_ITEMS, MEDICAL_DISCLAIMER } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

interface FaqPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function FaqPage({ lang, onNavigate }: FaqPageProps) {
  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'সাধারণ জিজ্ঞাসা' : 'FAQ'}
        title={lang === 'bn' ? 'সচরাচর জিজ্ঞাসিত প্রশ্ন' : 'Frequently Asked Questions'}
        subtitle={
          lang === 'bn'
            ? 'পরামর্শের ফি, অনলাইন যোগাযোগ, সারাদেশে ওষুধ ডেলিভারি, অবস্থান ও সময়সূচি সম্পর্কিত উত্তর।'
            : 'Clear answers about consultation fees, online communication, medicine delivery, location, and visiting hours.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-10">
        <FaqAccordion items={FAQ_ITEMS} lang={lang} defaultOpenId="first-free" />

        <div className="bg-[#EFF6F2] dark:bg-[#13251D] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#1E2421] dark:text-white">
              {lang === 'bn' ? 'আরও কোনো প্রশ্ন আছে?' : 'Have another question?'}
            </h2>
            <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD]">
              {lang === 'bn'
                ? 'ফোন, ইমেইল অথবা অনুসন্ধান ফর্মের মাধ্যমে সরাসরি যোগাযোগ করুন।'
                : 'Reach out directly via phone, email, or our consultation inquiry form.'}
            </p>
          </div>
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span>{lang === 'bn' ? 'যোগাযোগ করুন' : 'Contact Us'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="p-5 rounded-xl bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30]">
          <p className="text-xs sm:text-sm leading-relaxed text-[#4D5B53] dark:text-[#B5C8BD]">
            <span className="font-semibold text-[#1E2421] dark:text-white mr-1.5">
              {MEDICAL_DISCLAIMER.title[lang]}:
            </span>
            {MEDICAL_DISCLAIMER.body[lang]}
          </p>
        </div>
      </section>
    </div>
  );
}
