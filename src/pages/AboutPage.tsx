import { ArrowRight } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { ResilientImage } from '../components/ResilientImage';
import { ABOUT_CONTENT, INSTITUTION_INFO, MEDIA_ASSETS } from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

interface AboutPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'}
        title={
          lang === 'bn'
            ? 'বেলা হোমিও হলের পরিচয় ও উদ্দেশ্য'
            : 'About Bela Homeo Hall'
        }
        subtitle={
          lang === 'bn'
            ? '২০২৫ সালে প্রতিষ্ঠিত · চকবহরম, রামচন্দ্রপুর হাট, চাঁপাইনবাবগঞ্জ, বাংলাদেশ।'
            : 'Established in 2025 · Chakbohorom, Ramchandrapur Hat, Chapainawabganj, Bangladesh.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E2421] dark:text-white">
              {lang === 'bn' ? 'প্রাতিষ্ঠানিক পরিচিতি' : 'Institutional Introduction'}
            </h2>
            {ABOUT_CONTENT.paragraphs[lang].map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-[1.85] text-[#35413B] dark:text-[#C8D8CE] max-w-prose"
              >
                {paragraph}
              </p>
            ))}

            <dl className="pt-4 mt-6 divide-y divide-[#DCE7E0] dark:divide-[#243B30] border-y border-[#DCE7E0] dark:border-[#243B30]">
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-sm font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                  {lang === 'bn' ? 'প্রতিষ্ঠানের ধরন' : 'Institution Type'}
                </dt>
                <dd className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF4F0]">
                  {INSTITUTION_INFO.type[lang]}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-sm font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                  {lang === 'bn' ? 'প্রতিষ্ঠার বছর' : 'Established'}
                </dt>
                <dd className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF4F0] tabular-nums">
                  {INSTITUTION_INFO.established[lang]}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-sm font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                  {lang === 'bn' ? 'অবস্থান' : 'Location'}
                </dt>
                <dd className="text-sm font-semibold text-[#1E2421] dark:text-[#EEF4F0]">
                  {INSTITUTION_INFO.address.shortLine[lang]}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <ResilientImage
              src={MEDIA_ASSETS.botanicalStillLife}
              alt={
                lang === 'bn'
                  ? 'প্রাকৃতিক ভেষজ ও হোমিওপ্যাথিক প্রস্তুতির শান্ত প্রতীকী চিত্র'
                  : 'Minimalist botanical herbs and porcelain mortar representing homeopathic care'
              }
              className="w-full aspect-[3/4] object-cover rounded-xl border border-[#DCE7E0] dark:border-[#243B30]"
              fallbackLabel={INSTITUTION_INFO.name[lang]}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F7FAF8] dark:bg-[#111D18] border-y border-[#DCE7E0] dark:border-[#243B30] py-14 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
              {lang === 'bn' ? 'সেবার দর্শন' : 'Service Philosophy'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E2421] dark:text-white">
              {lang === 'bn'
                ? 'আমাদের মূল লক্ষ্য ও রোগীকেন্দ্রিক দৃষ্টিভঙ্গি'
                : 'Institutional Objectives & Patient Approach'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_CONTENT.objectives.map((obj) => (
              <div
                key={obj.index}
                className="bg-white dark:bg-[#0D1713] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-7 space-y-2.5"
              >
                <span className="text-xs font-semibold text-[#1F7A56] dark:text-[#86CFA7] tabular-nums">
                  {obj.index}
                </span>
                <h3 className="text-xl font-semibold text-[#1E2421] dark:text-white">
                  {obj.title[lang]}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4D5B53] dark:text-[#B5C8BD]">
                  {obj.description[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors min-h-[44px]"
            >
              <span>{lang === 'bn' ? 'আমাদের সেবাসমূহ দেখুন' : 'Explore Our Services'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#/doctor"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('doctor');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-white dark:bg-[#0D1713] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-md transition-colors min-h-[44px]"
            >
              <span>{lang === 'bn' ? 'আমাদের চিকিৎসক সম্পর্কে' : 'Meet Our Doctor'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
