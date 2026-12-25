import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useState } from 'react';
import { InquiryForm } from '../components/InquiryForm';
import { PageIntro } from '../components/PageIntro';
import { SharePrintBar } from '../components/SharePrintBar';
import {
  DOCTOR_PROFILE,
  INSTITUTION_INFO,
  VISITING_SCHEDULE,
} from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';
import { buildWhatsAppHref } from '../utils/inquiry';

interface ContactPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ lang, onNavigate }: ContactPageProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);

  const defaultWaText =
    lang === 'bn'
      ? 'আসসালামু আলাইকুম, আমি বেলা হোমিও হলে পরামর্শের বিষয়ে যোগাযোগ করতে চাই।'
      : 'Hello, I would like to contact Bela Homeo Hall regarding a consultation.';

  const copyValue = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyError(false);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <div>
      <PageIntro
        lang={lang}
        kicker={lang === 'bn' ? 'যোগাযোগ ও ঠিকানা' : 'Contact Us'}
        title={
          lang === 'bn' ? 'যোগাযোগ ও চেম্বারের অবস্থান' : 'Contact & Chamber Location'
        }
        subtitle={
          lang === 'bn'
            ? 'সরাসরি চেম্বারে সাক্ষাৎ, ফোন কল, ইমেইল বা অনলাইন পরামর্শ অনুসন্ধানের জন্য আমাদের সাথে যোগাযোগ করুন।'
            : 'Reach Bela Homeo Hall by phone, email, Facebook, WhatsApp (if supported), or visit the chamber in Chapainawabganj.'
        }
        onNavigate={onNavigate}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-10">
        <div className="print-only-header hidden">
          <p className="text-lg font-semibold text-black">
            {INSTITUTION_INFO.name.bn} ({INSTITUTION_INFO.name.en})
          </p>
          <p className="text-sm text-gray-700">{INSTITUTION_INFO.address.fullLine.bn}</p>
          <p className="text-sm text-gray-700">{INSTITUTION_INFO.address.fullLine.en}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {copyError ? (
            <p role="alert" className="text-xs text-red-700 dark:text-red-400">
              {lang === 'bn'
                ? 'কপি করা যায়নি। অনুগ্রহ করে ম্যানুয়ালি তথ্যটি নির্বাচন করে কপি করুন।'
                : 'Copy was blocked by the browser. Please copy the text manually.'}
            </p>
          ) : (
            <a
              href="#/appointment"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('appointment');
              }}
              className="no-print inline-flex items-center gap-2 text-sm font-semibold text-[#0E4D37] dark:text-[#86CFA7] hover:underline"
            >
              <span>
                {lang === 'bn'
                  ? 'পছন্দের তারিখ ও সময় স্লট বেছে নিতে অনলাইন অ্যাপয়েন্টমেন্ট পাতায় যান →'
                  : 'Want to pick a specific date & time slot? Open Online Appointment →'}
              </span>
            </a>
          )}
          <SharePrintBar
            lang={lang}
            title={
              lang === 'bn'
                ? 'যোগাযোগ ও ঠিকানা — বেলা হোমিও হল'
                : 'Contact & Location — Bela Homeo Hall'
            }
            printLabel={lang === 'bn' ? 'ঠিকানা প্রিন্ট (A4)' : 'Print Contact Card'}
          />
        </div>

        {/* Direct Contact Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-xl p-6 space-y-3 transition-colors">
            <div className="flex items-center justify-between">
              <Phone className="w-5 h-5 text-[#0E4D37] dark:text-[#86CFA7]" />
              <button
                type="button"
                onClick={() => copyValue('phone', INSTITUTION_INFO.phoneDisplayIntl)}
                aria-label={lang === 'bn' ? 'ফোন নম্বর কপি করুন' : 'Copy phone number'}
                className="no-print text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#0E4D37] dark:hover:text-white cursor-pointer"
              >
                {copiedKey === 'phone' ? (
                  <Check className="w-4 h-4 text-[#1F7A56] dark:text-[#6EE0A8]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <a href={INSTITUTION_INFO.phoneHref} className="block group">
              <p className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                {lang === 'bn' ? 'অফিশিয়াল ফোন' : 'Official Phone'}
              </p>
              <p className="mt-1 text-lg font-semibold text-[#1E2421] dark:text-white group-hover:text-[#0E4D37] dark:group-hover:text-[#86CFA7] tabular-nums">
                {INSTITUTION_INFO.phoneDisplayLocal}
              </p>
              <p className="text-xs text-[#4D5B53] dark:text-[#A4B9AD] tabular-nums">
                {INSTITUTION_INFO.phoneDisplayIntl}
              </p>
            </a>
          </div>

          <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-xl p-6 space-y-3 transition-colors">
            <div className="flex items-center justify-between">
              <Mail className="w-5 h-5 text-[#0E4D37] dark:text-[#86CFA7]" />
              <button
                type="button"
                onClick={() => copyValue('email', INSTITUTION_INFO.officialEmail)}
                aria-label={lang === 'bn' ? 'ইমেইল কপি করুন' : 'Copy official email'}
                className="no-print text-[#4D5B53] dark:text-[#A4B9AD] hover:text-[#0E4D37] dark:hover:text-white cursor-pointer"
              >
                {copiedKey === 'email' ? (
                  <Check className="w-4 h-4 text-[#1F7A56] dark:text-[#6EE0A8]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <a href={`mailto:${INSTITUTION_INFO.officialEmail}`} className="block group">
              <p className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                {lang === 'bn' ? 'অফিশিয়াল ইমেইল' : 'Official Email'}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#1E2421] dark:text-white group-hover:text-[#0E4D37] dark:group-hover:text-[#86CFA7] break-all">
                {INSTITUTION_INFO.officialEmail}
              </p>
              <p className="mt-1 text-xs text-[#4D5B53] dark:text-[#A4B9AD] break-all">
                {lang === 'bn' ? 'চিকিৎসক:' : 'Doctor:'} {DOCTOR_PROFILE.email}
              </p>
            </a>
          </div>

          <a
            href={buildWhatsAppHref(defaultWaText)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] hover:border-[#1F7A56] dark:hover:border-[#6EE0A8] rounded-xl p-6 space-y-3 transition-colors group"
          >
            <MessageCircle className="w-5 h-5 text-[#1F7A56] dark:text-[#6EE0A8]" />
            <div>
              <p className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                {lang === 'bn' ? 'WhatsApp যোগাযোগ' : 'WhatsApp Contact'}
              </p>
              <p className="mt-1 text-base font-semibold text-[#1E2421] dark:text-white group-hover:text-[#0E4D37] dark:group-hover:text-[#86CFA7] tabular-nums">
                {INSTITUTION_INFO.phoneDisplayIntl}
              </p>
              <p className="mt-1 text-xs text-[#4D5B53] dark:text-[#A4B9AD]">
                {lang === 'bn'
                  ? 'নম্বরটি WhatsApp-এ উপলব্ধ থাকলে'
                  : 'Available if supported on WhatsApp'}
              </p>
            </div>
          </a>

          <a
            href={INSTITUTION_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-xl p-6 space-y-3 transition-colors group"
          >
            <ExternalLink className="w-5 h-5 text-[#0E4D37] dark:text-[#86CFA7]" />
            <div>
              <p className="text-xs font-medium text-[#4D5B53] dark:text-[#A4B9AD]">
                {lang === 'bn' ? 'অফিশিয়াল ফেসবুক পেজ' : 'Official Facebook Page'}
              </p>
              <p className="mt-1 text-base font-semibold text-[#1E2421] dark:text-white group-hover:text-[#0E4D37] dark:group-hover:text-[#86CFA7]">
                {lang === 'bn' ? 'পেজ ভিজিট করুন' : 'Visit Facebook Page'}
              </p>
              <p className="mt-1 text-xs text-[#4D5B53] dark:text-[#A4B9AD]">
                facebook.com/61595664677480
              </p>
            </div>
          </a>
        </div>

        {/* Main Split: Inquiry Form & Bilingual Address / Location */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 no-print">
            <InquiryForm lang={lang} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F7FAF8] dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[#0E4D37] dark:text-[#86CFA7]">
                  <MapPin className="w-5 h-5 shrink-0" />
                  <h2 className="font-editorial text-2xl font-semibold text-[#1E2421] dark:text-white">
                    {lang === 'bn' ? 'পূর্ণ ঠিকানা' : 'Official Address'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyValue(
                      'address',
                      `${INSTITUTION_INFO.address.fullLine.bn}\n${INSTITUTION_INFO.address.fullLine.en}`,
                    )
                  }
                  className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#0E4D37] dark:text-[#86CFA7] hover:underline cursor-pointer"
                >
                  {copiedKey === 'address' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === 'address' ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied') : (lang === 'bn' ? 'কপি' : 'Copy')}</span>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#1F7A56] dark:text-[#86CFA7] mb-1">
                    {lang === 'bn' ? 'বাংলায় ঠিকানা' : 'Address in Bengali'}
                  </p>
                  <p className="text-sm leading-relaxed text-[#1E2421] dark:text-[#EEF4F0]">
                    {INSTITUTION_INFO.address.fullLine.bn}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DCE7E0] dark:border-[#243B30]">
                  <p className="text-xs font-semibold text-[#1F7A56] dark:text-[#86CFA7] mb-1.5">
                    {lang === 'bn' ? 'বিস্তারিত ঠিকানা (Structured)' : 'Address in English'}
                  </p>
                  <dl className="space-y-1.5 text-sm text-[#35413B] dark:text-[#C8D8CE]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                        {lang === 'bn' ? 'গ্রাম' : 'Village'}
                      </dt>
                      <dd className="font-medium text-right">
                        {INSTITUTION_INFO.address.village[lang]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                        {lang === 'bn' ? 'ডাকঘর' : 'Post Office'}
                      </dt>
                      <dd className="font-medium text-right">
                        {INSTITUTION_INFO.address.postOffice[lang]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                        {lang === 'bn' ? 'থানা' : 'Police Station'}
                      </dt>
                      <dd className="font-medium text-right">
                        {INSTITUTION_INFO.address.policeStation[lang]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                        {lang === 'bn' ? 'জেলা' : 'District'}
                      </dt>
                      <dd className="font-medium text-right">
                        {INSTITUTION_INFO.address.district[lang]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                        {lang === 'bn' ? 'বিভাগ' : 'Division'}
                      </dt>
                      <dd className="font-medium text-right">
                        {INSTITUTION_INFO.address.division[lang]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#4D5B53] dark:text-[#A4B9AD]">
                        {lang === 'bn' ? 'দেশ' : 'Country'}
                      </dt>
                      <dd className="font-medium text-right">
                        {INSTITUTION_INFO.address.country[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE7E0] dark:border-[#243B30] space-y-3">
                <a
                  href={INSTITUTION_INFO.openStreetMapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium text-[#0E4D37] dark:text-[#CBE3D4] bg-white dark:bg-[#0D1713] border border-[#C9D8CE] dark:border-[#2C4438] hover:border-[#0E4D37] dark:hover:border-[#6EE0A8] rounded-md transition-colors min-h-[44px]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>
                    {lang === 'bn'
                      ? 'OpenStreetMap-এ রামচন্দ্রপুর হাট দেখুন'
                      : 'View Ramchandrapur Hat on OpenStreetMap'}
                  </span>
                </a>
                <p className="text-xs text-[#4D5B53] dark:text-[#A4B9AD] leading-relaxed">
                  {lang === 'bn'
                    ? 'উত্তর-পশ্চিম বাংলাদেশের রাজশাহী বিভাগের চাঁপাইনবাবগঞ্জ জেলায় অবস্থিত।'
                    : 'Located in Chapainawabganj District, Rajshahi Division, northwestern Bangladesh.'}
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-[#111D18] border border-[#DCE7E0] dark:border-[#243B30] rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#0E4D37] dark:text-[#86CFA7]">
                <Clock className="w-5 h-5 shrink-0" />
                <h2 className="text-lg font-semibold text-[#1E2421] dark:text-white">
                  {lang === 'bn' ? 'চেম্বার সময়সূচি' : 'Visiting Hours'}
                </h2>
              </div>
              <div className="space-y-3 text-sm">
                {VISITING_SCHEDULE.map((block) => (
                  <div
                    key={block.id}
                    className="pb-3 last:pb-0 border-b last:border-b-0 border-[#DCE7E0] dark:border-[#243B30]"
                  >
                    <p className="font-semibold text-[#1E2421] dark:text-white">
                      {block.title[lang]}
                    </p>
                    {block.sessions.map((session) => (
                      <p
                        key={session.time.en}
                        className="text-[#4D5B53] dark:text-[#A4B9AD] tabular-nums"
                      >
                        {session.time[lang]}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
