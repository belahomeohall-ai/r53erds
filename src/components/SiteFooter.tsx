import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  FOOTER_EXTRA_LINKS,
  INSTITUTION_INFO,
  MEDICAL_DISCLAIMER,
  VISITING_SCHEDULE,
} from '../data/siteContent';
import type { Language, PageRoute } from '../types/site';

interface SiteFooterProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

const EXPANSION_FOOTER_LINKS: Array<{ route: PageRoute; label: { bn: string; en: string } }> = [
  { route: 'appointment', label: { bn: 'অনলাইন অ্যাপয়েন্টমেন্ট', en: 'Online Appointment' } },
  { route: 'education', label: { bn: 'স্বাস্থ্য শিক্ষা কেন্দ্র', en: 'Health Education' } },
  { route: 'resources', label: { bn: 'রোগী সহায়িকা ও চেকলিস্ট', en: 'Patient Resources' } },
  { route: 'calendar', label: { bn: 'স্বাস্থ্য ক্যালেন্ডার', en: 'Health Calendar' } },
  { route: 'news', label: { bn: 'সংবাদ ও ঘোষণা', en: 'News & Updates' } },
  { route: 'emergency', label: { bn: 'জরুরি তথ্য (৯৯৯)', en: 'Emergency Info (999)' } },
  { route: 'feedback', label: { bn: 'ওয়েবসাইট মতামত', en: 'Website Feedback' } },
];

export function SiteFooter({ lang, onNavigate }: SiteFooterProps) {
  return (
    <footer className="no-print bg-[#0B3C2B] dark:bg-[#071F17] text-[#E9F2EC] mt-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 pb-12 border-b border-white/15">
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-white tracking-tight">
              {INSTITUTION_INFO.name[lang]}
            </h2>
            <p className="text-sm text-[#CDE0D4] leading-relaxed">
              {INSTITUTION_INFO.type[lang]}
            </p>
            <p className="text-sm text-[#CDE0D4] leading-relaxed">
              {lang === 'bn'
                ? 'স্থাপিত: ২০২৫ · চকবহরম, রামচন্দ্রপুর হাট, চাঁপাইনবাবগঞ্জ, বাংলাদেশ।'
                : 'Established: 2025 · Chakbohorom, Ramchandrapur Hat, Chapainawabganj, Bangladesh.'}
            </p>
            <p className="text-xs text-[#B6D0C0] pt-1">
              {INSTITUTION_INFO.tagline[lang]}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              {lang === 'bn' ? 'প্রয়োজনীয় পাতা' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              {FOOTER_EXTRA_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={`#/${item.route === 'home' ? '' : item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-sm text-[#CDE0D4] hover:text-white transition-colors"
                  >
                    {item.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              {lang === 'bn' ? 'জ্ঞানকোষ ও তথ্য' : 'Resources'}
            </h3>
            <ul className="space-y-2">
              {EXPANSION_FOOTER_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={`#/${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className={`text-sm transition-colors ${
                      item.route === 'emergency'
                        ? 'text-red-200 hover:text-white font-medium'
                        : 'text-[#CDE0D4] hover:text-white'
                    }`}
                  >
                    {item.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              {lang === 'bn' ? 'চেম্বার সময়সূচি' : 'Visiting Hours'}
            </h3>
            <div className="space-y-3 text-sm text-[#CDE0D4]">
              {VISITING_SCHEDULE.map((block) => (
                <div key={block.id} className="space-y-1">
                  <p className="font-medium text-white">{block.title[lang]}</p>
                  {block.sessions.map((session) => (
                    <p key={session.time.en} className="tabular-nums text-[#CDE0D4]">
                      {session.time[lang]}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
            </h3>
            <div className="space-y-2.5 text-sm text-[#CDE0D4]">
              <a
                href={INSTITUTION_INFO.phoneHref}
                className="flex items-center gap-2 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{INSTITUTION_INFO.phoneDisplayLocal}</span>
              </a>
              <a
                href={`mailto:${INSTITUTION_INFO.officialEmail}`}
                className="flex items-start gap-2 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{INSTITUTION_INFO.officialEmail}</span>
              </a>
              <a
                href={INSTITUTION_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>{lang === 'bn' ? 'ফেসবুক পেজ' : 'Facebook Page'}</span>
              </a>
              <a
                href={INSTITUTION_INFO.openStreetMapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {lang === 'bn'
                    ? 'রামচন্দ্রপুর হাট, চাঁপাইনবাবগঞ্জ'
                    : 'Ramchandrapur Hat, Chapainawabganj'}
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="py-6 border-b border-white/15">
          <p className="text-xs leading-relaxed text-[#C2D8CA] max-w-4xl">
            <span className="font-semibold text-white mr-2">
              {MEDICAL_DISCLAIMER.title[lang]}:
            </span>
            {MEDICAL_DISCLAIMER.body[lang]}
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B6D0C0]">
          <p>
            © {INSTITUTION_INFO.established[lang]} {INSTITUTION_INFO.name.bn} ({INSTITUTION_INFO.name.en}).{' '}
            {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>
          <p>
            {lang === 'bn'
              ? 'চকবহরম, রামচন্দ্রপুর হাট, চাঁপাইনবাবগঞ্জ, বাংলাদেশ'
              : 'Chakbohorom, Ramchandrapur Hat, Chapainawabganj, Bangladesh'}
          </p>
        </div>
      </div>
    </footer>
  );
}
