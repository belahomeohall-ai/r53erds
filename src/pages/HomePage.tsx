import {
  AlertTriangle,
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { DigitalNoticeBoard } from '../components/DigitalNoticeBoard';
import { DoctorMonogramCard } from '../components/DoctorMonogramCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceIcon } from '../components/ServiceIcon';
import {
  ABOUT_CONTENT,
  DOCTOR_PROFILE,
  FAQ_ITEMS,
  INSTITUTION_INFO,
  MEDIA_ASSETS,
  MEDICAL_DISCLAIMER,
  POLICY_ITEMS,
  SERVICES_LIST,
  VISITING_SCHEDULE,
} from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';
import { buildWhatsAppHref } from '../utils/inquiry';

interface HomePageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const defaultWaText =
    lang === 'bn'
      ? 'আসসালামু আলাইকুম, আমি বেলা হোমিও হলে পরামর্শের বিষয়ে জানতে চাই।'
      : 'Hello, I would like to inquire about a consultation at Bela Homeo Hall.';

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#083022] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={MEDIA_ASSETS.heroClinic}
            alt={
              lang === 'bn'
                ? 'বেলা হোমিও হলের শান্ত ও সুসংগঠিত পরামর্শ পরিবেশ'
                : 'Calm, organized homeopathic consultation and apothecary room'
            }
            className="w-full h-full object-cover object-center opacity-70"
            fallbackLabel={INSTITUTION_INFO.name[lang]}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#072B1F]/95 via-[#093A29]/75 to-[#0E4D37]/25" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium text-[#CDE0D4] tracking-wide">
              {INSTITUTION_INFO.type[lang]} ·{' '}
              <span className="tabular-nums">
                {lang === 'bn' ? 'স্থাপিত ২০২৫' : 'Est. 2025'}
              </span>
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-semibold text-white leading-[1.12] tracking-tight">
              {INSTITUTION_INFO.name[lang]}
            </h1>

            <p className="text-xl sm:text-2xl font-medium text-[#DCECE1] leading-snug">
              {lang === 'bn'
                ? '“আন্তরিক পরামর্শ, সুসংগঠিত সেবা”'
                : '“Sincere Consultation, Organized Care”'}
            </p>

            <p className="text-base sm:text-lg text-[#E6F1EA] leading-relaxed max-w-xl">
              {lang === 'bn'
                ? 'চাঁপাইনবাবগঞ্জ জেলার চকবহরম, রামচন্দ্রপুর হাটে অবস্থিত একটি সুসংগঠিত হোমিওপ্যাথিক স্বাস্থ্যসেবা ও পরামর্শকেন্দ্র। দূরত্ব, সময় বা আর্থিক সীমাবদ্ধতার কথা বিবেচনায় রেখে সরাসরি ও অনলাইন পরামর্শের ব্যবস্থা রয়েছে।'
                : 'An organized homeopathic healthcare and consultation centre in Chakbohorom, Ramchandrapur Hat, Chapainawabganj, Bangladesh — offering both in-person and online consultation support.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#/appointment"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('appointment');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium text-[#083022] bg-white hover:bg-[#EFF6F2] rounded-md transition-colors min-h-[46px] whitespace-nowrap"
              >
                <span>
                  {lang === 'bn'
                    ? 'অনলাইন অ্যাপয়েন্টমেন্ট নিন'
                    : 'Online Appointment'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium text-white border border-white/40 hover:bg-white/10 rounded-md transition-colors min-h-[46px] whitespace-nowrap"
              >
                <span>
                  {lang === 'bn' ? 'আমাদের সম্পর্কে জানুন' : 'About Our Institution'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Utility Ribbon */}
      <section className="bg-[#EFF6F2] dark:bg-[#13221B] border-b border-[#DCE7E0] dark:border-[#243B30]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
              {lang === 'bn' ? 'প্রথম ও ফলোআপ পরামর্শ' : 'First & Follow-up'}
            </span>
            <span className="text-base font-semibold text-[#0E4D37] dark:text-[#86CFA7]">
              {lang === 'bn' ? 'বিনামূল্যে পরামর্শ' : 'Free Consultation'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
              {lang === 'bn' ? 'রবিবার – বৃহস্পতিবার' : 'Sunday – Thursday'}
            </span>
            <span className="text-base font-semibold text-[#1E2421] dark:text-[#EEF4F0] tabular-nums">
              {lang === 'bn' ? 'বিকেল ৪টা – রাত ১০টা' : '4:00 PM – 10:00 PM'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
              {lang === 'bn' ? 'শুক্রবার – শনিবার' : 'Friday – Saturday'}
            </span>
            <span className="text-base font-semibold text-[#1E2421] dark:text-[#EEF4F0] tabular-nums">
              {lang === 'bn' ? 'সকাল ৭টা–১২টা · ৪টা–১০টা' : '7 AM–12 PM · 4–10 PM'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
              {lang === 'bn' ? 'সরাসরি যোগাযোগ' : 'Official Phone'}
            </span>
            <a
              href={INSTITUTION_INFO.phoneHref}
              className="text-base font-semibold text-[#0E4D37] dark:text-[#86CFA7] hover:underline tabular-nums w-fit"
            >
              {INSTITUTION_INFO.phoneDisplayIntl}
            </a>
          </div>
        </div>
      </section>

      {/* Institution Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
              {lang === 'bn' ? 'প্রতিষ্ঠানের পরিচিতি' : 'Institution Overview'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1E2421] dark:text-white tracking-tight">
              {lang === 'bn'
                ? 'রোগীকেন্দ্রিক, সুসংগঠিত ও সহজলভ্য হোমিওপ্যাথিক পরামর্শসেবা'
                : 'Organized, Accessible, Patient-Focused Homeopathic Care'}
            </h2>
            <p className="text-base leading-relaxed text-[#4D5B53] dark:text-[#B5C8BD] max-w-2xl">
              {ABOUT_CONTENT.paragraphs[lang][0]}
            </p>
            <p className="text-base leading-relaxed text-[#4D5B53] dark:text-[#B5C8BD] max-w-2xl">
              {ABOUT_CONTENT.paragraphs[lang][1]}
            </p>
            <div className="pt-2">
              <a
                href="#/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E4D37] dark:text-[#86CFA7] hover:underline transition-colors"
              >
                <span>
                  {lang === 'bn'
                    ? 'বিস্তারিত পরিচিতি পড়ুন'
                    : 'Read full institutional profile'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ResilientImage
              src={MEDIA_ASSETS.consultationDesk}
              alt={
                lang === 'bn'
                  ? 'রোগীর তথ্য ও ইতিহাস পর্যালোচনার সুশৃঙ্খল পরামর্শ ডেস্ক'
                  : 'Orderly consultation desk for reviewing patient history and records'
              }
              className="w-full h-72 sm:h-80 lg:h-full object-cover rounded-xl border border-[#DCE7E0] dark:border-[#243B30]"
              fallbackLabel={INSTITUTION_INFO.name[lang]}
            />
          </div>
        </div>
      </section>

      {/* Core Services Highlight */}
      <section className="bg-[#F7FAF8] dark:bg-[#111D18] border-y border-[#DCE7E0] dark:border-[#243B30] py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
                {lang === 'bn' ? 'আমাদের সেবাসমূহ' : 'Services & Facilities'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1E2421] dark:text-white tracking-tight">
                {lang === 'bn'
                  ? 'পরামর্শ, তথ্য ব্যবস্থাপনা ও সারাদেশে ওষুধ সরবরাহ'
                  : 'Consultation, Continuity & Nationwide Supply'}
              </h2>
            </div>
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E4D37] dark:text-[#86CFA7] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{lang === 'bn' ? 'সব সেবা দেখুন' : 'View all 8 services'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.id}
                className="bg-white dark:bg-[#0D1713] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#9EC4AD] dark:hover:border-[#4A8065] transition-colors duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[#0E4D37] dark:text-[#86CFA7]">
                    <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    <span className="text-xs font-medium text-[#4D5B53] dark:text-[#8DA598] tabular-nums">
                      {service.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#1E2421] dark:text-[#EEF4F0] leading-snug">
                    {service.title[lang]}
                  </h3>
                  <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
                    {service.summary[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Introduction */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <DoctorMonogramCard lang={lang} />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
              {lang === 'bn' ? 'আমাদের চিকিৎসক' : 'Our Doctor'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1E2421] dark:text-white tracking-tight">
              {DOCTOR_PROFILE.name[lang]}
            </h2>
            <p className="text-base text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
              {DOCTOR_PROFILE.introduction[lang]}
            </p>

            <dl className="divide-y divide-[#DCE7E0] dark:divide-[#243B30] border-y border-[#DCE7E0] dark:border-[#243B30] pt-1">
              {DOCTOR_PROFILE.qualifications.map((q) => (
                <div
                  key={q.code}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                >
                  <dt className="text-sm font-semibold text-[#0E4D37] dark:text-[#86CFA7]">
                    {q.code}
                  </dt>
                  <dd className="text-sm text-[#4D5B53] dark:text-[#B5C8BD]">
                    {q.detail[lang]}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#/doctor"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('doctor');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors min-h-[44px]"
              >
                <span>
                  {lang === 'bn' ? 'চিকিৎসকের পূর্ণ পরিচিতি' : 'View Full Profile'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={DOCTOR_PROFILE.mobileHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-md transition-colors min-h-[44px] tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{DOCTOR_PROFILE.mobile}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation & Service Policy */}
      <section className="bg-[#0E4D37] dark:bg-[#0B3526] text-white py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-[#C2DEC9]">
                {lang === 'bn' ? 'স্বচ্ছ ফি ও সেবা নীতি' : 'Transparent Policy'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                {lang === 'bn'
                  ? 'আমাদের পরামর্শ ও সেবার নীতিমালা'
                  : 'Our Consultation & Service Policy'}
              </h2>
            </div>
            <a
              href="#/policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('policy');
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#DCECE1] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>{lang === 'bn' ? 'বিস্তারিত নীতিমালা' : 'Policy details'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {POLICY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-white/10 border border-white/15 rounded-xl p-6 space-y-2.5"
              >
                <p className="text-sm text-[#CDE0D4]">{item.label[lang]}</p>
                <p className="font-editorial text-2xl font-semibold text-white">
                  {item.value[lang]}
                </p>
                <p className="text-sm text-[#DCECE1] leading-relaxed">
                  {item.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visiting Hours & Location */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
                  {lang === 'bn' ? 'চেম্বার সময়সূচি' : 'Chamber Schedule'}
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#1E2421] dark:text-white tracking-tight">
                  {lang === 'bn' ? 'সাক্ষাতের সময়' : 'Visiting Hours'}
                </h2>
              </div>
              <a
                href="#/hours"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('hours');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4D37] dark:text-[#86CFA7] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{lang === 'bn' ? 'পূর্ণ সময়সারণি' : 'Full timetable'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VISITING_SCHEDULE.map((block) => (
                <div
                  key={block.id}
                  className="bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 space-y-4"
                >
                  <div>
                    <p className="text-xs font-medium text-[#1F7A56] dark:text-[#86CFA7]">
                      {block.subtitle[lang]}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-[#1E2421] dark:text-white">
                      {block.title[lang]}
                    </h3>
                  </div>
                  <div className="space-y-2.5 pt-2 border-t border-[#DCE7E0] dark:border-[#243B30]">
                    {block.sessions.map((session) => (
                      <div key={session.time.en} className="space-y-0.5">
                        <p className="text-xs text-[#4D5B53] dark:text-[#A4B9AD]">
                          {session.label[lang]}
                        </p>
                        <p className="text-sm font-semibold text-[#0E4D37] dark:text-[#86CFA7] flex items-center gap-1.5 tabular-nums">
                          <Clock className="w-4 h-4 shrink-0" />
                          <span>{session.time[lang]}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
                {lang === 'bn' ? 'অবস্থান ও যোগাযোগ' : 'Location & Reach'}
              </p>
              <h2 className="font-editorial text-3xl font-semibold text-[#1E2421] dark:text-white tracking-tight">
                {lang === 'bn' ? 'আমাদের চেম্বারের ঠিকানা' : 'Chamber Address'}
              </h2>
            </div>

            <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0E4D37] dark:text-[#86CFA7] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="font-semibold text-[#1E2421] dark:text-white">
                    {INSTITUTION_INFO.name.bn} ({INSTITUTION_INFO.name.en})
                  </p>
                  <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
                    {INSTITUTION_INFO.address.fullLine.bn}
                  </p>
                  <p className="text-sm text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
                    {INSTITUTION_INFO.address.fullLine.en}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#DCE7E0] dark:border-[#243B30]">
                <a
                  href={INSTITUTION_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-white bg-[#0E4D37] hover:bg-[#093A29] dark:bg-[#247A57] dark:hover:bg-[#1C6447] rounded-md transition-colors min-h-[42px] whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{lang === 'bn' ? 'কল করুন' : 'Call Now'}</span>
                </a>
                <a
                  href={buildWhatsAppHref(defaultWaText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-[#EFF6F2] dark:bg-[#1A2F25] hover:bg-[#E0EFE6] dark:hover:bg-[#234032] rounded-md transition-colors min-h-[42px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${INSTITUTION_INFO.officialEmail}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#1E2421] dark:text-[#EEF4F0] border border-[#DCE7E0] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-md transition-colors min-h-[42px] whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{lang === 'bn' ? 'ইমেইল' : 'Email'}</span>
                </a>
                <a
                  href={INSTITUTION_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#4D5B53] dark:text-[#B5C8BD] hover:text-[#0E4D37] dark:hover:text-white transition-colors min-h-[42px] whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>{lang === 'bn' ? 'ফেসবুক পেজ' : 'Facebook'}</span>
                </a>
              </div>
              <p className="text-xs text-[#607067] dark:text-[#8DA598]">
                {lang === 'bn'
                  ? 'নম্বরটি WhatsApp-এ উপলব্ধ থাকলে সরাসরি বার্তা পাঠানো যাবে।'
                  : 'WhatsApp link is available if supported on this number.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Board & Knowledge Hub Strip */}
      <section className="bg-[#F7FAF8] dark:bg-[#111D18] border-y border-[#DCE7E0] dark:border-[#243B30] py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <DigitalNoticeBoard lang={lang} onNavigate={onNavigate} compact />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
              {lang === 'bn' ? 'স্বাস্থ্য তথ্য ও সহায়তা' : 'Knowledge & Guidance'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E2421] dark:text-white tracking-tight">
              {lang === 'bn'
                ? 'রোগী সহায়িকা ও শিক্ষামূলক সম্পদ'
                : 'Patient Guides & Health Education'}
            </h2>
            <p className="text-sm sm:text-base text-[#4D5B53] dark:text-[#B5C8BD] leading-relaxed">
              {lang === 'bn'
                ? 'সাক্ষাতের আগে প্রস্তুতি, মৌসুমি স্বাস্থ্য সচেতনতা এবং গুরুত্বপূর্ণ আন্তর্জাতিক স্বাস্থ্য দিবসের তথ্য এক জায়গায় দেখুন।'
                : 'Access preparation checklists, general seasonal awareness articles, and international health observance dates.'}
            </p>

            <div className="space-y-2.5 pt-2">
              {[
                {
                  route: 'education' as PageRoute,
                  title: { bn: 'স্বাস্থ্য শিক্ষা কেন্দ্র', en: 'Health Education Center' },
                  desc: {
                    bn: 'মৌসুমি, শীতকালীন, পুষ্টি ও জনস্বাস্থ্য বিষয়ক সাধারণ লেখা',
                    en: 'General seasonal, nutrition & lifestyle articles',
                  },
                },
                {
                  route: 'resources' as PageRoute,
                  title: { bn: 'রোগী সহায়িকা ও চেকলিস্ট', en: 'Patient Resources & Checklists' },
                  desc: {
                    bn: 'প্রথম সাক্ষাৎ, রিপোর্ট ও ওষুধ নিরাপত্তা চেকলিস্ট',
                    en: 'Printable & copyable visit preparation guides',
                  },
                },
                {
                  route: 'calendar' as PageRoute,
                  title: { bn: 'স্বাস্থ্য সচেতনতা ক্যালেন্ডার', en: 'Health Awareness Calendar' },
                  desc: {
                    bn: 'স্বীকৃত আন্তর্জাতিক স্বাস্থ্য দিবসসমূহের মাসিক তালিকা',
                    en: 'Verified international health observance calendar',
                  },
                },
              ].map((card) => (
                <a
                  key={card.route}
                  href={`#/${card.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(card.route);
                  }}
                  className="block p-4 rounded-xl bg-white dark:bg-[#0D1713] border border-[#DCE7E0] dark:border-[#243B30] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] transition-colors group"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-[#1E2421] dark:text-white group-hover:text-[#0E4D37] dark:group-hover:text-[#86CFA7]">
                      {card.title[lang]}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#4D5B53] dark:text-[#8DA598] group-hover:text-[#0E4D37] dark:group-hover:text-[#86CFA7] shrink-0" />
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#4D5B53] dark:text-[#A4B9AD]">
                    {card.desc[lang]}
                  </p>
                </a>
              ))}
            </div>

            <a
              href="#/emergency"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('emergency');
              }}
              className="mt-2 flex items-start gap-3 p-4 rounded-xl bg-red-50/70 dark:bg-red-950/25 border border-red-200 dark:border-red-900/50 hover:border-red-400 transition-colors"
            >
              <AlertTriangle className="w-5 h-5 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-red-900 dark:text-red-200">
                  {lang === 'bn'
                    ? 'জরুরি স্বাস্থ্য পরিস্থিতি? কল করুন ৯৯৯'
                    : 'Medical Emergency? Call 999'}
                </p>
                <p className="text-xs text-red-800/90 dark:text-red-300/90 leading-relaxed">
                  {lang === 'bn'
                    ? 'জরুরি অবস্থায় পরামর্শের জন্য অপেক্ষা করবেন না। বিস্তারিত জরুরি তথ্য দেখুন।'
                    : 'Never wait for a homeopathic appointment during an emergency. View guidance.'}
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <p className="text-sm font-medium text-[#1F7A56] dark:text-[#86CFA7]">
            {lang === 'bn' ? 'সাধারণ জিজ্ঞাসা' : 'Frequently Asked Questions'}
          </p>
          <h2 className="font-editorial text-3xl font-semibold text-[#1E2421] dark:text-white tracking-tight">
            {lang === 'bn' ? 'প্রয়োজনীয় প্রশ্নের উত্তর' : 'Common Questions'}
          </h2>
        </div>

        <FaqAccordion items={FAQ_ITEMS} lang={lang} defaultOpenId="first-free" />

        <div className="mt-10 p-5 rounded-xl bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30]">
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
