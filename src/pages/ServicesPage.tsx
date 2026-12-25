import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { PageIntro } from '../components/PageIntro';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { INSTITUTION_INFO, MEDIA_ASSETS, SERVICES_LIST } from '../data/siteContent';
import type { Language, PageRoute, ServiceCategory } from '../types/site';

interface ServicesPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

const FILTER_OPTIONS: Array<{ id: ServiceCategory; label: { bn: string; en: string } }> = [
  { id: 'all', label: { bn: 'সব সেবা', en: 'All Services' } },
  { id: 'chamber', label: { bn: 'চেম্বার সেবা', en: 'Chamber Care' } },
  { id: 'remote', label: { bn: 'অনলাইন ও ডেলিভারি', en: 'Online & Delivery' } },
  { id: 'support', label: { bn: 'বিশেষ সহায়তা', en: 'Patient Support' } },
];

export function ServicesPage({ lang, onNavigate }: ServicesPageProps) {
  const [filter, setFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    filter === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((item) => item.category === filter);

  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'সেবাসমূহ' : 'Our Services'}
        title={
          lang === 'bn'
            ? 'আমাদের স্বাস্থ্যসেবা ও পরামর্শ সুবিধাসমূহ'
            : 'Healthcare Services & Patient Facilities'
        }
        subtitle={
          lang === 'bn'
            ? 'চেম্বারে সরাসরি পরামর্শ, ইতিহাস পর্যালোচনা, অনলাইন যোগাযোগ ও সারাদেশে ওষুধ সরবরাহ।'
            : 'In-person consultations, structured history review, online contact arrangements, and nationwide courier delivery.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div
            role="group"
            aria-label={lang === 'bn' ? 'সেবার ধরন বাছাই করুন' : 'Filter services'}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFF6F2] dark:bg-[#172B22] rounded-lg"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                    active
                      ? 'bg-white dark:bg-[#0E4D37] text-[#0E4D37] dark:text-white shadow-sm'
                      : 'text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#1E2421] dark:hover:text-white'
                  }`}
                >
                  {option.label[lang]}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-[#4D5B53] dark:text-[#A4B9AD] tabular-nums">
            {lang === 'bn'
              ? `মোট ${visibleServices.length}টি সেবা প্রদর্শিত হচ্ছে`
              : `Showing ${visibleServices.length} of ${SERVICES_LIST.length} services`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[#0E4D37] dark:text-[#86CFA7]">
                  <ServiceIcon name={service.iconName} className="w-6 h-6" />
                  <span className="text-xs font-semibold text-[#4D5B53] dark:text-[#8DA598] tabular-nums">
                    {service.index}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-[#1E2421] dark:text-white">
                  {service.title[lang]}
                </h2>
                <p className="text-base text-[#35413B] dark:text-[#C8D8CE] leading-relaxed">
                  {service.summary[lang]}
                </p>
                <p className="text-sm text-[#4D5B53] dark:text-[#A4B9AD] leading-relaxed">
                  {service.details[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl overflow-hidden">
          <div className="lg:col-span-5">
            <ResilientImage
              src={MEDIA_ASSETS.apothecaryBottles}
              alt={
                lang === 'bn'
                  ? 'হোমিওপ্যাথিক ওষুধের কাঁচের বোতল ও গ্লোবিউল ভায়াল'
                  : 'Clear glass homeopathic globule vials and amber dropper bottles'
              }
              className="w-full h-64 lg:h-full object-cover"
              fallbackLabel={INSTITUTION_INFO.name[lang]}
            />
          </div>
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E2421] dark:text-white">
              {lang === 'bn'
                ? 'সারাদেশে ওষুধ সরবরাহ ও অনলাইন যোগাযোগ'
                : 'Nationwide Delivery & Online Inquiries'}
            </h2>
            <p className="text-base text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
              {lang === 'bn'
                ? 'আপনি চাঁপাইনবাবগঞ্জের বাইরে অবস্থান করলে উপলব্ধ যোগাযোগ মাধ্যমের দ্বারা অনলাইন পরামর্শের জন্য যোগাযোগ করতে পারেন। পরামর্শের পর প্রয়োজন অনুযায়ী কুরিয়ার ও ডেলিভারি সেবার মাধ্যমে সারাদেশে ওষুধ পাঠানো হয়।'
                : 'If you live outside Chapainawabganj, reach out through our official contact channels to arrange an online consultation. Prescribed homeopathic medicines can then be dispatched nationwide via courier and delivery services.'}
            </p>
            <div className="pt-2">
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors min-h-[44px]"
              >
                <span>
                  {lang === 'bn' ? 'যোগাযোগ ও অনুসন্ধান করুন' : 'Contact & Inquire'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
