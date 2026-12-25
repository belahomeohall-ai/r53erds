import { ArrowRight } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { SharePrintBar } from '../components/SharePrintBar';
import { MEDICAL_DISCLAIMER, POLICY_ITEMS } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

interface PolicyPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function PolicyPage({ lang, onNavigate }: PolicyPageProps) {
  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'নীতিমালা' : 'Policy'}
        title={
          lang === 'bn'
            ? 'আমাদের পরামর্শ ও সেবার নীতিমালা'
            : 'Our Consultation & Service Policy'
        }
        subtitle={
          lang === 'bn'
            ? 'রোগীদের সঙ্গে স্বচ্ছতা, সহজলভ্যতা ও সম্মানজনক যোগাযোগ বজায় রাখাই আমাদের মূল নীতি।'
            : 'Transparency, accessibility, and respectful care guide our consultation fee structure.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-10">
        <div className="flex justify-end">
          <SharePrintBar
            lang={lang}
            title={
              lang === 'bn'
                ? 'পরামর্শ ও সেবার নীতিমালা — বেলা হোমিও হল'
                : 'Consultation & Service Policy — Bela Homeo Hall'
            }
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {POLICY_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-7 sm:p-8 space-y-3"
            >
              <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
                {item.label[lang]}
              </p>
              <h2 className="font-editorial text-3xl font-semibold text-[#0E4D37] dark:text-[#CBE3D4]">
                {item.value[lang]}
              </h2>
              <p className="text-base text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
                {item.description[lang]}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#EFF6F2] dark:bg-[#13251D] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-7 sm:p-9 space-y-4">
          <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
            {lang === 'bn'
              ? 'ওষুধের মূল্য ও আর্থিক সহায়তা সংক্রান্ত স্পষ্টতা'
              : 'Clarity on Medicine Charges & Financial Support'}
          </h2>
          <p className="text-base text-[#35413B] dark:text-[#C8D8CE] leading-relaxed max-w-3xl">
            {lang === 'bn'
              ? 'বেলা হোমিও হলে প্রথম এবং ফলোআপ পরামর্শ উভয়ই বিনামূল্যে প্রদান করা হয়। কেবল পরামর্শ অনুযায়ী প্রয়োজনীয় হোমিওপ্যাথিক ওষুধের মূল্য প্রযোজ্য। কোনো নির্দিষ্ট ছাড়ের শতকরা হার বা নির্ধারিত ওষুধের মূল্য তালিকা পূর্বঘোষিত নয়; আর্থিকভাবে অসচ্ছল রোগীদের ক্ষেত্রে মর্যাদার সঙ্গে ব্যক্তিগত বিবেচনায় বিশেষ ছাড় ও সুবিধার ব্যবস্থা করা হয়।'
              : 'Both first and follow-up consultations at Bela Homeo Hall are free. Only required homeopathic medicines carry applicable charges. No fixed discount percentage or flat medicine pricing is published in advance; support for financially disadvantaged patients is arranged respectfully on an individual basis.'}
          </p>
          <div className="no-print pt-2 flex flex-wrap gap-3">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors min-h-[44px]"
            >
              <span>
                {lang === 'bn' ? 'পরামর্শের জন্য যোগাযোগ করুন' : 'Contact for Consultation'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#/hours"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hours');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-white dark:bg-[#0D1713] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-md transition-colors min-h-[44px]"
            >
              <span>{lang === 'bn' ? 'চেম্বার সময়সূচি দেখুন' : 'View Visiting Hours'}</span>
            </a>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-8 space-y-2">
          <h2 className="text-lg font-semibold text-[#1E2421] dark:text-white">
            {MEDICAL_DISCLAIMER.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed max-w-4xl">
            {MEDICAL_DISCLAIMER.body[lang]}
          </p>
        </div>
      </section>
    </div>
  );
}
